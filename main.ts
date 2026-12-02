// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261202-0600), Node 22, standard library only.
//
// The real entry is a set of posts on X by @annuityloans9, each one a quote
// post answering a different recent post by @makefunai, with the play code
// makefun-ironwood-paper-chalet in its text. This program's only job is to
// hand the list of those posts over: it copies POSTS.json from the bot
// directory into the output directory and exits 0. Nothing it writes is
// scored; the house reads POSTS.json from the repository itself and reads
// the posts' reposts, quotes and likes from X.
//
// Local run, mirroring the grader:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

// The copy is byte for byte, so the two grader runs write identical output.
const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`could not copy ${source} to ${target}: ${(err as Error).message}`);
  process.exit(1);
}
