import { execSync } from "node:child_process";

const ids = process.argv.slice(2);

for (const id of ids) {
  const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=50&q=80`;
  try {
    const out = execSync(`curl.exe -sI "${url}"`, { encoding: "utf8", timeout: 20000 });
    const status = out.match(/HTTP\/[\d.]+ (\d+)/)?.[1] ?? "?";
    console.log(status === "200" ? `OK ${id}` : `FAIL ${id} (${status})`);
  } catch {
    console.log(`ERR ${id}`);
  }
}
