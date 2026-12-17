# DSAlgo Lab

[Open DSAlgo Lab](https://dsalgolab.vercel.app/) · [Start the Big-O lesson](https://dsalgolab.vercel.app/#/big-o/1)

Explore 86 data structures and algorithms lessons in 14 chapters. Work through 529 illustrated steps with the arrow keys or the on-screen controls. Use Ctrl+K or ⌘K to search by lesson, algorithm, or concept. On mobile, open the menu for the chapter list and study tools.

## Open in Antigravity

1. Open the folder containing `index.html` and `package.json` with **File → Open Folder**.
2. Open **Terminal → New Terminal** and run `npm run dev` with Node.js 18 or newer. The app has no npm dependencies.
3. Follow the link printed in the terminal. The default is http://127.0.0.1:5173/. If that port is busy, the server chooses an available one.

Refresh after saving changes. Press Ctrl+C in the terminal to stop the server. You can also serve the folder with `python3 -m http.server 5173 --bind 127.0.0.1` or `py -m http.server 5173 --bind 127.0.0.1` on Windows.

## Study tools

| Section | What you can do |
| --- | --- |
| **Home** `/` | Play the sorting demo, browse chapters, or resume your last lesson. Click the DSAlgo Lab logo to return here. |
| **Learn** `#/big-o/1` | Follow a diagram, jump to a step, and compare pseudocode with the current state. |
| **Practice** `#/practice` | Identify a lesson from its diagram and example. Choose one chapter or mix all chapters. |
| **Cheatsheets** `#/cheatsheets` | Filter all 86 summaries, expand pseudocode where available, and print the filtered selection. |
| **Challenges** `#/challenges` | Predict the next step, see the answer play out, and retry the round. |
| **Progress** `#/progress` | View course progress, daily completions, and quiz scores. Select a chapter bar or status to filter the lesson list. Select it again to clear the filter. |

Each block in **By chapter** represents one lesson. **Last 7 days** counts each lesson once, on the local date it was first completed. Lessons finished before date tracking was added count toward the overall and chapter totals only.

**Reset progress** asks for confirmation before clearing completed lessons, recent lessons, saved steps, daily totals, and Practice and Challenges scores in this browser. Your language, theme, and chapter layout stay the same.

Scores, theme, language, and lesson positions are stored in this browser for this site. If the browser blocks storage, the app can still run, but progress may be lost on refresh. There is no account or cross-device sync.

## Build and test

Run `npm run build` and serve the generated `dist/` directory from any static host. Paths are relative, so the same files work under a subdirectory. Optionally set `SITE_URL` to the full public address, including any path prefix, for absolute social image and canonical links. The Vercel configuration runs `node build.mjs` and publishes `dist/`. It reads `VERCEL_PROJECT_PRODUCTION_URL` at build time. After a domain change, redeploy to refresh the sharing links.

For browser tests, install Python 3 and Playwright in a development environment. With Chromium or Chrome already available on the system path, the browser download can be skipped.

```sh
python -m pip install playwright
python -m playwright install chromium
npm test
```

The suite builds the app and serves it under a path prefix. It exercises every lesson and step in Chromium, checks all 21 languages on an early and a late lesson, simulates failed and delayed translations, and covers mobile navigation, search, saved positions, quiz scoring, progress charts, cross-tab resets, and print controls. The tests use a fresh browser profile and reduced motion.

## Where to edit

- `assets/home*.js` and `assets/home.css` contain the homepage, sorting demo, chapter illustrations, and translated labels.
- `assets/index-*.js` contains the main interface, navigation and early lessons. Search for a lesson title to find its data.
- `assets/later-*.js` supplies the remaining chapters on demand.
- `assets/index-*.css` contains the base styles, diagrams and local font declarations.
- `assets/study.js` and `assets/study.css` contain the lesson filters and printable cheatsheets.
- `assets/progress.js` and `assets/progress.css` render the Progress dashboard. `assets/progress-store.js` manages lesson history, daily completion dates, scores, and reset.
- `assets/exercises.js` and `assets/exercises.css` contain the quizzes and score storage.
- `assets/i18n-*.js` and `assets/study-strings.js` supply translations.
