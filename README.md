# DSAlgo Lab

By **Vaibhav Kushwaha**

[Open the app](https://dsalgolab.vercel.app/) · [Start with Big-O](https://dsalgolab.vercel.app/#/big-o/1) · [View your progress](https://dsalgolab.vercel.app/#/progress)

DSAlgo Lab teaches data structures and algorithms through **86 interactive lessons** in **14 chapters**. Move through 529 illustrated steps at your own pace, then test yourself with short quizzes. The app supports 21 languages, light and dark themes, and mobile layouts.

[![Open the Stacks lesson to see how push and pop change the top of a stack](./og.png)](https://dsalgolab.vercel.app/#/stacks/1)

## Start learning

Play the bubble sort demo on the [homepage](https://dsalgolab.vercel.app/). Pause it and step through a swap to see which two values change places. Exploring the demo leaves your lesson history untouched.

- **Start learning** opens Big-O Notation. On your next visit, **Continue learning** takes you back to your last saved step.
- **Browse chapters** opens the course catalog. Switch between grid and list views, then select a chapter to see its lessons.
- Use **←** and **→** or the on-screen controls to move between steps. Copy the address to share a specific step, such as [Binary Search, step 3](https://dsalgolab.vercel.app/#/binary-search/3).
- Press **Ctrl+K** or **⌘K** to search. On mobile, open the menu for chapters and study tools. Select the DSAlgo Lab logo to return home.

<details>
<summary>All 14 chapters and their first lessons</summary>

| Chapter | Lessons | Start here |
| --- | ---: | --- |
| 01. Foundations | 4 | [Big-O Notation](https://dsalgolab.vercel.app/#/big-o/1) |
| 02. Arrays & Strings | 10 | [Arrays](https://dsalgolab.vercel.app/#/arrays/1) |
| 03. Linked Lists | 6 | [Singly Linked Lists](https://dsalgolab.vercel.app/#/linked-lists/1) |
| 04. Stacks & Queues | 7 | [Stacks](https://dsalgolab.vercel.app/#/stacks/1) |
| 05. Hashing | 5 | [Hash Tables](https://dsalgolab.vercel.app/#/hash-tables/1) |
| 06. Trees | 8 | [Binary Trees](https://dsalgolab.vercel.app/#/binary-trees/1) |
| 07. Heaps | 6 | [Binary Heaps](https://dsalgolab.vercel.app/#/binary-heaps/1) |
| 08. Graphs | 13 | [Graph Representation](https://dsalgolab.vercel.app/#/graph-representation/1) |
| 09. Sorting & Searching | 8 | [Binary Search](https://dsalgolab.vercel.app/#/binary-search/1) |
| 10. Greedy Algorithms | 3 | [Interval Scheduling](https://dsalgolab.vercel.app/#/interval-scheduling/1) |
| 11. Backtracking | 4 | [Subsets](https://dsalgolab.vercel.app/#/subsets/1) |
| 12. Dynamic Programming | 8 | [Memoization](https://dsalgolab.vercel.app/#/memoization/1) |
| 13. Bit Manipulation | 3 | [Bits & Masks](https://dsalgolab.vercel.app/#/bits-and-masks/1) |
| 14. Hard Problems | 1 | [P vs NP](https://dsalgolab.vercel.app/#/p-vs-np/1) |

</details>

## Practice and review

| Tool | What to try |
| --- | --- |
| [Practice](https://dsalgolab.vercel.app/#/practice) | Identify a lesson from its opening diagram and example. |
| [Challenges](https://dsalgolab.vercel.app/#/challenges) | Predict the next step, then watch the diagram reveal the answer. |
| [Cheatsheets](https://dsalgolab.vercel.app/#/cheatsheets) | Search lesson summaries, expand available pseudocode, and print the filtered selection. |

Both quiz modes let you choose a chapter or mix the whole course. A round has up to five questions. Retry the same questions or start a new round.

## Track your progress

Open [Progress](https://dsalgolab.vercel.app/#/progress) to find unfinished lessons and see what you have completed. Opening a lesson marks it **In progress**. Advancing to the final step marks it **Completed**.

| Dashboard view | How to read it |
| --- | --- |
| **Course progress** | The ring shows the percentage and number of lessons completed. Select **Completed**, **In progress**, or **Not started** to filter the lesson list. |
| **By chapter** | Each numbered column represents a chapter. Each block represents one lesson. Select a column to filter by chapter. |
| **Last 7 days** | Each bar counts lessons first completed on that local calendar day. Repeating a lesson leaves the count unchanged. Older completions without a recorded date still count toward course and chapter totals. |
| **Practice** and **Challenges** | Each card shows your best score and total rounds played for that mode. Select it to start another round. |

To resume an unfinished graph lesson, select **08** under **By chapter**, then **In progress** beside the ring. Select a lesson to return to its saved step. Select a filter again to clear it.

### Reset progress

Choose **Progress → Reset progress**. Select **Cancel** to keep your records or **Reset progress** to confirm. The reset applies to the whole course, even when a filter is active.

- **Cleared** — completed lessons, saved steps, recent lessons, daily totals, quiz scores, and round counts.
- **Kept** — language, theme, and the homepage grid or list preference.

**A confirmed reset cannot be undone.** DSAlgo Lab saves progress in this browser for this site. Tabs share updates, while other browsers, devices, and local development addresses have separate records. If browser storage is blocked, refreshing the page can discard progress.

## Run locally in Antigravity

1. Clone this repository or download and extract its ZIP file.
2. In Antigravity, choose **File → Open Folder** and select the folder containing `index.html` and `package.json`.
3. With Node.js 18 or newer installed, open **Terminal → New Terminal** and run `npm run dev`. The app has no npm dependencies.
4. Open the address printed in the terminal. The default is [http://127.0.0.1:5173/](http://127.0.0.1:5173/). If the port is busy, the server picks another one.

Refresh the browser after saving changes. Press **Ctrl+C** in the terminal to stop the server.

You can also serve the project with Python 3 using `python3 -m http.server 5173 --bind 127.0.0.1` or `py -m http.server 5173 --bind 127.0.0.1` on Windows.

## Test and deploy

The browser tests use Python 3 and Playwright. Skip the Chromium download if Chromium or Chrome is already on your system path.

```sh
python -m pip install playwright
python -m playwright install chromium
npm test
```

`npm test` builds the site and runs the tests in fresh browser profiles under a subdirectory. The suite covers every lesson and step, all 21 languages, translation failures, mobile navigation, search, quizzes, printing, progress charts, and resets across tabs. Run `python tests/progress.py` to check the dashboard alone.

Run `npm run build` to generate `dist/` for any static host. [Vercel](./vercel.json) runs `node build.mjs` and publishes `dist/`. Relative asset paths also support hosting under a subdirectory.

For absolute sharing and canonical links, set `SITE_URL` to the public URL including any path prefix. The [build script](./build.mjs) falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`. Redeploy after a domain change.

## Where to edit

| Area | Files |
| --- | --- |
| Homepage, sorting demo, and illustrations | [home.js](./assets/home.js), [home-sort.js](./assets/home-sort.js), [home-art.js](./assets/home-art.js), [home.css](./assets/home.css) |
| Navigation, lessons, and diagrams | `assets/index-*.js`, `assets/later-*.js`, `assets/index-*.css` |
| Progress charts, history, and reset | [progress.js](./assets/progress.js), [progress-store.js](./assets/progress-store.js), [progress.css](./assets/progress.css) |
| Lesson filters and printable cheatsheets | [study.js](./assets/study.js), [study.css](./assets/study.css) |
| Quizzes and scoring | [exercises.js](./assets/exercises.js), [exercises.css](./assets/exercises.css) |
| Translations | `assets/i18n-*.js`, [home-strings.js](./assets/home-strings.js), [study-strings.js](./assets/study-strings.js) |
| Browser tests | [tests/](./tests/) |
