"""Run with python tests/lessons.py from a checkout.

Setup: python -m pip install playwright
Use a system Chromium/Chrome, or run python -m playwright install chromium.
The test runs on an ephemeral loopback server with an isolated browser profile.
"""

from browser import run


LESSONS = 86
STEPS = 529



# Use the rendered controls, with one animation frame per step to let the SVG
# settle. Run a lesson at a time so a failure identifies its exact route.
WALK = r"""
async (route) => {
    const find = selector => document.querySelector(selector);
    const check = (condition, message) => {
        if (!condition) throw new Error(location.hash + ': ' + message);
    };
    const steps = document.querySelectorAll('.steps [data-step]');
    const pages = document.querySelectorAll('.step-card__page');
    const back = find('[data-nav="back"]');
    const next = find('[data-nav="next"]');
    check(steps.length > 1 && steps.length === pages.length, 'Step and page counts');
    check(find('.tree__lesson.is-active').hash === route, 'Active lesson');
    check(find('.lesson h1').textContent.trim(), 'Lesson title');
    for (let i = 0; i < steps.length; i++) {
        await new Promise(requestAnimationFrame);
        check(location.hash === route + '/' + (i + 1), 'Expected step ' + (i + 1));
        check(find('[aria-current="step"] [data-step]') === steps[i], 'Step indicator');
        check(pages[i].matches('.is-current[aria-hidden="false"]'), 'Active card');
        check(pages[i].querySelector('.step-card__body').innerText.trim(), 'Explanation');
        check(back.disabled === (i === 0) && !next.disabled, 'Navigation buttons');
        const diagram = find('[data-slot="stage"] svg.scene');
        check(diagram && diagram.clientWidth && diagram.clientHeight, 'Visible diagram');
        const box = diagram.getBBox();
        check(box.width > 0 && box.height > 0, 'Empty diagram');
        check(!/\b(?:NaN|undefined)\b/.test(diagram.innerHTML), 'Invalid diagram values');
        if (i + 1 < steps.length) next.click();
    }
    check(find('.tree__lesson.is-active.is-done'), 'Missing completion mark');
    next.click();
    return steps.length;
}
"""


def walk_course(browser, origin):
    page = browser.new_page(viewport={"width": 1440, "height": 900},
                            locale="en-US", reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("requestfailed", lambda request: errors.append(f"{request.url} {request.failure}"))
    page.on("response", lambda resp: errors.append(f"{resp.status} {resp.url}") if resp.status >= 400 else None)
    page.goto(origin + "#/big-o/1")
    page.wait_for_selector('.tree__lesson.is-active', state='attached')
    routes = page.eval_on_selector_all('a.tree__lesson', 'links => links.map(a => a.hash)')
    assert len(routes) == len(set(routes)) == LESSONS, routes
    assert routes[0] == "#/big-o"
    page.keyboard.press("ArrowRight")
    page.wait_for_url("**/#/big-o/2")
    page.locator('[data-nav="back"]').click()
    page.wait_for_url("**/#/big-o/1")
    page.locator('.steps [data-step="1"]').click()
    page.wait_for_url("**/#/big-o/2")
    page.keyboard.press("ArrowLeft")
    total = 0
    for route in routes:
        page.wait_for_url("**/" + route + "/1", timeout=10000)
        total += page.evaluate(WALK, route)
        assert not errors, (route, errors[:5])
    assert total == STEPS, f"Expected {STEPS} steps, found {total}"
    page.wait_for_url("**/#/big-o/1")
    page.reload()
    page.wait_for_selector('.tree__lesson.is-active', state='attached')
    assert page.locator('.tree__lesson.is-done').count() == LESSONS, 'Progress lost after reload'
    assert not errors, errors[:5]
    print(f"Passed {LESSONS} lessons, {total} steps, course wraparound and progress after reload.")


if __name__ == "__main__":
    run(walk_course)
