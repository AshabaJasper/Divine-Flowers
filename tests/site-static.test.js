const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

function exists(file) {
  assert.ok(fs.existsSync(path.join(root, file)), `${file} should exist`);
}

function includes(file, text) {
  const source = read(file);
  assert.ok(source.includes(text), `${file} should include ${text}`);
}

function excludes(file, text) {
  const source = read(file);
  assert.ok(!source.includes(text), `${file} should not include ${text}`);
}

const pages = ["index.html", "services.html", "browse.html", "contact.html", "about.html", "journal.html"];

exists("index.html");
exists("services.html");
exists("browse.html");
exists("contact.html");
exists("about.html");
exists("journal.html");
exists("css/style.css");
exists("js/app.js");
exists("docs/PROJECT_BRAIN.md");
exists("docs/AI_INSTRUCTIONS.md");

includes("index.html", "Where Gardens Become Divine");
includes("index.html", "Request a Quote");
includes("index.html", "browse.html");
includes("index.html", "data-hero-carousel");
includes("index.html", "images.unsplash.com");
includes("browse.html", "data-filter");
includes("browse.html", "project-grid");
includes("browse.html", "images.unsplash.com");
includes("contact.html", "quote-form");
includes("contact.html", "connect-row--light");
includes("about.html", "footer-inner");
includes("index.html", "class=\"floating-actions\"");
includes("index.html", "data-back-to-top");
includes("index.html", "js/app.js?v=6");
includes("contact.html", "+256 700 123 456");
includes("css/style.css", "--color-gold");
includes("css/style.css", "@media (prefers-reduced-motion: reduce)");
includes("css/style.css", "site-footer");
includes("css/style.css", "hero-carousel");
includes("css/style.css", "footer-connect");
includes("css/style.css", "connect-link");
includes("css/style.css", "floating-actions");
includes("journal.html", "data-journal-filter");
includes("journal.html", "data-journal-dialog");
includes("js/app.js", "initJournal");
includes("js/app.js", "initPortfolioFilters");
includes("js/app.js", "initBeforeAfter");
includes("js/app.js", "initQuoteForm");
includes("js/app.js", "initFloatingUi");
excludes("index.html", "icons.js");
excludes("index.html", "data-floating-actions");
excludes("index.html", "footer-social");
excludes("index.html", "social-link");

pages.forEach((page) => {
  includes(page, "footer-connect");
  includes(page, 'fill="#c9a86a"');
  includes(page, "class=\"floating-actions\"");
  includes(page, "js/app.js?v=6");
  excludes(page, "icons.js");
});

console.log("Static site checks passed.");
