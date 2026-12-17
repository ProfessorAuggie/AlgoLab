"""Run python tests/languages.py with the Playwright setup in lessons.py."""

from browser import run


LANGUAGES = set("en es pt fr it de nl pl tr id vi el uk ru zh-Hans zh-Hant ja ko hi ar he".split())
FIRST = "#/big-o/1"
LATE = "#/p-vs-np/1"
MENU = "[data-lang-menu]"


def choose(page, lang):
    page.locator(MENU).click()
    page.locator(f'.langs [data-code="{lang}"]').click()


def lesson(page, lang, route):
    page.wait_for_function(
        """([lang, route]) => document.documentElement.lang === lang &&
           location.hash === route && document.querySelector('.lesson h1') &&
           document.querySelector('[data-slot=stage] svg.scene') &&
           document.querySelector('.step-card__page.is-current .step-card__body')""",
        arg=[lang, route],
    )
    direction = "rtl" if lang in ("ar", "he") else "ltr"
    assert page.locator("html").get_attribute("dir") == direction, lang
    assert page.locator(".brand__name").inner_text() == "DSAlgo Lab", lang
    assert "DSAlgo Lab" in page.locator(".brand").get_attribute("aria-label"), lang
    heading = page.locator(".lesson h1").inner_text()
    assert page.title() == f"{heading} · DSAlgo Lab", (lang, route, page.title())
    text = page.locator(".step-card__page.is-current .step-card__body").inner_text().strip()
    assert text, (lang, route)
    return text


def check_languages(browser, origin):
    page = browser.new_page(locale="en-US", reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("requestfailed", lambda req: errors.append(f"{req.url} {req.failure}"))
    page.on("response", lambda resp: errors.append(resp.url) if resp.status >= 400 else None)
    page.goto(origin + FIRST)
    page.locator(MENU).click()
    codes = page.locator(".langs [data-code]").evaluate_all("items => items.map(i => i.dataset.code)")
    assert set(codes) == LANGUAGES and len(codes) == len(LANGUAGES), codes
    page.keyboard.press("Escape")
    english = {}
    for lang in ["en"] + [code for code in codes if code != "en"] + ["en"]:
        choose(page, lang)
        first = lesson(page, lang, FIRST)
        if lang in ("en", "ar", "he"):
            # Right moves between visual columns. The lesson behind the menu must stay put.
            page.locator(MENU).click()
            page.keyboard.press("ArrowRight")
            stride = (len(codes) + 1) // 2
            expected = codes[codes.index(lang) + (stride if lang == "en" else -stride)]
            assert page.locator(".langs :focus").get_attribute("data-code") == expected, lang
            assert page.url == origin + FIRST, page.url
            page.keyboard.press("Escape")
        page.evaluate("location.hash = '#/p-vs-np'")
        late = lesson(page, lang, LATE)
        for route, text in [(FIRST, first), (LATE, late)]:
            if lang == "en":
                assert english.setdefault(route, text) == text, route
            else:
                assert text != english[route], (lang, route, "English fallback")
        if lang == "ar":
            page.reload()
            assert lesson(page, lang, LATE) == late
        page.evaluate("location.hash = '#/big-o'")
        assert lesson(page, lang, FIRST) == first
        assert not errors, (lang, errors[:5])
    page.close()
    print(f"Passed {len(codes)} languages on first and lazy-loaded lessons, RTL and keyboard checks.")


def check_recovery(browser, origin):
    page = browser.new_page(locale="en-US", reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script("""Object.defineProperty(window, 'localStorage', {
        get() { throw new DOMException('Disabled for test', 'SecurityError'); }
    })""")
    page.route("**/i18n-es-later-*.js", lambda route: route.abort())
    page.goto(origin + LATE)
    original = lesson(page, "en", LATE)
    choose(page, "es")
    page.locator(".toast.is-on").wait_for()
    assert lesson(page, "en", LATE) == original
    page.keyboard.press("ArrowRight")
    lesson(page, "en", "#/p-vs-np/2")

    # Keep the first response pending until a second selection has rendered.
    page.evaluate("location.hash = '#/big-o'")
    lesson(page, "en", FIRST)
    delayed = []
    page.route("**/i18n-de-*.js", lambda route: delayed.append(route))
    with page.expect_request("**/i18n-de-*.js") as request:
        choose(page, "de")
    choose(page, "it")
    italian = lesson(page, "it", FIRST)
    assert delayed
    page.unroute("**/i18n-de-*.js")
    for route in delayed:
        route.continue_()
    # Await the same module and the next paint instead of a time-based sleep.
    page.evaluate("""async url => {
        await import(url);
        await new Promise(requestAnimationFrame);
    }""", request.value.url)
    assert page.locator("html").get_attribute("lang") == "it", "A stale response won"
    assert lesson(page, "it", FIRST) == italian
    assert not errors, errors
    page.close()
    print("Passed failed and delayed language requests with browser storage disabled.")


if __name__ == "__main__":
    run(check_languages, check_recovery)
