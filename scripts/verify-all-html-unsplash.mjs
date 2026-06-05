import fs from "node:fs";
import { execSync } from "node:child_process";

const ids = new Set();

for (const file of fs.readdirSync(".").filter((name) => name.endsWith(".html"))) {
  const matches = fs.readFileSync(file, "utf8").matchAll(/photo-([0-9]+-[a-f0-9]+)/g);
  for (const match of matches) {
    ids.add(match[1]);
  }
}

let failed = 0;

for (const id of [...ids].sort()) {
  const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=50&q=80`;
  const out = execSync(`curl.exe -sI "${url}"`, { encoding: "utf8" });

  if (!out.includes("200 OK")) {
    console.log(`FAIL ${id}`);
    failed += 1;
  }
}

console.log(`Checked ${ids.size} unique photos. Failed: ${failed}.`);
process.exit(failed ? 1 : 0);
