import { chromium } from "playwright";
import { appendFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const logPath = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), "debug-f26c6e.log");
function logLine(payload) {
  appendFileSync(logPath, JSON.stringify({ sessionId: "f26c6e", runId: "pre-fix-live", timestamp: Date.now(), ...payload }) + "\n");
}

const browser = await chromium.launch();
const page = await browser.newPage();

for (const url of ["https://divineflowers.vercel.app/index.html?v=3", "https://divineflowers.vercel.app/index.html"]) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(500);
  const snap = await page.evaluate(() => ({
    url: location.href,
    socialLinks: document.querySelectorAll(".footer-brand .footer-social a").length,
    socialInnerLen: document.querySelector(".footer-brand .footer-social")?.innerHTML.length ?? 0,
    fabChildCount: document.querySelector(".floating-actions")?.childElementCount ?? 0,
    iconsScript: document.querySelector('script[src*="icons.js"]')?.getAttribute("src") ?? null,
    hasStaticFill: document.body.innerHTML.includes('fill="#c9a86a"'),
    backToTopDisplay: document.querySelector("[data-back-to-top]") ? getComputedStyle(document.querySelector("[data-back-to-top]")).display : null,
    scrollY: window.scrollY,
  }));
  logLine({ hypothesisId: "H5", location: "live-probe.mjs", message: "live snapshot", data: snap });
  console.log(JSON.stringify(snap));
}

await browser.close();
