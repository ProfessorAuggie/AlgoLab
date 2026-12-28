# DSAlgo Lab

**A project by Vaibhav Kushwaha**

[Open DSAlgo Lab](https://dsalgolab.vercel.app/) · [Browse the lessons](https://dsalgolab.vercel.app/#/lessons) · [Practice](https://dsalgolab.vercel.app/#/practice) · [View progress](https://dsalgolab.vercel.app/#/progress)

![DSAlgo Lab with an illustrated bubble sort demonstration](./share.png)

DSAlgo Lab teaches data structures and algorithms through 92 worked examples in 14 topics. The course has 620 illustrated steps. Each step pairs a change in the data with an explanation and the corresponding line of pseudocode.

## Try it

1. Play the bubble sort demo on the homepage. Use the step controls to predict which two columns will swap. Select the second dot to explore the shortest path between points on a graph.
2. Open [Two pointers](https://dsalgolab.vercel.app/#/two-pointers/1). Predict which end of the sequence to discard before advancing. Use the arrow keys to step through the example or play it at your preferred speed.
3. Try a challenge from the lesson or take a practice round to identify algorithms from their behavior.
4. Review time and space costs in the searchable, printable [cheatsheets](https://dsalgolab.vercel.app/#/cheatsheets). Use **Ctrl K** or **⌘ K** to jump to a lesson.

## Navigate the course

Open the menu beside the DSAlgo Lab logo on any page. The navigation panel links to all six sections and lets you resume your last lesson at its saved step. Search by topic or lesson, then press Enter to open the first match. Press Escape to clear the filter. The desktop course sidebar also supports search and shows your completion count by chapter.

Each lesson has a diagram, a short explanation, a key idea and a pseudocode panel that highlights the current operation. Select a step on the timeline to replay it. On mobile, the diagram stays in view as you scroll through the pseudocode. **Back** and **Next** stay at the bottom of the screen.

[Big-O](https://dsalgolab.vercel.app/#/big-o/1) compares four growth patterns for two, four and eight inputs. [Memory and pointers](https://dsalgolab.vercel.app/#/memory/1) shows two pointers sharing a target. [Arrays](https://dsalgolab.vercel.app/#/arrays/1) demonstrates insertion, removal and appending. Each of these lessons includes an extra example below the challenge link. Its controls let you step through a second problem without moving your lesson bookmark.

## Learning history

Progress, recent lessons, quiz results and preferences stay in the current browser. No sign-in is required. The progress page shows lesson status by topic and completions over the last seven days. Reset requires confirmation and keeps the learner's language, layout and theme.

Version 2 accepts the previous 86 lesson addresses. Saved positions are adjusted to the new example lengths. A step number can now refer to a different explanation. Previous lesson completions and overall quiz scores carry over on the same device and domain. The reorganized topics have their own quiz records.

## Languages and accessibility

The interface and topic names support 21 languages, including right-to-left layouts for Arabic and Hebrew. Lesson text is written in English. Hindi titles and summaries are included for every lesson. Where available, the browser's on-device Translator API can translate additional text on request. This may require a language model download. Availability and translation quality vary by browser and language.

Use the theme switch for light or dark mode. The app respects reduced motion preferences. The graph destinations can be selected with the keyboard.

## Run locally

Open the extracted project folder in Antigravity or another editor. Use Node.js 22 or newer. The app has no npm runtime dependencies.

```sh
npm run dev
```

Open the local address printed in the terminal. Use an HTTP server so the browser can load ES modules.

```sh
npm run build
```

Publish the generated `dist/` folder on a static host. Vercel uses the included `vercel.json`. Set `SITE_URL` to your public base URL for absolute social image links on other hosts. Hash routes require no server rewrites.

## Tests and artwork

Run `node tests/verify.mjs` to check the syllabus, pseudocode references, diagrams, translations and homepage routes. The full browser suite also requires Python 3 and Playwright. From a Python virtual environment, run

```sh
python -m pip install playwright
python -m playwright install chromium
npm test
```

The tests start a temporary local server and use disposable browser profiles. `npm run artwork` renders the sharing card and touch icon from the homepage sorting demo and SVG mark.

For a full mobile layout check, run `npm run build` followed by `python -B tests/mobile_frames.py`. This uses one fresh browser session to open every lesson and checks the drawing bounds, navigation and page width at 320 × 640.

## Source and rights

The current edition was rebuilt with AI assistance. The application source, lessons, diagrams, UI strings and graphics are in `lab/`. The deployment uses the device's system fonts. The build uses Node.js built-ins. Playwright is a development tool and is excluded from the deployed site.

The current build excludes the imported bundles, language packs, fonts and images used in earlier revisions. Earlier revisions have separate provenance. This edition's rights notice does not apply retroactively.

See [LICENSE.txt](./LICENSE.txt) for the rights reserved in protectable original contributions. Standard algorithms and mathematical methods remain available to everyone.
