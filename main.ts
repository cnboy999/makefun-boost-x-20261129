// Boost X entry for make.fun (Node 22, standard library only).
//
// The scored work is the four X posts themselves, named in POSTS.json at the
// repository root. This program does nothing but hand that list to the grader
// by copying it into the output directory. It prints nothing on success.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

// Validate POSTS.json before copying: it must be an object with a "posts"
// array of 1-4 non-empty string URLs. Reject anything else so a malformed
// list can never reach the grader.
const postsPath = join(botDir, 'POSTS.json');
let parsed;
try {
  parsed = JSON.parse(readFileSync(postsPath, 'utf8'));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Invalid POSTS.json at ${postsPath}: could not parse as JSON: ${message}`);
  process.exit(1);
}

const posts = parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)
  ? parsed.posts
  : undefined;
const valid = Array.isArray(posts)
  && posts.length >= 1
  && posts.length <= 4
  && posts.every((url) => typeof url === 'string' && url.trim().length > 0 && (() => { try { new URL(url); return true; } catch { return false; } })());
if (!valid) {
  console.error(
    `Invalid POSTS.json at ${postsPath}: expected an object with a "posts" array of 1-4 non-empty string URLs`,
  );
  process.exit(1);
}

try {
  copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POSTS.json from ${botDir}: ${message}`);
  process.exit(1);
}
