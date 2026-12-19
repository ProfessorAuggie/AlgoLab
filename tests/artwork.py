"""Render sharing and home-screen icons using only the current application's artwork."""
from struct import pack

from browser import ROOT, run


def render(browser, url):
    page = browser.new_page(
        viewport={"width": 1200, "height": 630},
        locale="en-US", color_scheme="light", reduced_motion="reduce",
    )
    page.goto(url)
    page.wait_for_selector(".hero .sort-scene")
    page.add_style_tag(content="""
        #mast, #end, .actions, .map-link, #sort-demo .sort-controls,
        #switch-demo, .demo-selector, .catalogue > :not(.hero) {display: none}
        .hero {position: fixed; inset: 0; width: 100%; height: 100%; margin: 0;
               padding: 50px 47px 56px 62px; grid-template-columns: 1fr 1.31fr;
               gap: 0; border: none; background: var(--page)}
        .welcome .identity {font-size: 34px; margin-bottom: 52px; gap: 14px}
        .welcome .identity img {width: 56px; height: 56px; border-radius: 14px}
        .welcome .identity small {font-size: 15px; margin-top: 8px}
        .welcome h1 {font-size: 61px; margin-block: 22px}
        .welcome p {font-size: 20px; max-width: 450px}
    """)
    page.evaluate("""() => {
        document.querySelector('.welcome').prepend(document.querySelector('.identity'))
    }""")
    page.screenshot(path=ROOT / "share.png", animations="disabled")
    page.set_content("""
      <body style="margin:0;background:transparent">
        <img style="display:block;width:100vw;height:100vh" src="./lab/mark.svg">
      </body>
    """)
    page.locator("img").evaluate("img => img.decode()")
    # Browsers expect a directory of small PNGs in the legacy icon.
    sizes = (16, 32, 48)
    directory = pack("<HHH", 0, 1, len(sizes))
    payload = b""
    for size in sizes:
        page.set_viewport_size({"width": size, "height": size})
        data = page.screenshot(omit_background=True)
        directory += pack("<BBBBHHII", size, size, 0, 0, 1, 32, len(data),
                          6 + 16 * len(sizes) + len(payload))
        payload += data
    (ROOT / "favicon.ico").write_bytes(directory + payload)
    page.set_viewport_size({"width": 180, "height": 180})
    page.add_style_tag(content="body{background:#192247!important}")
    page.screenshot(path=ROOT / "icon.png")
    page.close()


if __name__ == "__main__":
    run(render)
