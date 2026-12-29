"""Exercise the bundled Auth and PostgREST clients without a live project or email."""
import re
from contextlib import contextmanager
from secrets import token_urlsafe
from urllib.parse import parse_qs, urlsplit
from uuid import uuid4

from playwright.sync_api import expect

from browser import run


PROJECT = "https://testlab.supabase.co"
KEY = "sb_publishable_test_123456789"
TABLE = "/rest/v1/dsalgolab_progress"
EMAIL = "learner@example.invalid"


class Project:
    """In-memory responses, shared by two otherwise independent browsers."""

    def __init__(self):
        self.identity = {"id": str(uuid4()), "email": EMAIL, "role": "authenticated"}
        self.token = token_urlsafe()
        self.password = "Test!" + token_urlsafe(16)
        self.row = None
        self.recovery = None
        self.confirmation = None

    def handle(self, request):
        url = urlsplit(request.url)
        query = parse_qs(url.query)
        body = request.post_data_json if request.post_data else {}
        assert request.headers.get("apikey") == KEY
        if url.path in ("/auth/v1/signup", "/auth/v1/recover"):
            assert body["email"] == EMAIL
            assert body["code_challenge"]
            if url.path.endswith("/recover"):
                self.recovery = query["redirect_to"][0]
                return 200, {}
            self.confirmation = query["redirect_to"][0]
            assert body["password"] == self.password
            return 200, {**self.identity, "identities": [{"provider": "email"}]}
        if url.path == "/auth/v1/token":
            if query["grant_type"] == ["password"]:
                assert body["email"] == EMAIL
                if body["password"] != self.password:
                    return 400, {"code": "invalid_credentials", "message": "Invalid login credentials"}
            else:
                assert query["grant_type"] == ["pkce"]
                assert body["code_verifier"] and body["auth_code"] in ("signup-code", "reset-code")
            return 200, {"access_token": self.token, "token_type": "bearer", "expires_in": 3600,
                         "refresh_token": token_urlsafe(), "user": self.identity}

        assert request.headers.get("authorization") == "Bearer " + self.token
        if url.path == "/auth/v1/logout":
            return 204, None
        if url.path == "/auth/v1/user":
            if request.method == "PUT":
                self.password = body["password"]
            return 200, self.identity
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


def accounts(browser, url):
    project = Project()
    with device(browser, url, project, 1280) as page:
        el = page.locator
        # A guest completes one lesson before registering.
        page.goto(url + "#/big-o/7")
        expect(el(".step-card__at")).to_have_text("7")
        page.goto(url + "#/progress")
        expect(el(".dial small")).to_have_text("1 / 92")
        el("#account").click()
        dialog = el("#account-dialog")
        submit = dialog.locator("form button[type=submit]")
        dialog.locator("[data-account=signup]").click()
        dialog.locator("[name=email]").fill(EMAIL)
        dialog.locator("[name=password]").fill(project.password)
        submit.click()
        expect(el("#auth-message")).to_have_text(re.compile("confirm|inbox|check your email", re.I))
        assert project.row is None

        assert project.confirmation.startswith(url)
        page.goto(project.confirmation + ("&" if "?" in project.confirmation else "?") + "code=signup-code")
        expect(el("#account")).to_have_attribute("aria-label", "Your account")
        assert "code=signup-code" not in page.url
        el("#account").click()
        el("#sign-out").click()
        expect(el("#account")).to_have_attribute("aria-label", "Sign in")
        page.goto(url + "#/progress")
        el("#account").click()
        # The fixture now accepts the verified email. Wrong passwords must still fail.
        dialog.locator("[name=email]").fill(EMAIL)
        dialog.locator("[name=password]").fill(project.password + "x")
        submit.click()
        expect(el("#auth-message")).to_have_text(re.compile("password|credentials|invalid", re.I))
        expect(el("#sign-out")).to_be_hidden()
        dialog.locator("[name=password]").fill(project.password)
        submit.click()
        expect(dialog).to_be_hidden()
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
        dialog.locator("[name=password]").fill(project.password)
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
        expect(el(".dial small")).to_have_text("0 / 92")

        # An invalid link must preserve navigation and never grant a session.
        page.goto(url + "?error=access_denied&error_code=otp_expired#/progress")
        expect(el("#auth-message")).to_have_text(re.compile("invalid|expired", re.I))
        expect(el("#sign-out")).to_be_hidden()
        assert page.url == url + "#/progress"
        assert dialog.evaluate("node => node.scrollWidth <= node.clientWidth")
        dialog.locator("[data-account=forgot]").tap()
        dialog.locator("[name=email]").fill(EMAIL)
        submit.tap()
        expect(el("#auth-message")).to_have_text(re.compile("sent|inbox|check|email", re.I))
        assert project.recovery.startswith(url)
        page.goto(project.recovery + ("&" if "?" in project.recovery else "?") + "code=reset-code")
        expect(dialog).to_be_visible()
        assert "code=reset-code" not in page.url
        new_password = "New!" + token_urlsafe(16)
        dialog.locator("[name=password]").fill(new_password)
        with page.expect_response(lambda r: "/auth/v1/user" in r.url and r.request.method == "PUT"):
            submit.tap()
        assert project.password == new_password
        expect(dialog).to_contain_text(re.compile("updated|changed|saved", re.I))
    print("Signup, sign-in, guest import, account isolation, cross-device sync and recovery passed")


if __name__ == "__main__":
    run(accounts, prefix="dist/")
