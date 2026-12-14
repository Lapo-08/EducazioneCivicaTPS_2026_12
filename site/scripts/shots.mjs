// Visual check: screenshots of every route at 3 widths + console errors + horizontal overflow.
// Usage: node scripts/shots.mjs <baseUrl> <outDir> [route ...]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const [base = "http://127.0.0.1:4173", out = "shots", ...only] = process.argv.slice(2);
const ROUTES = only.length ? only : ["/", "/storia/", "/storia/origini/", "/storia/nascita-ai/", "/storia/sistemi-esperti/", "/storia/machine-learning/",
  "/storia/deep-learning/", "/storia/transformer-llm/", "/storia/ai-generativa/", "/storia/ai-moderna/", "/storia/futuro/",
  "/laboratorio/", "/laboratorio/rete-neurale/", "/laboratorio/classificatore/", "/laboratorio/attention/", "/laboratorio/generazione-testo/",
  "/come-funziona-llm/", "/confronto-modelli/", "/applicazioni/", "/risorse/", "/glossario/"];
const SIZES = [[1440, 900], [768, 1024], [390, 844]];
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const problems = [];
for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && !m.text().startsWith("Failed to load resource") && problems.push(`${w} ${page.url()} console: ${m.text()}`));
  page.on("pageerror", (e) => problems.push(`${w} ${page.url()} pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`${w} requestfailed: ${r.url()}`));
  page.on("response", (r) => r.status() >= 400 && problems.push(`${w} ${r.status()}: ${r.url()}`));
  for (const r of ROUTES) {
    const res = await page.goto(base + r, { waitUntil: "networkidle" });
    if (!res || res.status() >= 400) problems.push(`${w} ${r} status ${res?.status()}`);
    // Scroll through so scroll-triggered content and lazy images settle, then back to top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400));
    });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) problems.push(`${w} ${r} horizontal overflow ${overflow}px`);
    const name = (r === "/" ? "home" : r.replace(/^\/|\/$/g, "").replace(/\//g, "_")) + `-${w}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
console.log(problems.length ? problems.join("\n") : "nessun problema");
