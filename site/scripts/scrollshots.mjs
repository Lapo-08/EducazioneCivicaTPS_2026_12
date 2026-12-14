// Viewport screenshots while scrolling (for scroll-driven sections). Usage: node scripts/scrollshots.mjs <url> <outDir> <w> <h> [step]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const [url, out, w = "1440", h = "900", stepArg] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
const step = +(stepArg ?? h);
let i = 0;
for (let y = 0; y < total; y += step) {
  // scroll gradually so scrubbed timelines update
  await page.evaluate(async (t) => { const s = window.scrollY; for (let k = 1; k <= 6; k++) { window.scrollTo(0, s + ((t - s) * k) / 6); await new Promise((r) => setTimeout(r, 40)); } }, y);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/${String(i++).padStart(2, "0")}.png` });
}
console.log(`${i} shots, page height ${total}`);
await browser.close();
