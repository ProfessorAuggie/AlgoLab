"""Sweep every walkthrough at a narrow phone width using the production build."""
from browser import run
from run import visit


def mobile_frames(browser, url):
    with visit(browser, url, width=320) as page:
        page.set_viewport_size({"width": 320, "height": 640})
        page.goto(url + "#/big-o/1")
        page.wait_for_selector("#field")
        count, worked, issues = page.evaluate("""async () => {
          const {course} = await import('./lab/course.js')
          const issues = []
          let count = 0, worked = 0
          for (const item of course) {
            history.replaceState(null, '', '#/' + item.id + '/1')
            dispatchEvent(new HashChangeEvent('hashchange'))
            const host = document.querySelector('#walkthrough')
            const end = Date.now() + 5000
            while (host.hasAttribute('aria-busy') && Date.now() < end)
              await new Promise(resolve => setTimeout(resolve, 16))
            const root = host.shadowRoot
            const steps = root.querySelectorAll('button[data-step]')
            if (steps.length !== item.frameCount)
              throw Error(item.id + ': expected ' + item.frameCount + ' steps, found ' + steps.length)
            for (const [i, step] of steps.entries()) {
              if (i) step.click()
              const nav = root.querySelector('[data-nav=next]').getBoundingClientRect()
              const diagram = root.querySelector('#field svg')?.getBoundingClientRect()
              const text = root.querySelector('.step-card__page.is-current .step-card__body')
              if (!diagram?.width || !diagram.height || !text?.textContent.trim() ||
                  document.documentElement.scrollWidth > innerWidth + 1 ||
                  nav.bottom > innerHeight + 1 || nav.top < 0 || nav.left < -1 ||
                  nav.right > innerWidth + 1 || !nav.width ||
                  !step.closest('[aria-current=step]') ||
                  location.hash !== '#/' + item.id + '/' + (i + 1)) {
                issues.push([item.id, i + 1, nav.top, nav.bottom, diagram?.width, text?.textContent.length])
              }
              count++
            }
            const trigger = root.querySelector('.worked-trigger')
            if (trigger) {
              const bookmark = location.hash
              trigger.click()
              const dialog = root.querySelector('dialog.worked')
              for (const [i, [label, , , line]] of item.steps.entries()) {
                if (i) dialog.querySelector('[data-next]').click()
                const nav = dialog.querySelector('[data-next]').getBoundingClientRect()
                if (!dialog.open || dialog.querySelector('h3').textContent !== label ||
                    !dialog.querySelector('.sample-field svg')?.getBoundingClientRect().width ||
                    Number(dialog.querySelector('.lit i')?.textContent) !== line ||
                    nav.right > innerWidth || nav.bottom > innerHeight ||
                    location.hash !== bookmark) {
                  issues.push([item.id, 'worked example', i + 1])
                }
                worked++
              }
              dialog.close()
            }
          }
          return [count, worked, issues]
        }""")
        assert not issues, (len(issues), issues[:10])
        assert count == 571, count
        assert worked == 578, worked
        print(f"{count} main steps and {worked} worked example steps fit a 320 × 640 viewport")


if __name__ == "__main__":
    run(mobile_frames, prefix="dist/")
