"""Check text contrast and browser theme color in both modes."""

from playwright.sync_api import expect

from browser import run


def luminance(rgb):
    # Convert sRGB to linear light before calculating WCAG relative luminance.
    value = rgb.removeprefix("#")
    if len(value) == 3:
        value = "".join(c * 2 for c in value)
    channels = [n / 255 for n in bytes.fromhex(value)]
    linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return sum(value * weight for value, weight in zip(linear, (0.2126, 0.7152, 0.0722)))


def check_palette(browser, url):
    page = browser.new_page(color_scheme="light", reduced_motion="reduce")
    page.goto(url)
    page.wait_for_selector(".home-start")
    for theme in ("light", "dark"):
        if theme == "dark":
            page.locator("[data-theme-toggle]").click()
        expect(page.locator("html")).to_have_attribute("data-theme", theme)
        colors = page.evaluate("""() => {
          const styles = getComputedStyle(document.documentElement)
          return Object.fromEntries([...styles].filter(key => key.startsWith('--')).map(key =>
            [key.slice(2), styles.getPropertyValue(key).trim()]))
        }""")
        expect(page.locator('meta[name="theme-color"]')).to_have_attribute("content", colors["page"])
        for fg, bg in (("ink", "page"), ("ink-3", "page"), ("accent", "page"),
                       ("accent-ink", "accent-100"), ("on-accent", "accent"),
                       ("on-accent", "accent-deep"), ("on-accent", "teal"),
                       ("on-danger", "danger"), ("on-danger", "danger-hover"),
                       ("code-kw", "code-bg"), ("code-fg", "code-bg")):
            low, high = sorted(luminance(colors[key]) for key in (fg, bg))
            ratio = (high + 0.05) / (low + 0.05)
            assert ratio >= 4.5, f"{theme} {fg} on {bg} has {ratio:.2f} to 1 contrast"
    page.close()
    print("Passed light and dark theme colors and text contrast checks.")


if __name__ == "__main__":
    run(check_palette)
