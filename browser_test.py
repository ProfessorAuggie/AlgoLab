"""Test the archived snapshot only. Run python browser_test.py [http://127.0.0.1:PORT/] after pip install playwright.
A system Chromium installation or playwright install chromium is required.
Without a URL, serve the snapshot/ folder next to this script on a private loopback port.
"""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from time import monotonic
import sys
from playwright.sync_api import sync_playwright, expect


@contextmanager
def origin():
    if len(sys.argv) > 1:
        yield sys.argv[1].rstrip("/") + "/"
        return
    class Quiet(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    folder = Path(__file__).resolve().parent / 'snapshot'
    if not (folder / 'index.html').exists():
        raise FileNotFoundError(f"Supply a local server URL or place index.html in {folder}")
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=folder)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/"
        finally:
            server.shutdown()


def audit(page, errors):
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
    page.on("requestfailed", lambda r: errors.append(f"{r.failure} {r.url}"))
    page.set_default_timeout(7000)


def desktop(browser, base, errors):
    page = browser.new_page(viewport={"width": 1366, "height": 820},
                            reduced_motion="reduce", locale="en-US", color_scheme="light")
    audit(page, errors)
    page.goto(base)
    expect(page.locator(".tree__lesson")).to_have_count(86)
    results = page.evaluate("""async () => {
      const menu = [...document.querySelectorAll('a.tree__lesson')].map(a=>[a.hash, a.textContent.trim()])
      const distinct = new Set(menu.map(([route])=>route))
      if (distinct.size !== 86) throw new Error("Incorrect number of unique lessons")
      let total = 0
      const pause = () => new Promise(resolve => setTimeout(resolve, 20))
      for (const [route, title] of menu) {
        location.hash = route + '/1'
        const end = Date.now()+6000
        while (document.querySelector('a.tree__lesson.is-active')?.hash !== route ||
               document.querySelector('main h1')?.textContent.trim() !== title ||
               !document.querySelector('main .scene')?.childElementCount) {
          if (Date.now()>end) throw new Error('Incomplete lesson ' + route + ', saw ' + document.querySelector('main h1')?.textContent)
          await pause()
        }
        const steps = document.querySelectorAll('.steps__item').length
        if (steps < 2) throw new Error('Missing timeline at ' + route)
        for (let i=0; i<steps; i++) {
          if (i) document.querySelector('[data-step="'+i+'"]').click()
          const active = document.querySelector('.steps__item[aria-current="step"] button')
          if (active?.dataset.step !== String(i) || location.hash !== route + '/' + (i + 1) ||
              !document.querySelector('.step-card__page.is-current .step-card__body')?.textContent.trim() ||
              !document.querySelector('main .scene')?.childElementCount) {
            throw new Error('Incomplete step ' + route + '/' + (i + 1))
          }
          total++
        }
      }
      return [distinct.size, total]
    }""")
    assert results == [86,529], results
    print(f"Checked diagrams and descriptions at {results[1]} steps across {results[0]} lessons.", flush=True)
    page.close()


def mobile(browser, base, errors):
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                            locale="en-US", reduced_motion="reduce", color_scheme="light")
    audit(page, errors)
    page.goto(base+"#/arrays/1")
    expect(page.locator("main h1")).to_have_text("Arrays")
    page.evaluate("window.scrollTo(0, 620)")
    stage = page.locator(".panel.system-view")
    assert abs(stage.bounding_box()["y"]) < 2
    nav = page.locator(".step-card__nav button")
    nav.last.tap()
    expect(page).to_have_url(base+"#/arrays/2")
    assert abs(stage.bounding_box()["y"]) < 2
    assert 0 < nav.last.bounding_box()["y"] < 844
    nav.first.tap()
    expect(page).to_have_url(base+"#/arrays/1")
    page.evaluate("window.scrollTo(0,0)")
    page.locator(".topbar__menu").tap()
    page.locator('a.tree__lesson[href="#/dynamic-arrays"]').tap()
    expect(page.locator("main h1")).to_have_text("Dynamic Arrays")
    page.locator('button[aria-label="Switch to the dark theme"]').tap()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    page.locator('.tool-btn--lang').tap()
    expect(page.locator('.langs__item')).to_have_count(21)
    page.locator('.langs__item').filter(has_text='Hindi').tap()
    expect(page.locator("html")).to_have_attribute("lang", "hi")
    page.goto(base+"#/p-vs-np/1")
    expect(page.locator('.tree__lesson.is-active')).to_have_attribute("href", "#/p-vs-np")
    expect(page.locator('main .scene')).to_be_visible()
    page.locator('.tool-btn--lang').tap()
    page.locator('.langs__item').filter(has_text='العربية').tap()
    expect(page.locator("html")).to_have_attribute("lang", "ar")
    expect(page.locator("html")).to_have_attribute("dir", "rtl")
    page.set_viewport_size({"width": 320, "height": 640})
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    print("Mobile passed navigation, sticky diagram, next/back, dark mode persistence, 21 language options, Hindi and Arabic RTL.", flush=True)
    page.close()


if __name__ == "__main__":
    start = monotonic()
    errors = []
    with origin() as base, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=which("chromium") or which("google-chrome"))
        try:
            desktop(browser, base, errors)
            mobile(browser, base, errors)
        finally:
            browser.close()
            if errors:
                print("Errors:", errors[:6], flush=True)
    assert not errors, errors
    print(f"Passed in {monotonic()-start:.1f} s with no failed requests, missing files or uncaught JavaScript errors.")
