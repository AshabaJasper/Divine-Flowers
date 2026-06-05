import { chromium } from "playwright";
import { appendFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { readFileSync } from "fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const logPath = path.join(root, "debug-f26c6e.log");
function logLine(payload) {
  appendFileSync(logPath, JSON.stringify({ sessionId: "f26c6e", runId: "pre-fix-top", timestamp: Date.now(), ...payload }) + "\n");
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

await new Promise((resolve) => server.listen(8767, resolve));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto("http://127.0.0.1:8767/index.html", { waitUntil: "networkidle" });

for (const ms of [0, 500, 1500, 3000]) {
  if (ms) await page.waitForTimeout(ms === 500 ? 500 : ms === 1500 ? 1000 : 1500);
  const snap = await page.evaluate((phase) => {
    const social = document.querySelector(".footer-brand .footer-social");
    const link = social?.querySelector(".social-link");
    const fab = document.querySelector(".floating-actions");
    const top = document.querySelector("[data-back-to-top]");
    const linkRect = link?.getBoundingClientRect();
    return {
      phase,
      scrollY: window.scrollY,
      socialLinks: social?.querySelectorAll("a").length ?? 0,
      socialInViewport: linkRect ? linkRect.top >= 0 && linkRect.bottom <= window.innerHeight : false,
      socialW: linkRect?.width ?? 0,
      socialOpacity: link ? getComputedStyle(link).opacity : null,
      fabChildren: fab?.childElementCount ?? 0,
      whatsappW: document.querySelector(".fab-whatsapp")?.getBoundingClientRect().width ?? 0,
      topDisplay: top ? getComputedStyle(top).display : null,
      topVisible: top?.classList.contains("is-visible") ?? false,
    };
  }, "t+" + ms);
  logLine({ hypothesisId: "H3", location: "top-probe.mjs", message: "viewport top snapshot", data: snap });
  console.log(JSON.stringify(snap));
}

await browser.close();
server.close();
