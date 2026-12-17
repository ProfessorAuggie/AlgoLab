"""Check progress graphs and reset behavior with python tests/progress.py."""

import json
from urllib.parse import urlsplit

from playwright.sync_api import expect

from browser import run


def check_progress(browser, url):
    # Seed both generations of storage just once. Reload must not restore
    # completed lessons or quiz scores from a legacy installation.
    score = {"all": {"best": 4, "total": 5, "rounds": 2}}
    saved = {
        "done": ["arrays"],
        "positions": {"arrays": 2, "memory": 2},
        "recent": [{"id": "memory", "step": 2}],
        "practice": score,
        "challenges": score,
    }
    progress = {
        f"{prefix}:{key}": json.dumps(value)
        for prefix in ("algolab", "dsalgolab")
        for key, value in saved.items()
    }
    keep = {"dsalgolab:theme": "dark", "dsalgolab:lang": "en",
            "dsalgolab:layout": "list", "unrelated": "keep"}
    address = urlsplit(url)
    storage = {"origin": f"{address.scheme}://{address.netloc}", "localStorage": [
        {"name": key, "value": value} for key, value in {**progress, **keep}.items()
    ]}
    context = browser.new_context(storage_state={"cookies": [], "origins": [storage]},
                                  viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = context.new_page()
    page.set_default_timeout(10000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    ring = page.locator("[data-progress-ring]")
    chapters = page.locator("button[data-progress-chapter]")
    dialog = page.locator("dialog[data-reset-dialog]")

    def check_ring(done, started):
        expect(ring).to_have_attribute("data-total", "86")
        expect(ring).to_have_attribute("data-completed", str(done))
        expect(ring).to_have_attribute("data-started", str(started))

    def check_week(today):
        page.locator('[data-chart="week"]').click()
        days = page.locator("[data-progress-day]")
        expect(days).to_have_count(7)
        assert days.evaluate_all("days => days.map(d => d.dataset.count)") == ["0"] * 6 + [str(today)]

    page.goto(url + "#/progress")
    check_ring(1, 1)
    expect(page.locator('.study__row[href="#/memory/3"]')).to_be_visible()
    # Old completions have no date. Only the new Big-O completion belongs to today.
    page.locator('.study__row[href="#/big-o/1"]').click()
    page.wait_for_url(url + "#/big-o/1")
    page.locator(".steps [data-step]").last.click()
    page.locator(".progress-pill").click()
    check_ring(2, 1)
    expect(chapters).to_have_count(14)
    counts = chapters.evaluate_all("""buttons => buttons.map(({dataset: d}) =>
        [d.progressChapter, d.completed, d.started])""")
    expected = [["0", "1", "1"], ["1", "1", "0"]]
    expected.extend([str(i), "0", "0"] for i in range(2, 14))
    assert counts == expected, counts
    first = page.locator('[data-progress-chapter="0"]')
    for value, count in (("0", 4), ("", 86)):
        first.click()
        expect(page.locator("[data-chapter-filter]")).to_have_value(value)
        expect(page.locator(".study__row:visible")).to_have_count(count)
    completed = page.locator('[data-progress-status="Completed"]')
    completed.click()
    expect(page.locator(".study__row:visible")).to_have_count(2)
    completed.click()
    expect(page.locator(".study__row:visible")).to_have_count(86)
    check_week(1)

    page.set_viewport_size({"width": 360, "height": 740})
    page.locator("[data-progress-reset]").click()
    expect(dialog).to_be_visible()
    expect(dialog.locator("[data-reset-cancel]")).to_be_focused()
    dialog.locator("[data-reset-cancel]").click()
    expect(dialog).to_be_hidden()
    page.reload()
    check_ring(2, 1)
    check_week(1)
    page.locator("[data-progress-reset]").click()
    # Another tab, including an open chapter, must also lose the old links.
    home = context.new_page()
    home.on("pageerror", lambda e: errors.append(str(e)))
    home.goto(url)
    home.locator("[data-home-chapter='0']").click()
    expect(home.locator('.home-dialog a[href="#/memory/3"]')).to_be_visible()
    dialog.locator("[data-reset-confirm]").click()
    expect(home.locator('.home-dialog a[href="#/memory/1"]')).to_be_visible()
    expect(home.locator('.home-start')).to_have_attribute("href", "#/big-o/1")
    home.close()
    expect(dialog).to_be_hidden()
    check_ring(0, 0)
    expect(page.locator(".progress-pill__count")).to_have_text("0 / 86")
    expect(page.locator(".study__resume")).to_have_attribute("href", "#/big-o/1")
    expect(page.locator(".progress-scores b")).to_have_text(["—", "—"])
    page.reload()
    check_ring(0, 0)
    check_week(0)
    actual = page.evaluate("Object.fromEntries(Object.entries(localStorage))")
    assert not actual.get("dsalgolab:completedOn")
    for key, value in keep.items():
        assert actual.get(key) == value, key
    for key in progress:
        assert not actual.get(key) or not json.loads(actual[key]), key
    expect(page.locator(".study__row.is-done")).to_have_count(0)
    page.locator('.study__row[href="#/memory/1"]').click()
    page.wait_for_url(url + "#/memory/1")
    page.wait_for_selector(".lesson h1")
    assert not errors, errors
    context.close()
    print("Passed graph filters, weekly completions, mobile cancel and cross-tab reset.")

    private = browser.new_page(reduced_motion="reduce")
    private.add_init_script("""Object.defineProperty(window, "localStorage", {
        get() { throw new DOMException("Disabled for test", "SecurityError") }
    })""")
    private.goto(url + "#/big-o/1")
    private.locator(".steps [data-step]").last.click()
    private.locator(".progress-pill").click()
    expect(private.locator("[data-progress-ring]")).to_have_attribute("data-completed", "1")
    private.locator("[data-progress-reset]").click()
    private.locator("[data-reset-confirm]").click()
    expect(private.locator("[data-progress-ring]")).to_have_attribute("data-completed", "0")
    private.close()
    print("Passed in-memory reset when browser storage is blocked.")


if __name__ == "__main__":
    run(check_progress)
