# Algo Lab

[Live site](https://dsalgolab.vercel.app/) · [Original site](https://byte-sized-algorithms.vercel.app/) · Design by [@DilumSanjaya](https://x.com/DilumSanjaya)

Open this folder in Antigravity. It includes the public browser build of [Algo Lab](https://byte-sized-algorithms.vercel.app/) and a separate editable version with 86 lesson modules. See [NOTICE.md](NOTICE.md) for attribution, scope and licensing.

## Run

1. Open the extracted folder that contains this README and `package.json` in Antigravity.
2. In the terminal, run `npm run dev` with Node.js 18 or newer. No install step is needed.
3. Open the address printed in the terminal, normally [http://127.0.0.1:5173/#/big-o/1](http://127.0.0.1:5173/#/big-o/1). Stop the server with Ctrl+C.

The app needs HTTP because it loads modules from the site root. If you use Python instead, run `python -m http.server 5173 --bind 127.0.0.1 --directory src`.

## Edit a lesson

Open the [lesson index](LESSONS.md). Its first column links to individual files, and the last column identifies the drawing function in the shared JavaScript. For example, edit the explanatory text in [big-o.js](src/assets/lessons/big-o.js), save, then refresh the browser. Keep lesson IDs stable because they are used in navigation, translations and progress records.

| File | What to edit |
| --- | --- |
| [src/index.html](src/index.html) | Page metadata and startup theme |
| [src/assets/style.css](src/assets/style.css) | Colors, fonts, responsive layout, controls and animation styles |
| [src/assets/app.js](src/assets/app.js) | Course order, first group of scenes, shared graphics, routing and controls |
| [src/assets/additional.js](src/assets/additional.js) | Later scenes and lesson helpers |
| `src/assets/lessons/*.js` | Each lesson’s step text, state, callouts and scene connections |
| `src/assets/i18n-*.js` | The 20 additional language packs, split into initial and later lessons |

The public app displays “coming soon” messages for Practice, Cheatsheets, Challenges and Progress. Those sections behave the same here. The local app stores its own preferences and progress in the browser. The two local ports use separate storage. External author links require internet access.

## Compare or test

- Run `npm run snapshot` to serve the unedited version on port 5174. Both servers bind to this computer only. If a port is busy, use the replacement URL printed in the terminal.
- Run `npm test` to check all original file hashes and load the 86 lesson modules. Make edits in `src/` so the reference files in `snapshot/` stay intact.
- Optional browser checks use Python 3 and Playwright. Run `python -m pip install playwright`, then `python -m playwright install chromium`, then `python browser_test.py`. To test the other version while its server is running, use `python browser_test.py http://127.0.0.1:5174/`.

## Deployment

Vercel runs `node build.mjs` as configured in `vercel.json` and serves the files in `dist/`. The build copies the editable app, font licenses and attribution. It updates the canonical and social preview URLs in the output for dsalgolab.vercel.app. The reference files in `snapshot/` stay unchanged.

The earlier DSAlgo Lab edition is available at [2e26fde](https://github.com/ProfessorAuggie/AlgoLab/tree/2e26fdec8b14d1a2a856aa50449601ad20170337). Its browser progress keys are separate from this edition.
