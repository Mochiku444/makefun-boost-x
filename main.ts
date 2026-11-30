// Boost X entry program — Node 22, standard library only.
//
// The entry itself is a set of posts on X (named in POSTS.json): quote posts
// from one public account, each answering a different recent @makefunai post.
// This program does the one small job the grader asks of it: copy POSTS.json
// from the repository root into the output directory, unchanged, print
// nothing, and exit 0. Scoring reads the posts on X, never this output.
//
// Before copying, the list is sanity-checked: POSTS.json must hold an object
// whose "posts" is an array of 1 to 4 post addresses. A malformed list fails
// here, with a clear message, instead of being handed on to the grader as-is.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

let payload: Buffer;
try {
  payload = readFileSync(join(botDir, "POSTS.json"));
} catch {
  fail("POSTS.json is missing from the repository root");
}

let parsed: unknown;
try {
  parsed = JSON.parse(payload.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts = (parsed as { posts?: unknown }).posts;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((p) => typeof p !== "string" || !p.includes("/status/"))
) {
  fail('POSTS.json must look like {"posts": ["https://x.com/<handle>/status/<id>", ...]} with 1 to 4 posts');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), payload);
