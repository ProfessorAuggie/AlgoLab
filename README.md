# Algo Lab

## Open in Antigravity

1. Extract the ZIP. Choose **File → Open Folder** in Antigravity and select the folder containing this README, `package.json` and `index.html`.
2. Open **Terminal → New Terminal** and run `npm run dev`. This requires Node.js with npm. No package installation is needed.
3. Open the link printed in the terminal. The default is http://127.0.0.1:5173/#/big-o/1. If the port is busy, the server picks an available one.

Save your edits, then refresh the browser. Press Ctrl+C in the terminal to stop the server.

If you have Python instead of Node.js, run `python3 -m http.server 5173 --bind 127.0.0.1` or, on Windows, `py -m http.server 5173 --bind 127.0.0.1` and open the default link above.

## Where to edit

- `index.html` sets the startup theme and sharing metadata.
- `assets/index-*.css` contains styles and font declarations.
- `assets/index-*.js` contains the interface and initial lessons.
- `assets/later-*.js` contains additional lessons.
- `assets/i18n-*.js` contains translations.

Use global search with text from a lesson to find it. Keep asset filenames intact because modules import each other by name. Serve this folder as the site root because asset paths begin with a slash.

## Attribution

This project packages the formatted public browser build of [Algo Lab](https://byte-sized-algorithms.vercel.app/) by @DilumSanjaya. The original development source tree is unavailable here, and JavaScript identifiers remain shortened. The local server and npm scripts were added for this folder. The canonical and social links still point to the reference site. Check permissions before redistribution.
