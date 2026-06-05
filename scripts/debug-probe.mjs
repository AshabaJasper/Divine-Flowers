import { chromium } from "playwright";
import { appendFileSync } from "fs";
import { createServer } from "http";
import { readFileSync, statSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const logPath = path.join(root, "debug-f26c6e.log");

function logLine(payload) {
  appendFileSync(logPath, JSON.stringify({ sessionId: "f26c6e", runId: "pre-fix-agent", timestamp: Date.now(), ...payload }) + "\n");
}

const server = createServer((req, res) => {
  const url = req.url.split("?")[0];
  const filePath = path.join(root, url === "/" ? "index.html" : url.replace(/^\//, ""));
  try {
    const body = readFileSync(filePath);
    const ext = path.extname(filePath);
    const types = { ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".png": "image/png" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(8765, resolve));
logLine({ hypothesisId: "setup", location: "probe.mjs", message: "local server started", data: { port: 8765 } });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://127.0.0.1:8765/index.html", { waitUntil: "networkidle" });
await page.waitForTimeout(3500);
await page.evaluate(() => window.scrollTo(0, 800));
await page.waitForTimeout(500);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);

await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(500);

const snapshot = await page.evaluate(() => {
  const social = document.querySelector(".footer-brand .footer-social");
  const socialLink = social?.querySelector(".social-link");
  const fabHost = document.querySelector(".floating-actions");
  const backToTop = document.querySelector("[data-back-to-top]");
  return {
    socialLinks: social?.querySelectorAll("a").length ?? 0,
    socialInnerLen: social?.innerHTML.length ?? 0,
    socialDisplay: socialLink ? getComputedStyle(socialLink).display : null,
    socialW: socialLink?.getBoundingClientRect().width ?? 0,
    fabChildCount: fabHost?.childElementCount ?? 0,
    backToTopFound: !!backToTop,
    backToTopDisplay: backToTop ? getComputedStyle(backToTop).display : null,
    backToTopVisibleClass: backToTop?.classList.contains("is-visible") ?? false,
    whatsappW: document.querySelector(".fab-whatsapp")?.getBoundingClientRect().width ?? 0,
    scrollY: window.scrollY,
  };
});

logLine({ hypothesisId: "H3", location: "probe.mjs", message: "final snapshot", data: snapshot });
await browser.close();
server.close();

console.log(JSON.stringify(snapshot, null, 2));
