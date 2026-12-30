"""Exercise the bundled Auth and PostgREST clients without a live project or email."""
import re
from contextlib import contextmanager
from secrets import token_urlsafe
from urllib.parse import parse_qs, urlsplit
from uuid import uuid4

from playwright.sync_api import expect

from browser import course_resource, run


PROJECT = "https://testlab.supabase.co"
KEY = "sb_publishable_test_123456789"
TABLE = "/rest/v1/dsalgolab_progress"
EMAIL = "learner@example.invalid"
TYPO = "leaner@example.invalid"


class Project:
    """In-memory responses, shared by two otherwise independent browsers."""

    def __init__(self):
        self.identity = {"id": str(uuid4()), "email": EMAIL, "role": "authenticated"}
        self.token = token_urlsafe()
        self.row = None
        self.sent = []
        self.course_requests = 0
        self.deny_course = False
        self.rate_limited = False
        self.code = None
        self.email_enabled = True
        self.settings_reads = 0
        self.admin = False

    def handle(self, request):
        url = urlsplit(request.url)
        query = parse_qs(url.query)
        body = request.post_data_json if request.post_data else {}
        assert request.headers.get("apikey") == KEY
        if url.path == "/auth/v1/settings":
            self.settings_reads += 1
            return 200, {"external": {"email": self.email_enabled}, "disable_signup": False}
        if url.path == "/auth/v1/otp":
            assert self.email_enabled
            assert request.method == "POST" and body["create_user"] is True
            assert body["email"] in (EMAIL, TYPO) and "password" not in body
            if self.rate_limited:
                return 429, {"code": "over_email_send_rate_limit", "message": "Email rate limit exceeded"}
            self.sent.append(body["email"])
            # Include leading zeros and exercise more than one supported length.
            self.code = "012345" if self.row is None else "01234567"
            return 200, {}
        if url.path == "/auth/v1/verify":
            assert request.method == "POST" and body["type"] == "email"
            assert body["email"] == self.sent[-1] == EMAIL
            if not self.code or body["token"] != self.code:
                return 403, {"code": "otp_expired", "message": "Token has expired or is invalid"}
            self.code = None
            return 200, {"access_token": self.token, "token_type": "bearer", "expires_in": 3600,
                         "refresh_token": token_urlsafe(), "user": self.identity}

        assert request.headers.get("authorization") == "Bearer " + self.token
        if url.path == "/auth/v1/logout":
            assert request.method == "POST" and query["scope"] == ["local"]
            return 204, None
        if url.path == "/auth/v1/user":
            assert request.method == "GET"
            return 200, self.identity
        if url.path == "/rest/v1/rpc/dsalgolab_is_admin":
            assert request.method == "POST" and not body
            return 200, self.admin
        if url.path == "/rest/v1/rpc/dsalgolab_course_activity":
            assert request.method == "POST" and not body
            if not self.admin:
                return 403, {"code": "42501", "message": "Admin access required"}
            return 200, {"synced": 12, "recent": 0}
        assert url.path == TABLE, url.path
        if request.method == "POST":
            assert self.row is None and body.get("user_id", self.identity["id"]) == self.identity["id"]
            revision = 1
        else:
            assert query["user_id"] == ["eq." + self.identity["id"]]
            if request.method == "GET":
                return 200, [self.row] if self.row else []
            assert request.method == "PATCH"
            assert query["revision"] == ["eq." + str(self.row["revision"])]
            revision = self.row["revision"] + 1
        self.row = {"revision": revision, "payload": body["payload"]}
        return 201 if revision == 1 else 200, [{"revision": revision}]


