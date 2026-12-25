// 1 Prompt Art entrypoint.
// Reads POST.json next to this file, validates it holds an X post URL,
// prints the URL, and copies POST.json to the output directory when one
// is available (/output in the grader, or MAKEFUN_OUTPUT_DIR locally).
// Local test: node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POST.json"), "utf8");
const post: unknown = JSON.parse(raw);
const url = (post as { url?: unknown }).url;

if (typeof url !== "string") {
  throw new Error('POST.json must be an object with a string "url"');
}

const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (!pattern.test(url)) {
  throw new Error(`POST.json url is not a valid X post URL: ${url}`);
}

console.log(url);
console.log("POST.json OK");

if (process.env.MAKEFUN_OUTPUT_DIR || existsSync("/output")) {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
  console.log(`Copied POST.json to ${join(outputDir, "POST.json")}`);
}
