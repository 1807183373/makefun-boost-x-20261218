// Entry for the Boost X bounty: hand the grader the X posts we claim.
// POSTS.json beside this file lists them; we check the list is sane
// (one to four posts, one account, no repeats) and copy it to the
// output directory unchanged. Node standard library only, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

function bail(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

const bytes = readFileSync(join(botDir, "POSTS.json"));
let data: unknown;
try {
  data = JSON.parse(bytes.toString("utf8"));
} catch {
  bail("not valid JSON");
}
if (typeof data !== "object" || data === null || Array.isArray(data)) {
  bail("expected an object with a posts list");
}

const list = (data as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 4) {
  bail("posts must hold between 1 and 4 addresses");
}

const address = /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const accounts = new Set<string>();
const seen = new Set<string>();
for (const item of list) {
  if (typeof item !== "string") bail("every post must be a string");
  const hit = address.exec(item.trim());
  if (!hit) bail(`unrecognized X address: ${item}`);
  accounts.add(hit[1].toLowerCase());
  if (seen.has(hit[2])) bail(`post ${hit[2]} listed twice`);
  seen.add(hit[2]);
}
if (accounts.size !== 1) bail("posts span more than one X account");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), bytes);
console.log(`claimed ${list.length} X post(s) from @${[...accounts][0]}`);
for (const id of seen) console.log(` - status ${id}`);
console.log(`copied POSTS.json to ${join(outDir, "POSTS.json")}`);
