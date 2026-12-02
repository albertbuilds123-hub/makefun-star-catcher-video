// Star Catcher entrypoint for the make.fun game-video bounty.
// Node 22, standard library only.
//
// The entry is the X post itself: a video of an AI agent building this tiny
// browser game from one prompt, posted natively from a public account.
// All this program does is hand the post's address to the gate: it reads
// POST.json from the repository root, checks the address really is an X post
// URL (so a leftover placeholder fails loudly instead of entering silently),
// and copies the file to /output/POST.json, where the gate reads it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

function readPostUrl(): string {
  const path = join(BOT_DIR, POST_FILE);
  if (!existsSync(path)) {
    throw new Error(`missing ${POST_FILE} in ${BOT_DIR}`);
  }
  const data: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (typeof data !== "object" || data === null) {
    throw new Error(`${POST_FILE} must be a JSON object with a string "url"`);
  }
  const url = (data as { url?: unknown }).url;
  if (typeof url !== "string") {
    throw new Error(`${POST_FILE} must be a JSON object with a string "url"`);
  }
  if (!/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post URL: ${url}`);
  }
  return url;
}

const url = readPostUrl();
mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, POST_FILE);
copyFileSync(join(BOT_DIR, POST_FILE), outPath);

// Round-trip check: the gate reads the copy, so confirm the copy itself
// parses back to the same post URL instead of trusting the copy call.
const copied = JSON.parse(readFileSync(outPath, "utf8")) as { url?: unknown };
if (copied.url !== url) {
  throw new Error(`copied ${POST_FILE} does not match the entry post`);
}
console.log(`entry post: ${url}`);
console.log(`wrote ${outPath}`);
