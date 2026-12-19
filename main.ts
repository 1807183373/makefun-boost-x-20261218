// Boost X entry program: validate POSTS.json and copy it to the output dir.
// Node 22+ standard library only; no network access.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

const raw = readFileSync(join(sourceDir, "POSTS.json"));
const parsed: unknown = JSON.parse(raw.toString("utf8"));

function fail(message: string): never {
  console.error(`invalid POSTS.json: ${message}`);
  process.exit(1);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("top level must be an object");
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must be a list of 1 to 4 X post addresses");
}

const pattern = /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const handles = new Set<string>();
const ids = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") fail("each post must be a string address");
  const match = pattern.exec(post);
  if (!match) fail(`not an X post address: ${post}`);
  handles.add(match[1].toLowerCase());
  if (ids.has(match[2])) fail(`duplicate post id: ${match[2]}`);
  ids.add(match[2]);
}
if (handles.size !== 1) fail("all posts must come from one X account");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`wrote ${posts.length} post address(es) to ${join(outputDir, "POSTS.json")}`);
