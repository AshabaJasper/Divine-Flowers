import fs from "node:fs";

const map = {
  "1501004318641-b39e6451bec6": "1606041008023-472dfb5e530f",
  "1504198453319-5ce911bafcde": "1516205651411-aef33a44f7c2",
  "1500530855697-b586d89ba3ee": "1470509037663-253afd7f0f51",
  "1416879595882-3373a0480b5b": "1582794543139-8ac9cb0f7b11",
  "1466692476869-a0531ebb446d": "1602615576820-ea14cf3e476a",
  "1518709268805-4e9042af2177": "1731960394694-45a7ca86bf9f",
  "1462275646924-a0e3386b0d00": "1712766671299-4339f34ec97c",
  "1519225421980-8b9f2a32d043": "1519225421980-715cb0215aed",
};

for (const file of fs.readdirSync(".").filter((name) => name.endsWith(".html"))) {
  let source = fs.readFileSync(file, "utf8");
  let total = 0;

  for (const [from, to] of Object.entries(map)) {
    const count = source.split(from).length - 1;
    if (count) {
      source = source.split(from).join(to);
      total += count;
    }
  }

  if (total) {
    fs.writeFileSync(file, source);
    console.log(`${file}: ${total} replacements`);
  }
}
