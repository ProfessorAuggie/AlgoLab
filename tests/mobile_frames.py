"""Optional browser sweep of every lesson at a narrow phone width."""
from browser import run
from run import visit


def mobile_frames(browser, url):
    with visit(browser, url, width=320) as page:
        page.set_viewport_size({"width": 320, "height": 640})
        page.goto(url + "#/big-o/1")
        page.wait_for_selector("#field")
        count, issues = page.evaluate("""async () => {
          const {course} = await import('./lab/course.js')
          const issues = []
          let count = 0
          for (const item of course) {
            history.replaceState(null, '', '#/' + item.id + '/1')
            dispatchEvent(new HashChangeEvent('hashchange'))
            for (let i = 0; i < item.steps.length; i++) {
              if (i) document.querySelector('#next').click()
              const field = document.querySelector('#field')
              const button = document.querySelector('#next').getBoundingClientRect()
              const svg = field.querySelector('svg')
              const box = svg.getBBox()
              const view = svg.viewBox.baseVal
              const outside = box.x < -1 || box.y < -1 ||
                box.x + box.width > view.width + 1 || box.y + box.height > view.height + 1
              if (outside || document.documentElement.scrollWidth > innerWidth ||
                  button.bottom > innerHeight + 1 || field.dataset.lesson !== item.id ||
                  location.hash !== '#/' + item.id + '/' + (i + 1)) {
                issues.push([item.id, i + 1])
              }
              count++
            }
          }
          return [count, issues]
        }""")
        assert not issues, issues
        print(f"{count} frames fit a 320 × 640 viewport")


if __name__ == "__main__":
    run(mobile_frames, prefix="dist/")
