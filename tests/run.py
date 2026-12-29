"""Exercise the static app through its public controls in a fresh browser context."""

import re
from contextlib import contextmanager

from playwright.sync_api import expect

from browser import ROOT, course_resource, run


@contextmanager
def visit(browser, url, width=1280):
    mobile = width < 600
    context = browser.new_context(
        viewport={"width": width, "height": 760},
        is_mobile=mobile, has_touch=mobile, locale="en-US",
        color_scheme="light", reduced_motion="reduce",
    )
    # Full-course regression suite. Supply only the course authorization
    # fixture here, keeping local history tests independent of account sync.
    token = "browser-test"
    module = (ROOT / "dist/lab/access.js").read_text()
    context.route("**/lab/access.js", lambda route: route.fulfill(
        content_type="text/javascript", body=module + f"\nawait unlock(()=>'{token}')"))
    context.route("**/api/chapters*", lambda route: course_resource(route, token))
    errors = []
    page = context.new_page()
    page.set_default_timeout(5000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
    try:
        page.goto(url)
        expect(page.locator("#body h1")).to_be_visible()
        yield page
        assert not errors, errors
    finally:
        context.close()


def check_frame(page, slug, number):
    expect(page).to_have_url(re.compile(rf"#/{re.escape(slug)}/{number}$"))
    expect(page.locator('.steps__item[aria-current="step"] .steps__num')).to_have_text(str(number))
    expect(page.locator(".step-card__at")).to_have_text(str(number))
    expect(page.locator("#field svg.scene")).to_be_visible()
    current = page.locator('.step-card__page.is-current[aria-hidden="false"]')
    expect(current.locator("h2")).not_to_be_empty()
    paragraphs = current.locator(".step-card__body p")
    expect(paragraphs.first).to_be_visible()
    for paragraph in paragraphs.all():
        expect(paragraph).not_to_be_empty()
    expect(page.locator(".study-link")).to_have_attribute("href", f"#/challenges/{slug}")


def home_and_lessons(browser, url):
    with visit(browser, url) as page:
        el = page.locator
        expect(el("#catalog .topic")).to_have_count(14)
        el("#theme").click()
        expect(el("html")).to_have_attribute("data-mode", "dark")
        el("#list").click()
        page.reload()
        expect(el("#theme")).to_have_attribute("aria-pressed", "true")
        expect(el("#list")).to_have_attribute("aria-pressed", "true")
        el("#grid").click()

        # The homepage displays the sorting demo before the route demo.
        expect(el("#mast .identity")).to_have_text("DSAlgo Lab")
        expect(el("#sort-demo .sort-scene")).to_be_visible()
        el('[data-sort="reset"]').click()
        expect(el("#sort-demo")).to_have_attribute("data-step", "1")
        el('[data-sort="next"]').click()
        expect(el("#sort-demo")).to_have_attribute("data-step", "2")
        el('[data-sort="prev"]').click()
        expect(el("#sort-demo")).to_have_attribute("data-step", "1")
        el('[data-sort="play"]').click()
        expect(el("#sort-demo")).not_to_have_attribute("data-step", "1")
        el('[data-sort="reset"]').click()
        el('[data-demo="1"]').click()

        # The weighted map supports pointer and keyboard activation.
        el('[data-dest="3"]').click()
        expect(el("#network .path-stats strong")).to_have_text("A → C → D")
        expect(el("#network .path-stats b")).to_contain_text("4")
        el('[data-dest="5"]').press("Enter")
        expect(el('[data-dest="5"]')).to_be_focused()
        expect(el("#network .path-stats strong")).to_have_text("A → C → D → F")
        expect(el("#network .path-stats b")).to_contain_text("8")

        el('[data-demo="0"]').click()
        el("#browse").click()
        el("#catalog .topic").last.click()
        expect(el("#dialog .chapter-picker")).to_be_visible()
        page.keyboard.press("Escape")
        expect(el("#dialog")).to_be_hidden()
        el('#catalog [href="#/lessons/analysis"]').click()
        el('.syllabus [href="#/big-o/1"]').click()
        check_frame(page, "big-o", 1)
        expect(el("#rail .chapters details")).to_have_count(14)
        expect(el("#rail a[data-lesson]")).to_have_count(92)
        expect(el("#rail a[aria-current]")).to_have_attribute("href", "#/big-o/1")
        expect(el("#field svg.scene")).to_be_visible()
        expect(el(".step-card__page.is-current .step-card__body p")).to_have_count(2)
        expect(el(".facts-card dd")).to_have_text(["1", "1", "2", "4"])
        expect(el(".step-card__page.is-current .note p")).not_to_be_empty()
        expect(el("[data-nav=back]")).to_be_disabled()
        expect(el("#field .tag--coral text")).to_have_text("n = 2")
        el("[data-nav=next]").click()
        check_frame(page, "big-o", 2)
        expect(el("#field .tag--coral text")).to_have_text("n = 4")
        el("[data-nav=back]").click()
        check_frame(page, "big-o", 1)
        page.keyboard.press("ArrowRight")
        check_frame(page, "big-o", 2)
        page.keyboard.press("ArrowLeft")
        check_frame(page, "big-o", 1)
        el("#speed").select_option("600")
        el("#play").click()
        expect(el('.steps__item[aria-current="step"] .steps__num')).not_to_have_text("1")
        el("#play").click()
        el("#restart").click()
        check_frame(page, "big-o", 1)
        total = el("button[data-step]").count()
        el("button[data-step]").last.click()
        check_frame(page, "big-o", total)
        expect(el(".facts-card dd")).to_have_text(["1", "3", "8", "64"])
        expect(el(".code__line.is-focus i")).to_have_text(["11", "12", "13", "14"])
        expect(el("#rail .rail-meter b")).to_have_text("1 / 92")
        expect(el("#end nav a")).to_have_text(["AlgoHub", "CodeNerve", "AlgoNerve"])
        expect(el('#end [href="#/progress"]')).to_contain_text("1 / 92")
        el("[data-nav=next]").click()
        check_frame(page, "memory", 1)
        el("[data-nav=next]").click()
        el("#mast .identity").click()
        page.reload()
        el(".hero-btn").click()
        check_frame(page, "memory", 2)

        page.keyboard.press("Control+k")
        search = el('#dialog input[type="search"]')
        expect(search).to_be_visible()
        search.fill("no-such-lesson-123")
        expect(el('#dialog a[href^="#/"]')).to_have_count(0)
        # Native search fields consume Escape while they still have a value.
        search.clear()
        page.keyboard.press("Escape")
        expect(el("#dialog")).to_be_hidden()
        el("#search").click()
        search.fill("stacks")
        el('#dialog a[href="#/stacks/1"]').click()
        check_frame(page, "stacks", 1)
        expect(el("#dialog")).to_be_hidden()

        el('#mast nav [href="#/cheatsheets"]').click()
        el("#filter").fill("binary-exponentiation")
        expect(el("#library details")).to_have_count(1)
        el("#library summary").click()
        expect(el("#library .source")).to_be_visible()

    print("Home, map, playback, saved position, search and study sheets passed")


def quiz_round(page, mode):
    """Learn answers from feedback, then retry after the choices are shuffled."""
    el = page.locator
    el(f'#mast nav [href="#/{mode}"]').click()
    choices = el(".choices button")
    count = 4 if mode == "practice" else 3
    expect(choices).to_have_count(count)
    answers = {}
    for attempt in range(2):
        score = 0
        for number in range(5):
            prompt = el(".quiz-copy h2").inner_text()
            options = el(".choices button span").all_text_contents()
            assert len(set(options)) == count, options
            if attempt == 0:
                assert prompt not in answers, prompt
                selected = 0
            else:
                selected = options.index(answers[prompt])
            choices.nth(selected).click()
            expect(el(".response[role=status] p")).not_to_be_empty()
            expect(el(".choices button:disabled")).to_have_count(count)
            answer = el(".choices button.right span").text_content()
            if attempt:
                assert answer == answers[prompt]
            answers[prompt] = answer
            correct = options[selected] == answer
            score += int(correct)
            expect(el(".choices .wrong")).to_have_count(int(not correct))
            expect(el(".quiz-status b")).to_have_text(f"{score} / 5")
            if number < 4:
                el("#advance").click()
            elif not attempt:
                el("#retry").click()
                expect(el(".quiz-status b")).to_have_text("0 / 5")
    assert score == 5
    # Force an incorrect response even if the first round happened to be perfect.
    el("#retry").click()
    answer = answers[el(".quiz-copy h2").inner_text()]
    options = el(".choices button span").all_text_contents()
    wrong = next(i for i, value in enumerate(options) if value != answer)
    choices.nth(wrong).click()
    expect(el(".choices .wrong")).to_have_count(1)
    expect(el(".quiz-status b")).to_have_text("0 / 5")


def quiz_and_progress(browser, url):
    with visit(browser, url) as page:
        el = page.locator
        el(".hero-btn").click()
        el("button[data-step]").last.click()
        el("[data-nav=next]").click()
        check_frame(page, "memory", 1)
        for mode in ("practice", "challenges"):
            quiz_round(page, mode)
        el('#mast nav [href="#/progress"]').click()
        expect(el(".dashboard")).to_be_visible()
        page.reload()
        for mode in ("practice", "challenges"):
            expect(el(f'.scores [href="#/{mode}"]')).to_contain_text("5 / 5")
        for state in ("done", "active"):
            expect(el(f'[data-state="{state}"] strong')).to_have_text("1")
        el('[data-state="done"]').click()
        expect(el("#state")).to_have_value("done")
        expect(el("#library .history")).to_have_count(1)
        expect(el("#library .history")).to_have_attribute("href", re.compile(r"#/big-o/\d+$"))
        el("#state").select_option("active")
        expect(el('[data-state="active"]')).to_have_attribute("aria-pressed", "true")
        expect(el("#library .history")).to_have_attribute("href", "#/memory/1")
        el('[data-time="week"]').click()
        expect(el(".barplot button")).to_have_count(7)
        assert sum(map(int, el(".barplot b").all_text_contents())) == 1
        el("#action").click()
        expect(el("#erase")).to_be_visible()
        page.keyboard.press("Escape")
        expect(el('[data-state="done"] strong')).to_have_text("1")
        el("#action").click()
        el("#erase").click()
        expect(el("#dialog")).to_be_hidden()
        page.reload()
        for state in ("done", "active"):
            expect(el(f'[data-state="{state}"] strong')).to_have_text("0")
        expect(el("#library .history i.new")).to_have_count(92)
        expect(el(".scores")).not_to_contain_text("5 / 5")

    print("Practice, challenges, scoring, progress, filters and reset passed")


def fits_viewport(page):
    width = page.evaluate("document.documentElement.scrollWidth")
    viewport = page.viewport_size["width"]
    assert width <= viewport + 1, f"{page.url} overflows by {width - viewport}px"


def navigation_panel(browser, url):
    with visit(browser, url) as page:
        el = page.locator
        el('#menu').click()
        expect(el('#dialog .stacked a')).to_have_count(6)
        expect(el('#dialog .chapters [data-lesson]')).to_have_count(92)
        search = el('#dialog .chapter-search input')
        search.fill('not-a-real-lesson')
        expect(el('#dialog .empty')).to_be_visible()
        search.press('Escape')
        expect(search).to_have_value('')
        search.fill('binary search tree')
        expect(el('#dialog [data-lesson=binary-search-trees]')).to_be_visible()
        el('#dialog [data-lesson=binary-search-trees]').click()
        check_frame(page, 'binary-search-trees', 1)
        el('[data-nav=next]').click()
        el('#rail summary').first.press('Space')
        check_frame(page, 'binary-search-trees', 2)
        el('#menu').click()
        el('#dialog .stacked [href="#/"]').click()
        expect(el('.hero')).to_be_visible()
        el('#menu').click()
        el('.panel-resume').click()
        check_frame(page, 'binary-search-trees', 2)
    print("Navigation, lesson filtering, keyboard controls and resume passed")


def mobile_and_rtl(browser, url):
    with visit(browser, url, width=360) as page:
        el = page.locator
        fits_viewport(page)
        el("#menu").tap()
        el('#dialog nav [href="#/lessons"]').tap()
        el('#catalog [href="#/lessons/history"]').tap()
        el('.syllabus [href="#/stacks/1"]').tap()
        check_frame(page, "stacks", 1)
        fits_viewport(page)
        el("#language").tap()
        el('#dialog button[data-lang="ar"]').tap()
        expect(el("html")).to_have_attribute("dir", "rtl")
        expect(el("html")).to_have_attribute("lang", "ar")
        el("[data-nav=next]").tap()
        check_frame(page, "stacks", 2)
        expect(el("#field")).to_have_attribute("dir", "ltr")
        expect(el(".code")).to_have_css("direction", "ltr")
        fits_viewport(page)
        page.reload()
        expect(el("html")).to_have_attribute("dir", "rtl")
        el("#mast .identity").tap()
        expect(el(".hero")).to_be_visible()
        fits_viewport(page)
        el("#language").tap()
        el('#dialog button[data-lang="en"]').tap()
        expect(el("html")).to_have_attribute("dir", "ltr")

        page.goto(url + "#/arrays/1")
        check_frame(page, "arrays", 1)
        page.evaluate("scrollTo(0,600)")
        field = el(".system-view")
        assert abs(field.bounding_box()["y"]) < 1
        code_y = el(".code-panel").bounding_box()["y"]
        el("[data-nav=next]").tap()
        check_frame(page, "arrays", 2)
        assert abs(field.bounding_box()["y"]) < 1
        assert abs(el(".code-panel").bounding_box()["y"] - code_y) < 2
        page.goto(url + "#/memory/6")
        expect(el("#field .ptr:visible")).to_have_count(2)
        el("[data-nav=next]").tap()
        expect(el("#field .ptr:visible")).to_have_count(1)
        el(".worked-trigger").tap()
        expect(el("dialog.worked")).to_be_visible()
        el(".worked [data-next]").tap()
        expect(el(".worked h3")).to_have_text("Give a cell a name")
        page.keyboard.press("ArrowRight")
        expect(el(".worked .source .lit i")).to_have_text("3")
        page.keyboard.press("Escape")
        expect(el("dialog.worked")).to_be_hidden()
        check_frame(page, "memory", 7)
        el(".example summary").evaluate("s=>s.click()")
        expect(el(".example .sample .board")).to_be_visible()
        el(".example .sample button:last-child").evaluate("b=>b.click()")
        expect(el(".example .sample h3")).to_have_text("Reserve the result")
        expect(page).to_have_url(re.compile(r"#/memory/7$"))
        fits_viewport(page)
    print("Mobile controls, pinned diagrams, extra examples and right-to-left layout passed")


def illustrated_steps(browser, url):
    with visit(browser, url + "#/stacks/3") as page:
        el = page.locator
        check_frame(page, "stacks", 3)
        expect(el("#field .t-tag:visible")).to_contain_text(["top() → 40"])
        el("[data-nav=next]").click()
        expect(el("#field .t-tag:visible")).to_contain_text(["pop() → 40"])
        expect(el(".code__line.is-focus i")).to_have_text(["4", "5", "6", "7"])
        # Colour transitions are allowed in reduced motion. Blocks move immediately.
        assert not el("#field").evaluate("""node => node.getAnimations({subtree:true})
            .some(a => a.effect.getKeyframes().some(k => k.transform || k.translate))""")
        page.emulate_media(reduced_motion="no-preference")
        el("[data-nav=next]").click()
        expect(el("#field .t-tag:visible")).to_contain_text(["pop() → 30"])
        el("[data-nav=next]").click()
        expect(el("#field .block .t-word:visible")).to_have_text(["main()", "load()", "parse()"])
        el("[data-nav=back]").click()
        check_frame(page, "stacks", 5)
        page.goto(url + "#/binary-search/3")
        check_frame(page, "binary-search", 3)
        expect(el("#field .block.is-out .t-value")).to_have_text(["4", "9", "15", "21", "28"])
        page.goto(url + "#/quick-sort/2")
        check_frame(page, "quick-sort", 2)
        values = el("#field .block .t-value:visible")
        expect(values).to_have_text(["2", "5", "8", "3", "7", "1", "6", "4"])
        el("[data-nav=next]").click()
        check_frame(page, "quick-sort", 3)
        expect(values).to_have_text(["2", "3", "1", "5", "7", "8", "6", "4"])

        # These six lessons share controls but use the alternate diagram renderer.
        for slug in ("binary-exponentiation", "fenwick-tree", "a-star",
                     "rod-cutting", "euclid-gcd", "sieve-of-eratosthenes"):
            page.goto(url + f"#/{slug}/1")
            check_frame(page, slug, 1)
            expect(el("#field .board .focus").first).to_be_visible()
            el("[data-nav=next]").click()
            check_frame(page, slug, 2)
            expect(el(".code__line.is-focus")).to_have_count(1)
            expect(el(".facts-card dd").first).not_to_be_empty()
    print("3D trays, binary search, animated swaps, reduced motion and six extra lessons passed")


def existing_progress(browser, url):
    with visit(browser, url) as page:
        page.evaluate("""() => {
          localStorage.setItem('algolab:done', '["arrays"]')
          localStorage.setItem('algolab:recent', '[{"id":"stacks","step":59}]')
          localStorage.setItem('algolab:lang', 'hi')
        }""")
        page.reload()
        expect(page.locator("html")).to_have_attribute("lang", "hi")
        page.locator(".hero-btn").click()
        expect(page.locator(".lesson__head h1")).to_be_visible()
        total = page.locator("button[data-step]").count()
        check_frame(page, "stacks", total - 1)
        page.goto(url + "#/memory/9999")
        check_frame(page, "memory", 6)
        page.goto(url + "#/progress")
        expect(page.locator(".dial small")).to_have_text("1 / 92")
        page.locator("#filter").fill("ऐरे")
        expect(page.locator('.history[href^="#/arrays/"]')).to_be_visible()
        page.locator("#action").click()
        page.locator("#erase").click()
        page.reload()
        expect(page.locator(".dial small")).to_have_text("0 / 92")
        expect(page.locator("html")).to_have_attribute("lang", "hi")
    print("Earlier saved progress, old bookmarks, Hindi search and reset passed")


if __name__ == "__main__":
    run(illustrated_steps, home_and_lessons, navigation_panel, quiz_and_progress, mobile_and_rtl, existing_progress, prefix="dist/")
