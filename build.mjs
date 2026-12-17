import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

// Copy only the files needed by the browser. All imports remain relative,
// so the same output works at the domain root and in a project subfolder.
await mkdir("dist", { recursive: true });
for (const file of ["assets", "apple-touch-icon.png", "og.png"]) {
  await cp(file, "dist/" + file, { recursive: true });
}

let html = await readFile("index.html", "utf8");
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (domain && "https://" + domain);
if (site) {
  const base = new URL(site);
  if (!["http:", "https:"].includes(base.protocol))
    throw Error("Invalid SITE_URL");
  base.search = base.hash = "";
  if (!base.pathname.endsWith("/")) base.pathname += "/";
  const image = new URL("og.png", base).href;
  html = html
    .replaceAll('content="./og.png"', () => `content="${image}"`)
    .replace(
      "</head>",
      () => `  <link rel="canonical" href="${base.href}" />
    <meta property="og:url" content="${base.href}" />
  </head>`,
    );
}
await writeFile("dist/index.html", html);
console.log("Static build ready in dist/");
