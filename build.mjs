import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

// Copy only the files needed by the browser. All imports remain relative,
// so the same output works at the domain root and in a project subfolder.
await mkdir("dist", { recursive: true });
for (const file of ["assets", "apple-touch-icon.png", "og.png"]) {
  await cp(file, "dist/" + file, { recursive: true });
}

let html = await readFile("index.html", "utf8");
// Optional sharing metadata must not stop a static deployment.
function siteBase() {
  for (const value of [
    process.env.SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ]) {
    const site = value?.trim();
    if (!site || site.startsWith("/")) continue;
    try {
      const base = new URL(site.includes("://") ? site : "https://" + site);
      if (["http:", "https:"].includes(base.protocol) && !base.username && !base.password)
        return base;
    } catch {
      // Fall back to the deployment's own domain or relative image URLs.
    }
  }
}

const base = siteBase();
if (base) {
  base.search = base.hash = "";
  if (!base.pathname.endsWith("/")) base.pathname += "/";
  const image = new URL("og.png?v=dsalgo-lab", base).href;
  html = html
    .replaceAll('content="./og.png?v=dsalgo-lab"', () => `content="${image}"`)
    .replace(
      "</head>",
      () => `  <link rel="canonical" href="${base.href}" />
    <meta property="og:url" content="${base.href}" />
  </head>`,
    );
}
await writeFile("dist/index.html", html);
console.log("Static build ready in dist/");
