"""End-to-end tests for study tools, search, and mobile navigation.

Uses the same browser setup as lessons.py. Test the built app under a path
prefix with "npm run build" then "python tests/study.py --built".
"""
import sys
from browser import run


def check_migration(browser, url):
    page = browser.new_page(locale="en-US", color_scheme="light")
    page.add_init_script("""
        localStorage.setItem('algolab:done', '["big-o"]');
        localStorage.setItem('algolab:positions', '{"memory":2}');
        localStorage.setItem('algolab:practice', '{"all":{"rounds":2,"best":4,"total":5}}');
        localStorage.setItem('algolab:theme', 'light');
        localStorage.setItem('dsalgolab:theme', 'dark');
    """)
    page.goto(url + '#/progress')
    page.wait_for_selector('.study__row')
    assert page.title() == 'Progress · DSAlgo Lab'
    assert page.locator('html').get_attribute('data-theme') == 'dark'
    assert page.evaluate("localStorage.getItem('dsalgolab:theme')") == 'dark'
    for key in ('done', 'positions', 'practice'):
        assert page.evaluate("key => localStorage.getItem('dsalgolab:' + key)", key), key
    assert page.locator('.study__row.is-done[href="#/big-o/1"]').is_visible()
    assert page.locator('.study__row[href="#/memory/3"]').is_visible()
    assert page.locator('.study__stat[href="#/practice"] b').inner_text() == '80%'
    page.close()
    print("Passed legacy progress migration and current theme preference.")


def check_tools(browser, url):
    check_migration(browser, url)
    page = browser.new_page(locale="en-US", viewport={"width": 1440, "height": 900},
                            reduced_motion="reduce")
    page.set_default_timeout(10000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("requestfailed", lambda request: errors.append(request.url))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.goto(url + "#/big-o/1")
    page.wait_for_url(url + "#/big-o/1")
    page.click('[data-theme-toggle]')
    page.wait_for_selector('html[data-theme="dark"]')
    page.keyboard.press("ArrowRight")
    page.wait_for_url(url + "#/big-o/2")
    page.click('.progress-pill')
    page.wait_for_selector('.study__row')
    assert page.locator('.study__row').count() == 86
    page.select_option('[data-status-filter]', 'In progress')
    assert page.locator('.study__row:visible').count() == 1
    page.click('.study__row:visible')
    page.wait_for_url(url + "#/big-o/2")
    page.locator('.steps [data-step]').last.click()
    page.click('[data-nav="next"]')
    page.wait_for_url(url + "#/memory/1")
    page.go_back()
    page.wait_for_url(url + "#/big-o/7")
    page.click('.nav [data-section=progress]')
    page.select_option('[data-status-filter]', 'Completed')
    assert page.locator('.study__row:visible').count() == 1
    assert page.locator('.study__row:visible').get_attribute('href') == '#/big-o/1'
    page.click('.nav [data-section=cheatsheets]')
    page.wait_for_selector('.study__sheet')
    assert page.locator('.study__sheet').count() == 86
    page.select_option('[data-chapter-filter]', '0')
    assert page.locator('.study__sheet:visible').count() == 4
    page.fill('.study__tools input', 'Big-O')
    assert page.locator('.study__sheet:visible').count() == 1
    page.click('.study__sheet:visible summary')
    assert 'any_pair' in page.locator('.study__sheet:visible code').inner_text()
    page.evaluate("window.print=()=>window.printed=true")
    page.click('[data-print]')
    assert page.evaluate("window.printed")
    page.emulate_media(media="print")
    assert page.locator('.study__sheet:visible').count() == 1
    assert page.locator('.topbar').is_hidden()
    page.emulate_media(media="screen")
    page.fill('.study__tools input', 'not-a-real-lesson')
    page.wait_for_selector('.study__empty')
    page.keyboard.press('Control+k')
    page.fill('.finder input', 'binary search')
    page.wait_for_selector('.finder__row.is-selected[href="#/binary-search"]')
    page.keyboard.press('Enter')
    page.wait_for_url(url + '#/binary-search/1')
    assert not errors, errors
    print("Passed saved positions, browser history, progress filters, cheatsheets, print controls and search.")

    for section in ('practice', 'challenges'):
        page.click(f'.nav [data-section="{section}"]')
        page.wait_for_selector('.exercise-choices')
        assert page.locator('.exercise-tools option').count() == 15
        for i in range(5):
            page.wait_for_selector('.exercise svg.scene')
            choices = page.locator('.exercise-choices button')
            assert choices.count() >= 2
            choices.first.click()
            page.wait_for_selector('.exercise-answer strong')
            assert page.locator('.exercise-choices button:enabled').count() == 0
            assert page.locator('.exercise-choices .is-correct').count() == 1
            if i != 4:
                page.click('.exercise-actions .btn--primary')
        score = page.locator('.exercise-header b').inner_text()
        assert page.locator('.exercise-best b').inner_text() == score
        page.click('[data-retry]')
        assert page.locator('.exercise-header b').inner_text() == '0 / 5'
        page.reload()
        page.wait_for_selector('.exercise-best b')
        assert page.locator('.exercise-best b').inner_text() == score
        assert page.locator('html').get_attribute("data-theme") == 'dark'
        page.select_option('.exercise-tools select', 'p-vs-np')
        page.locator('.exercise-choices button').first.click()
        page.click('.exercise-actions .btn--primary')
        assert page.locator('.exercise-header b').inner_text() == '0 / 1'
    page.click('.nav [data-section="progress"]')
    page.wait_for_selector('.study__stat')
    assert all('Rounds 2' in s for s in page.locator('a.study__stat').all_inner_texts())
    assert not errors, errors
    print("Passed both quiz modes, feedback, retries, chapter selection, scores and dark mode after reload.")

    page.set_viewport_size({"width": 320, "height": 650})
    for section in ('practice', 'cheatsheets', 'challenges', 'progress', 'learn'):
        page.click('[data-menu]')
        page.click(f'.sidebar__nav [data-section="{section}"]')
        selector = {'learn': '.step-card__page.is-current', 'progress': '.study__row',
                    'cheatsheets': '.study__sheet'}.get(section, '.exercise-choices')
        page.wait_for_selector(selector)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), section
        assert not page.locator('.app.is-menu-open').count()
    page.wait_for_url(url + '#/binary-search/1')
    page.click('[data-menu]')
    page.keyboard.press('ArrowRight')
    page.keyboard.press('Escape')
    assert page.url == url + '#/binary-search/1'
    page.goto(url + '#/constructor/1')
    page.wait_for_url(url + '#/big-o/1')
    assert not errors, errors
    page.close()
    print("Passed mobile navigation, menu keyboard isolation and unknown route fallback.")


if __name__ == "__main__":
    run(check_tools, prefix="dist/" if "--built" in sys.argv else "")
