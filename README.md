# DSAlgo Lab

[Open DSAlgo Lab](https://dsalgolab.vercel.app/) · [Browse the course](https://dsalgolab.vercel.app/#/lessons) · [Lesson source index](LESSONS.md)

Explore data structures and algorithms through **92 lessons in 14 chapters**. Start with the interactive sorting and shortest-path demos on the homepage, or jump straight to [Big-O notation](https://dsalgolab.vercel.app/#/big-o/1).

## Study tools

- Follow **571 steps** with animated diagrams, pseudocode and changing values. Use the arrow keys to step through a lesson, or choose a speed and press Play.
- Open **Worked example** on 86 lessons to try a second walkthrough. Big-O, Memory & Pointers and Arrays also include examples on counting positive values, space complexity and swapping two cells.
- Use [Practice](https://dsalgolab.vercel.app/#/practice) to identify algorithms from clues and [Challenges](https://dsalgolab.vercel.app/#/challenges) to predict results. Search and print [Cheatsheets](https://dsalgolab.vercel.app/#/cheatsheets) to review pseudocode and complexity.
- Open [Progress](https://dsalgolab.vercel.app/#/progress) to resume a lesson, filter by status, review quiz scores and compare activity by topic or over the last seven days.

The interface supports 21 languages, light and dark themes, and a mobile course menu. The 86 shared lessons include translations. The six additional walkthroughs use English explanations and cover binary exponentiation, Fenwick trees, A* search, rod cutting, Euclid’s GCD algorithm and the Sieve of Eratosthenes.

### Saved progress

The app saves progress in this browser’s local storage. On the same site, it imports earlier `algolab:` records once and merges them into `dsalgolab:`. A lesson counts as complete when you reach its last step. Older completions without dates count toward totals but cannot appear on a specific day in the weekly chart.

**Reset progress** asks for confirmation before clearing lesson history, saved steps and quiz scores on this device. Theme, language and layout preferences stay in place.

## Run locally

Open the folder containing `package.json` in Antigravity. With Node.js 18 or newer, run `npm run dev` and open the address printed in the terminal, usually [http://127.0.0.1:5173/](http://127.0.0.1:5173/). No package installation is required. Press Ctrl+C to stop the server.

## Edit the course

Use the [lesson index](LESSONS.md) to find the source and scene for each walkthrough. Keep lesson IDs stable so saved links, translations and progress continue to work.

| File | Purpose |
| --- | --- |
| [course.js](src/lab/course.js) and [frames.js](src/lab/frames.js) | Chapter order and step counts for the 86 shared lessons |
| [main.js](src/lab/main.js) and [player.js](src/lab/player.js) | Homepage, navigation, lesson controls and scene integration |
| [study.js](src/lab/study.js) and [records.js](src/lab/records.js) | Study tools, progress dashboard and browser storage |
| [workspace.css](src/lab/workspace.css) and [style.css](src/assets/style.css) | Site layout and lesson styling |

## Test and build

- `npm test` checks lesson data, diagrams, study tools, saved progress and the archived file hashes.
- `npm run test:browser` builds the app and runs the desktop and mobile checks, including a 320 × 640 sweep of all lesson steps. For the browser tests, install Python 3 and run `python -m pip install playwright` and `python -m playwright install chromium`.
- `npm run build` creates the static site in `dist/`. [Vercel](vercel.json) serves this directory, including [source notices and font licenses](NOTICE.md). The archived browser files in `snapshot/` stay outside the deployment.
