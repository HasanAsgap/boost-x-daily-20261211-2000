// Boost X Daily entrypoint for make.fun.
//
// The scored entry is the pair of public X posts named in POSTS.json.
// This program has one narrow job: prove that file is well formed, then
// place an exact copy where the grader expects to read it. It uses only
// Node's standard library and never touches the network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const destinationPath = join(outputDir, "POSTS.json");

function fail(message: string): never {
  console.error(`boost-x-daily: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (error) {
  fail(`cannot read POSTS.json: ${(error as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (error) {
  fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object containing a "posts" array');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('"posts" must contain between 1 and 4 X post addresses');
}

const postAddress =
  /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:[^/?#]+\/status\/|i\/web\/status\/)(\d+)(?:[/?#].*)?$/;
const seenIds = new Set<string>();

for (const [index, post] of posts.entries()) {
  if (typeof post !== "string" || post.trim() !== post || post.length === 0) {
    fail(`posts[${index}] must be a non-empty X post address`);
  }

  const match = postAddress.exec(post);
  if (!match) {
    fail(`posts[${index}] is not a supported X post address: ${post}`);
  }

  const postId = match[1];
  if (seenIds.has(postId)) {
    fail(`posts[${index}] repeats X post ${postId}`);
  }
  seenIds.add(postId);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(destinationPath, raw!, "utf8");
console.log(`boost-x-daily: copied ${posts.length} post addresses`);
