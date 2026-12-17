"""Test the homepage with python tests/home.py (or pass --built after npm run build)."""

import re
import sys

from playwright.sync_api import expect

from browser import run
from languages import choose


def check_byline(page):
    byline = page.locator(".topbar .brand__byline")
    expect(byline).to_be_visible()
    expect(byline).to_have_text("By Vaibhav Kushwaha")
    credit = byline.bounding_box()
    tools = page.locator(".topbar__tools").bounding_box()
    assert (credit["x"] + credit["width"] <= tools["x"] or
            tools["x"] + tools["width"] <= credit["x"]), "Byline overlaps toolbar"


def check_demo(page):
    step = page.locator("[data-demo-step]")
    expect(step).to_have_attribute("data-demo-step", "0")
    for action, target in (("next", "1"), ("prev", "0"), ("next", "1"), ("reset", "0")):
        page.locator(f'[data-demo="{action}"]').click()
        expect(step).to_have_attribute("data-demo-step", target)
    page.locator('[data-demo="play"]').click()
    expect(step).to_have_attribute("data-demo-step", re.compile(r"[1-9]\d*"), timeout=10000)
    page.locator('[data-demo="reset"]').click()
    expect(step).to_have_attribute("data-demo-step", "0")


def check_catalog(page):
    page.locator(".home-browse").click()
    chapters = page.locator("button[data-home-chapter]")
    expect(chapters).to_have_count(14)
    expect(chapters.first).to_be_in_viewport()
    for view in ("list", "grid"):
        page.locator(f'[data-view="{view}"]').click()
        expect(page.locator(".home-chapters")).to_have_attribute("data-layout", view)
        expect(chapters).to_have_count(14)

    dialog = page.locator("dialog.home-dialog")
    catalog = []
    for chapter in chapters.all():
        chapter.click()
        expect(dialog).to_be_visible()
        links = dialog.locator('a[href^="#/"]')
        assert links.count() > 0, chapter.inner_text()
        catalog.extend(links.evaluate_all("links => links.map(a => a.hash.split('/')[1])"))
        page.keyboard.press("Escape")
        expect(dialog).to_be_hidden()
    assert len(catalog) == len(set(catalog)) == 86, catalog
    return catalog


def check_home(browser, url):
    context = browser.new_context(locale="en-US", viewport={"width": 1440, "height": 900},
                                  reduced_motion="reduce")
    page = context.new_page()
    page.set_default_timeout(10000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("requestfailed", lambda req: errors.append(f"{req.url} {req.failure}"))
    page.on("response", lambda res: errors.append(res.url) if res.status >= 400 else None)

    home = page.locator(".home")
    start = page.locator(".home-start")
    page.goto(url)
    expect(home).to_be_visible()
    check_byline(page)
    expect(home.locator("h1")).to_contain_text("Data structures")
    assert page.url == url
    expect(start).to_have_attribute("href", "#/big-o/1")
    assert page.evaluate("localStorage.getItem('dsalgolab:recent') === null")
    check_demo(page)
    # The rendered bars should finish in ascending order without opening a lesson.
    values = page.evaluate("""() => {
        const next = document.querySelector('[data-demo=next]');
        for (let n=0; n<25 && !next.disabled; n++) next.click();
        return [...document.querySelectorAll('.sort-bars text')].sort((a,b) =>
          a.getBoundingClientRect().x - b.getBoundingClientRect().x
        ).map(el => Number(el.textContent));
    }""")
    assert values == list(range(1, 8))
    expect(page.locator(".sort-note text")).to_have_text("Sorted")
    catalog = check_catalog(page)
    assert page.url == url, "Demo and catalog should not navigate away"
    start.click()
    page.wait_for_url(url + "#/big-o/1")
    page.wait_for_selector(".lesson h1")
    routes = page.locator("a.tree__lesson").evaluate_all("links => links.map(a => a.hash.split('/')[1])")
    assert catalog == routes, "Catalog and sidebar must list the same lessons in order"

    page.keyboard.press("ArrowRight")
    page.wait_for_url(url + "#/big-o/2")
    page.go_back()
    expect(home).to_be_visible()
    expect(start).to_have_attribute("href", "#/big-o/2")
    page.go_forward()
    page.wait_for_url(url + "#/big-o/2")
    page.locator(".brand").click()
    expect(home).to_be_visible()
    assert not page.evaluate("location.hash")
    page.reload()
    expect(start).to_have_attribute("href", "#/big-o/2")
    start.click()
    page.wait_for_url(url + "#/big-o/2")
    page.wait_for_selector('.steps [aria-current="step"] [data-step="1"]')
    assert not errors, errors
    print("Passed homepage, demo, all chapter dialogs, history and saved resume link.")

    other = context.new_page()
    other.goto(url)
    page.goto(url + "#/memory/3")
    expect(other.locator(".home-start")).to_have_attribute("href", "#/memory/3")
    other.goto(url + "#/big-o/3")
    other.wait_for_selector('.steps [aria-current="step"] [data-step="2"]')
    assert page.evaluate("JSON.parse(localStorage.getItem('dsalgolab:positions')).memory") == 2
    other.close()
    print("Passed cross-tab resume and saved steps.")

    page.set_viewport_size({"width": 360, "height": 740})
    page.goto(url + "#/binary-search/3")
    page.wait_for_selector('.steps [aria-current="step"] [data-step="2"]')
    check_byline(page)
    page.locator(".brand").click()
    expect(home).to_be_visible()
    expect(start).to_have_attribute("href", "#/binary-search/3")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    choose(page, "ar")
    page.wait_for_selector('html[lang="ar"][dir="rtl"] .home')
    check_byline(page)
    expect(start).to_have_attribute("href", "#/binary-search/3")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.locator(".home-browse").click()
    page.locator("button[data-home-chapter]").last.click()
    dialog = page.locator("dialog.home-dialog")
    expect(dialog).to_be_visible()
    expect(dialog).to_be_in_viewport()
    dialog.locator('a[href^="#/p-vs-np"]').click()
    page.wait_for_url(url + "#/p-vs-np/1")
    page.wait_for_selector(".lesson h1")
    expect(dialog).to_be_hidden()
    page.go_back()
    expect(page.locator("button[data-home-chapter]").last).to_be_in_viewport()
    assert not errors, errors
    context.close()
    print("Passed mobile homepage, direct lesson link, RTL and chapter navigation.")


if __name__ == "__main__":
    run(check_home, prefix="dist/" if "--built" in sys.argv else "")
