# DSAlgo Lab

[Open DSAlgo Lab](https://dsalgolab.vercel.app/) · [Browse the course](https://dsalgolab.vercel.app/#/lessons) · [Lesson source index](LESSONS.md)

Explore data structures and algorithms through **92 lessons in 14 chapters**. Start with the interactive sorting and shortest-path demos on the homepage, or jump straight to [Big-O notation](https://dsalgolab.vercel.app/#/big-o/1).

## Study tools

- Follow **571 steps** with animated diagrams, pseudocode and changing values. Use the arrow keys to step through a lesson, or choose a speed and press Play.
- Open **Worked example** on 86 lessons to try a second walkthrough. Big-O, Memory & Pointers and Arrays also include examples on counting positive values, space complexity and swapping two cells.
- Use [Practice](https://dsalgolab.vercel.app/#/practice) to identify algorithms from clues and [Challenges](https://dsalgolab.vercel.app/#/challenges) to predict results. Search and print [Cheatsheets](https://dsalgolab.vercel.app/#/cheatsheets) to review pseudocode and complexity.
- Open [Progress](https://dsalgolab.vercel.app/#/progress) to resume a lesson, filter by status, review quiz scores and compare activity by topic or over the last seven days.

The interface supports 21 languages, light and dark themes, and a mobile course menu. Translations are available for 86 lessons. Six walkthroughs use English explanations and cover binary exponentiation, Fenwick trees, A* search, rod cutting, Euclid’s GCD algorithm and the Sieve of Eratosthenes.

### Accounts and saved progress

Guests can study **Algorithm essentials** and **Arrays & ranges**, including their 13 lessons, practice questions, challenges and cheatsheets. Other chapters display a lock. Sign in to open all 14 chapters. Direct links preserve the requested lesson and step during sign-in. Guest progress stays in this browser. DSAlgo Lab uses the same Supabase account as **CodeNerve independent study**. When email is enabled, choose **Sign in**, request a code and enter it on the same site. You sign in separately on each site and each one keeps its own progress. If the service is unavailable, choose **Continue as guest**.

To bring existing guest activity into an account, use **Account → Import guest progress**. Account bookmarks take priority, completed lessons are combined, and the best quiz scores are retained. Signing out returns to the separate guest history.

A lesson counts as complete when you reach its last step. **Reset progress** asks for confirmation. For guests it clears history on this device. For signed-in learners it clears only DSAlgo Lab progress across devices. Theme, language and layout preferences stay local.

Only the production site connects to CodeNerve by default. Local builds and previews start in guest mode. See [Shared Supabase setup](supabase/README.md) for email activation, private progress and testing.

## Run locally

Open the folder containing `package.json` in Antigravity. With Node.js 22 or newer, run `npm ci` and then `npm run dev`. Open the address printed in the terminal, usually [http://127.0.0.1:5173/](http://127.0.0.1:5173/). Press Ctrl+C to stop the server.

## Edit the course

Use the [lesson index](LESSONS.md) to find the source and scene for each walkthrough. Keep lesson IDs stable so saved links, translations and progress continue to work.

| File | Purpose |
| --- | --- |
| [course.js](src/lab/course.js) and [frames.js](src/lab/frames.js) | Course order and walkthrough lengths |
| [main.js](src/lab/main.js) and [player.js](src/lab/player.js) | Homepage, navigation, lesson controls and scene integration |
| [study.js](src/lab/study.js) and [records.js](src/lab/records.js) | Study tools, progress dashboard and browser storage |
| [account.js](src/lab/account.js) and [sync.js](src/lab/sync.js) | Authentication, account controls and progress synchronization |
| [workspace.css](src/lab/workspace.css) and [style.css](src/assets/style.css) | Site layout and lesson styling |

## Test and build

- `npm test` checks all 92 lessons, their diagrams and step counts, study tools, data isolation in local PostgreSQL, and saving across devices.
- `npm run test:browser` builds the app and runs the desktop and mobile checks, including a 320 × 640 sweep of all lesson steps and simulated Supabase email codes, sign-in retries, sync and guest fallback. For the browser tests, install Python 3 and run `python -m pip install playwright` and `python -m playwright install chromium`.
- `npm run build` produces the guest site in `dist/` and the restricted material in `private-course/`. [Vercel](vercel.json) packages the latter with the [chapters function](api/chapters.js). Never serve the repository root or the private build directory as a static site.
