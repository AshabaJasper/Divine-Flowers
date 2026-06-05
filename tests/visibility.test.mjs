import { chromium } from "playwright";
import { createServer } from "http";
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const server = createServer((req, res) => {
  const url = req.url.split("?")[0];
  const filePath = path.join(root, url === "/" ? "index.html" : url.replace(/^\//, ""));
  try {
    const body = readFileSync(filePath);
    const ext = path.extname(filePath);
    const types = {
      ".html": "text/html",
      ".js": "application/javascript",
      ".css": "text/css",
      ".png": "image/png",
    };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(0, resolve));
const { port } = server.address();

const browser = await chromium.launch();
const page = await browser.newPage();

await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

const atTop = await page.evaluate(() => {
  const link = document.querySelector(".footer-brand .footer-connect .connect-link");
  const backToTop = document.querySelector("[data-back-to-top]");
  const whatsapp = document.querySelector(".fab-whatsapp");
  return {
    connectW: link?.getBoundingClientRect().width ?? 0,
    connectCount: document.querySelectorAll(".footer-brand .footer-connect a").length,
    backToTopW: backToTop?.getBoundingClientRect().width ?? 0,
    backToTopOpacity: backToTop ? getComputedStyle(backToTop).opacity : null,
    whatsappW: whatsapp?.getBoundingClientRect().width ?? 0,
    scrollY: window.scrollY,
  };
});

if (atTop.connectCount !== 3) {
  throw new Error(`Expected 3 footer connect links, got ${atTop.connectCount}`);
}
if (atTop.connectW <= 0) {
  throw new Error(`Footer connect link not visible at top (width=${atTop.connectW})`);
}
if (atTop.backToTopW <= 0) {
  throw new Error(`Back-to-top not visible at top (width=${atTop.backToTopW})`);
}
if (Number(atTop.backToTopOpacity) <= 0) {
  throw new Error(`Back-to-top opacity should be > 0 at top, got ${atTop.backToTopOpacity}`);
}
if (atTop.whatsappW <= 0) {
  throw new Error(`WhatsApp FAB not visible (width=${atTop.whatsappW})`);
}

await page.evaluate(() => window.scrollTo(0, 800));
await page.waitForTimeout(300);

const scrolled = await page.evaluate(() => {
  const link = document.querySelector(".footer-brand .footer-connect .connect-link");
  const backToTop = document.querySelector("[data-back-to-top]");
  return {
    connectW: link?.getBoundingClientRect().width ?? 0,
    backToTopW: backToTop?.getBoundingClientRect().width ?? 0,
    backToTopVisible: backToTop?.classList.contains("is-visible") ?? false,
    backToTopOpacity: backToTop ? getComputedStyle(backToTop).opacity : null,
  };
});

if (scrolled.connectW <= 0) {
  throw new Error(`Footer connect link not visible after scroll (width=${scrolled.connectW})`);
}
if (scrolled.backToTopW <= 0) {
  throw new Error(`Back-to-top not visible after scroll (width=${scrolled.backToTopW})`);
}
if (!scrolled.backToTopVisible) {
  throw new Error("Back-to-top should have is-visible class after scroll");
}

await browser.close();
server.close();

console.log("Visibility checks passed.", { atTop, scrolled });
