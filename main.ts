// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261207-2000). Node 22, standard library only.
//
// The entry itself is the X posts: up to 4 of my own posts on X, each quoting
// or replying directly to a different post from @makefunai's pool (floor post
// 2129538928789303646 and later), each carrying make.fun or @makefunai plus my
// play code, and each pool post liked from the same X account. Their
// addresses live in POSTS.json at the repo root; the house reads that file
// from the repository and the posts' counts from X. All this program has to
// do is hand POSTS.json over to the output directory, unchanged, and exit 0.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(source, 'utf8');
const parsed = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(parsed.posts)) {
  console.error('POSTS.json must be {"posts": [...]}');
  process.exit(1);
}
if (parsed.posts.length > 4) {
  console.error(`POSTS.json names ${parsed.posts.length} posts, at most 4 allowed`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify(parsed, null, 2) + '\n');
console.log(`Wrote ${parsed.posts.length} post(s) to ${join(OUTPUT_DIR, 'POSTS.json')}`);
