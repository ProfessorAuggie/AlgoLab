"""Render sharing and home-screen icons using only the current application's artwork."""
from browser import ROOT, run


def render(browser, url):
    page = browser.new_page(
        viewport={"width": 1200, "height": 630},
        locale="en-US", color_scheme="light", reduced_motion="reduce",
    )
    page.goto(url)
    page.wait_for_selector(".hero .map")
    page.add_style_tag(content="""
        #mast, #end, .hero .actions, .map-link, .catalogue > :not(.hero) {display: none}
        .hero {position: fixed; inset: 0; width: 100%; height: 100%; margin: 0;
               border-radius: 0; padding: 56px; grid-template-columns: 1fr 1fr}
        .welcome .identity {font-size: 39px; color: white; margin-bottom: 50px; gap: 14px}
        .welcome .identity b {color: #85ecd8}
        .welcome .identity img {width: 60px; height: 60px}
        .welcome .details {font-size: 18px}
        .welcome .details svg {width: 22px; height: 22px}
        .welcome h1 {font-size: 54px; margin-block: 22px}
        .welcome p {font-size: 21px; max-width: 480px}
        .path-stats {font-size: 18px; margin-top: 32px; padding: 12px 20px}
    """)
    page.evaluate("""() => {
        document.querySelector('.welcome').prepend(document.querySelector('.identity'))
    }""")
    page.screenshot(path=ROOT / "share.png", animations="disabled")
    page.set_viewport_size({"width": 180, "height": 180})
    page.set_content("""
      <body style="margin:0;background:#5147df">
        <img style="display:block" src="./lab/mark.svg" width="180" height="180">
      </body>
    """)
    page.locator("img").evaluate("img => img.decode()")
    page.screenshot(path=ROOT / "icon.png")
    page.close()


if __name__ == "__main__":
    run(render)
