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
includes("index.html", "images.unsplash.com");
includes("browse.html", "data-filter");
includes("browse.html", "project-grid");
includes("browse.html", "images.unsplash.com");
includes("contact.html", "quote-form");
includes("contact.html", "social-row");
includes("contact.html", "+256 700 123 456");
includes("css/style.css", "--color-gold");
includes("css/style.css", "@media (prefers-reduced-motion: reduce)");
includes("css/style.css", "site-footer");
includes("css/style.css", "images.unsplash.com");
includes("js/app.js", "initPortfolioFilters");
includes("js/app.js", "initBeforeAfter");
includes("js/app.js", "initQuoteForm");

console.log("Static site checks passed.");
