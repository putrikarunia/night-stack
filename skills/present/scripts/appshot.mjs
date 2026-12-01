// Screenshot a screen of a running app and record where each run of its text sits, for AppShot.
//
//   node appshot.mjs <url> <id> [--out ./appshots] [--width 1600] [--height 1000] [--selector main] [--wait "Some text"]
//
// Writes <out>/<id>.png and <out>/<id>.ts. Copy the PNG into the Lunagraph project with
// project_copy_asset (to public/appshots/<id>.png), copy the .ts next to AppShot's appshots/index.ts,
// and add it there. A file that's already in the project can't be overwritten: retake with a new id.
//
// Needs Playwright: npm i -D playwright && npx playwright install chromium
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [url, id, ...rest] = process.argv.slice(2);
if (!url || !id) {
  console.error("Usage: node appshot.mjs <url> <id> [--out dir] [--width 1600] [--height 1000] [--selector css] [--wait text]");
  process.exit(1);
}
const opt = (name, fallback) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : fallback;
};
const out = opt("out", "./appshots");
const width = Number(opt("width", 1600));
const height = Number(opt("height", 1000));
const selector = opt("selector", null);
const wait = opt("wait", null);
const publicPath = opt("public", `/appshots/${id}.png`);

// Playwright's own Chromium if it's installed, else the Google Chrome already on this computer.
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle" });
// Hide dev-server badges (Next.js) so they don't land in the picture.
await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
if (wait) await page.getByText(wait).first().waitFor({ timeout: 20000 });
await page.waitForTimeout(1500);

fs.mkdirSync(out, { recursive: true });
const png = path.join(out, `${id}.png`);
let box = { x: 0, y: 0, width, height };
if (selector) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  box = await el.boundingBox();
  await el.screenshot({ path: png });
} else {
  await page.screenshot({ path: png });
}

// Every visible run of text inside the shot, relative to its top-left corner.
const t = await page.evaluate((box) => {
  const runs = [];
  const range = document.createRange();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const text = (n.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    const el = n.parentElement;
    if (!el || el.closest("nextjs-portal,script,style,title")) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    let o = el;
    let hidden = false;
    while (o) {
      if (getComputedStyle(o).opacity === "0") { hidden = true; break; }
      o = o.parentElement;
    }
    if (hidden) continue;
    range.selectNodeContents(n);
    const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0);
    if (!rects.length) continue;
    const l = Math.min(...rects.map((r) => r.left));
    const top = Math.min(...rects.map((r) => r.top));
    const r2 = Math.max(...rects.map((r) => r.right));
    const b = Math.max(...rects.map((r) => r.bottom));
    const x = Math.round(l - box.x);
    const y = Math.round(top - box.y);
    const w = Math.ceil(r2 - l) + 1;
    const h = Math.ceil(b - top);
    if (x + w < 0 || y + h < 0 || x > box.width || y > box.height) continue;
    const lines = rects.length;
    runs.push([x, y, w, h, parseFloat(cs.fontSize), Number(cs.fontWeight), lines > 1 ? Math.round(h / lines) : h, lines > 1 ? 1 : 0, text]);
  }
  return runs;
}, box);

const data = { w: Math.round(box.width), h: Math.round(box.height), src: publicPath, t };
fs.writeFileSync(path.join(out, `${id}.ts`), `const shot = ${JSON.stringify(data)};\nexport default shot;\n`);
console.log(`${id}: ${data.w}×${data.h}, ${t.length} text runs → ${png}`);
await browser.close();