@contextmanager
def device(browser, url, project, width):
    ctx = browser.new_context(viewport={"width": width, "height": 760}, locale="en-US",
                              has_touch=width < 600, is_mobile=width < 600, reduced_motion="reduce")
    errors = []

    def intercept(route):
        req = route.request
        if req.url.startswith(url):
            if urlsplit(req.url).path.endswith("/api/chapters"):
                project.course_requests += 1
                if project.deny_course:
                    return route.fulfill(status=401, json={"error":"Sign in required"})
                return course_resource(route, project.token)
            if urlsplit(req.url).path.endswith("/lab/config.js"):
                return route.fulfill(content_type="text/javascript", body=(
                    f"export const supabaseUrl='{PROJECT}'; export const publishableKey='{KEY}';"))
            return route.continue_()
        # Fail closed, including if a real project URL is accidentally baked into the bundle.
        if not req.url.startswith(PROJECT + "/"):
            errors.append("Unexpected origin " + urlsplit(req.url).netloc)
            return route.abort()
        headers = {"access-control-allow-origin": "*",
                   "access-control-allow-methods": "GET, POST, PATCH, PUT, OPTIONS",
                   "access-control-allow-headers": req.headers.get("access-control-request-headers", "*")}
        if req.method == "OPTIONS":
            return route.fulfill(status=204, headers=headers)
        try:
            status, data = project.handle(req)
        except Exception as exc:
            errors.append(f"{req.method} {urlsplit(req.url).path}: {exc}")
            return route.abort()
        route.fulfill(status=status, headers=headers, json=data)

    ctx.route("**/*", intercept)
    page = ctx.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    try:
        page.goto(url + "#/progress")
        expect(page.locator("#account")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        yield page
    finally:
        ctx.close()
        assert not errors, errors


def chapters(browser, url):
    project = Project()
    with device(browser, url, project, 360) as page:
        el = page.locator
        page.goto(url + "#/")
        expect(el("#catalog [data-locked]")).to_have_count(12)
        expect(el("#catalog .topic:not([data-locked])")).to_have_count(2)
        el("#catalog [data-locked]").first.tap()
        expect(el(".chapter-gate")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        for slug in ["lessons/history", "practice/history", "challenges/stacks",
                     "practice/linked-lists", "cheatsheets/history", "fenwick-tree/1", "stacks/3"]:
            page.goto(url + "#/" + slug)
            expect(el("#unlock")).to_be_visible()
            expect(el("#walkthrough,.attempt,.syllabus,.study-entry")).to_have_count(0)
        assert not project.course_requests and not project.settings_reads
        assert not page.evaluate("localStorage.getItem('dsalgolab:positions')")
        page.goto(url + "#/cheatsheets")
        expect(el(".study-entry")).to_have_count(13)
        for slug in ("practice","challenges"):
            page.goto(url + "#/" + slug)
            expect(el("#group option")).to_have_count(3)
        page.goto(url + "#/matrices/1")
        expect(el("#field svg.scene")).to_be_visible()
        el("#search").tap()
        el("#dialog input").fill("stacks")
        el('#matches a[href="#/stacks/1"]').tap()
        expect(el("#unlock")).to_be_visible()
        page.goto(url + "#/stacks/3")
        el("#unlock").tap()
        el("#account-dialog input[name=email]").fill(EMAIL)
        submit = el("#account-dialog button[type=submit]")
        submit.tap()
        expect(el("[name=code]")).to_be_visible()
        el("[name=code]").fill(project.code)
        project.deny_course = True
        submit.tap()
        expect(el("#unlock")).to_have_text("Try again")
        expect(el("#walkthrough")).to_have_count(0)
        project.deny_course = False
        el("#unlock").tap()
        expect(el(".step-card__at")).to_have_text("3")
        expect(el("#field svg.scene")).to_be_visible()
        assert page.url.endswith("#/stacks/3")
        page.reload()
        expect(el(".step-card__at")).to_have_text("3")
        project.admin = True
        el("#account").tap()
        el("#admin").tap()
        expect(el(".admin-totals strong")).to_have_text(["12", "0"])
        expect(el("#course-activity")).to_contain_text("2 chapters · 13 lessons")
        expect(el("#course-activity")).to_contain_text("14 chapters · 92 lessons")
        assert el("#account-dialog").evaluate("node => node.scrollWidth <= node.clientWidth")
        el("#back-to-account").tap()
        expect(el("#admin")).to_be_visible()
        project.admin = False
        el("#admin").tap()
        expect(el("#course-activity")).to_contain_text("no longer available")
        expect(el(".admin-totals")).to_have_count(0)
        with page.expect_response(lambda r: r.url.endswith("/dsalgolab_is_admin")):
            el("#back-to-account").tap()
        expect(el("#admin")).to_have_count(0)
        el("#sign-out").tap()
        expect(el("#unlock")).to_be_visible()
        expect(el("#walkthrough")).to_have_count(0)
        assert page.evaluate("async () => !(await import('./lab/course.js')).index.get('stacks').steps")
        page.goto(url + "#/progress")
        expect(el(".dial small")).to_have_text("0 / 92")
    print("Guest chapter locks, quizzes, search, deep links, access retry and sign-out passed")


def accounts(browser, url):
    project = Project()
    with device(browser, url, project, 320) as page:
        # If the shared provider is offline, preserve guest use and allow
        # activation without another build, refresh or fake code request.
        assert not project.settings_reads
        project.email_enabled = False
        dialog = page.locator("#account-dialog")
        page.locator(".progress-account button").tap()
        expect(dialog).to_contain_text("temporarily unavailable")
        expect(dialog.locator("input")).to_have_count(0)
        dialog.locator("[data-guest]").tap()
        expect(dialog).to_be_hidden()
        page.locator("#account").tap()
        expect(dialog.locator("[data-retry]")).to_be_visible()
        project.email_enabled = True
        dialog.locator("[data-retry]").tap()
        dialog.locator("[name=email]").fill(EMAIL)
        dialog.locator("[data-account=existing]").tap()
        expect(dialog.locator("[name=code]")).to_be_visible()
        assert dialog.evaluate("node => node.scrollWidth <= node.clientWidth")
        assert project.sent == [] and project.row is None
    with device(browser, url, project, 1280) as page:
        el = page.locator
        # A guest completes one lesson before signing in.
        page.goto(url + "#/big-o/7")
        expect(el(".step-card__at")).to_have_text("7")
        page.goto(url + "#/progress")
        expect(el(".dial small")).to_have_text("1 / 92")
        el("#account").click()
        dialog = el("#account-dialog")
        submit = dialog.locator("form button[type=submit]")
        email = dialog.locator("[name=email]")
        code = dialog.locator("[name=code]")
        expect(dialog.locator("input[type=password]")).to_have_count(0)
        email.fill(TYPO)
        submit.click()
        expect(code).to_be_visible()
        expect(dialog.locator("[data-account=resend]")).to_be_disabled()
        dialog.locator("[data-account=change]").click()
        email.fill(EMAIL)
        submit.click()
        expect(code).to_be_visible()
        assert project.sent == [TYPO, EMAIL]
        code.fill("000000")
        submit.click()
        expect(el("#auth-message")).to_have_text(re.compile("invalid|expired|incorrect", re.I))
        expect(el("#account")).to_have_attribute("aria-label", "Sign in")
        expect(el("#sign-out")).to_be_hidden()
        assert project.row is None
        code.fill(project.code)
        submit.click()
        expect(dialog).to_be_hidden()
        expect(el("#account")).to_have_attribute("aria-label", "Your account")
        expect(el(".dial small")).to_have_text("0 / 92")
        el("#account").click()
        expect(dialog).to_contain_text(EMAIL)
        expect(el("#account-status")).to_have_text("Progress synced")
        assert project.row is None, "Guest progress was uploaded without consent"
        el("#import-guest").click()
        with page.expect_response(lambda r: TABLE in r.url and r.request.method in ("POST", "PATCH")):
            el("#confirm-import").click()
        if dialog.is_visible():
            page.keyboard.press("Escape")
        expect(el(".dial small")).to_have_text("1 / 92")

        # A second completion belongs exclusively to this account.
        with page.expect_response(lambda r: TABLE in r.url and r.request.method == "PATCH"):
            page.goto(url + "#/arrays/6")
            expect(el(".step-card__at")).to_have_text("6")
        page.goto(url + "#/progress")
        expect(el(".dial small")).to_have_text("2 / 92")
        page.reload()
        expect(el(".dial small")).to_have_text("2 / 92")
        el("#account").click()
        with page.expect_response(lambda r: "/auth/v1/logout" in r.url):
            el("#sign-out").click()
        expect(el(".dial small")).to_have_text("1 / 92")
        expect(el('.history[href^="#/arrays/"] i')).to_have_class("new")
        assert not page.evaluate("Object.keys(localStorage).some(k => k.startsWith('dsalgolab:account:'))")

    with device(browser, url, project, 360) as page:
        el = page.locator
        dialog = el("#account-dialog")
        submit = dialog.locator("form button[type=submit]")
        expect(el(".dial small")).to_have_text("0 / 92")
        el("#account").tap()
        dialog.locator("[name=email]").fill(EMAIL)
        submit.tap()
        code = dialog.locator("[name=code]")
        expect(code).to_be_visible()
        assert dialog.evaluate("node => node.scrollWidth <= node.clientWidth")
        code.fill(project.code)
        submit.tap()
        expect(el(".dial small")).to_have_text("2 / 92")
        el("#account").tap()
        expect(el("#import-guest")).to_be_hidden()
        with page.expect_response(lambda r: TABLE in r.url and r.request.method == "GET"):
            el("#sync-now").tap()
        expect(el("#account-status")).to_have_text("Progress synced")
        page.keyboard.press("Escape")
        el("#action").tap()
        expect(el("#dialog")).to_contain_text("all devices")
        with page.expect_response(lambda r: TABLE in r.url and r.request.method == "PATCH"):
            el("#erase").tap()
        expect(el(".dial small")).to_have_text("0 / 92")
        assert project.row["payload"]["done"] == []
        el("#account").tap()
        el("#sign-out").tap()
        expect(el("#account")).to_have_attribute("aria-label", "Sign in")
        expect(el(".dial small")).to_have_text("0 / 92")

    # Throttled requests must keep the learner signed out and allow a retry.
    with device(browser, url, project, 360) as page:
        dialog = page.locator("#account-dialog")
        submit = dialog.locator("form button[type=submit]")
        page.locator("#account").tap()
        dialog.locator("[name=email]").fill(EMAIL)
        project.rate_limited = True
        submit.tap()
        expect(dialog.locator("#auth-message")).to_have_text(re.compile("wait|too many|limit|minute", re.I))
        expect(dialog.locator("[name=code]")).to_be_hidden()
        expect(page.locator("#account")).to_have_attribute("aria-label", "Sign in")
        project.rate_limited = False
        submit.tap()
        expect(dialog.locator("[name=code]")).to_be_visible()
    print("Email codes, retries, guest import, local sign-out, cross-device sync and reset passed")


if __name__ == "__main__":
    run(chapters, accounts, prefix="dist/")
