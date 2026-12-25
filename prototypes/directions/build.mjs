// Packs the switcher, five prototypes, pictures and fonts into one file that opens anywhere: node build.mjs [out.html]
import { readFileSync as read, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? join(here, "directions.html");
const text = (f) => read(join(here, f), "utf8");
const assets = {};
for (const [dir, type] of [
  ["img", "image/webp"],
  ["fonts", "font/woff2"],
])
  for (const f of readdirSync(join(here, dir)))
    assets[`${dir}/${f}`] = `data:${type};base64,${read(join(here, dir, f), "base64")}`;

const pages = {};
for (const f of readdirSync(here).filter((f) => /^\d.*\.html$/.test(f)))
  pages[f.replace(".html", "")] = text(f).replace(
    '<script src="content.js"></script>',
    () => `<script>${text("content.js")}</script>`,
  );

// Shared once, then swapped into whichever page is opened.
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const bundle = `<script>window.BUNDLE = { assets: ${json(assets)}, pages: ${json(pages)}, page(id) {
  return this.pages[id].replace(/(?:img|fonts)\\/[\\w.-]+?\\.(?:webp|woff2)/g, (m) => this.assets[m] || m)
    .replace(/img\\/\\$\\{f\\}\\.webp/g, "\${window.PIC[f]}").replace("<head>", () => "<head><script>window.PIC = " + JSON.stringify(Object.fromEntries(Object.entries(this.assets).filter(([k]) => k.startsWith("img/")).map(([k, v]) => [k.slice(4, -5), v]))) + "<\\/script>");
} };</script>`;
const html = text("index.html")
  .replace("url(fonts/hanken.woff2)", () => `url(${assets["fonts/hanken.woff2"]})`)
  .replace("<script>", () => `${bundle}\n<script>`);
writeFileSync(out, html);
console.log(out, (html.length / 1e6).toFixed(2) + " MB");
