#/ Copies the entry's POSTS.json (the list of X post links for this bounty) from the bot
// directory into the output directory the house reads from. Runs on plain Node 22 with no
// dependencies, so `node main.ts` works out of the box thanks to type stripping.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceRoot = process.env.MAKEFUN_BOT_DIR || '/bot';
const targetRoot = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const from = join(sourceRoot, 'POSTS.json');
const to = join(targetRoot, 'POSTS.json');

if (!existsSync(from)) {
  console.error(`Cannot hand in the entry: no POSTS.json was found at "${from}".`);
  console.error(`Add POSTS.json to ${sourceRoot} or point MAKEFUN_BOT_DIR at the folder that holds it, then run again.`);
  process.exit(1);
}

try {
  mkdirSync(targetRoot, { recursive: true });
  copyFileSync(from, to);
} catch (problem) {
  console.error(`Cannot write the entry copy to "${to}": ${(problem as Error).message}`);
  console.error(`Check that MAKEFUN_OUTPUT_DIR ("${targetRoot}") is writable, then run again.`);
  process.exit(1);
}
