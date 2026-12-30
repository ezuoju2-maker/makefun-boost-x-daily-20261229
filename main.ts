// make.fun boost-x-daily-20261230-2000 entry (Node 22, standard library only).
// Copies POSTS.json from the bot directory to the output directory, creating the output directory if needed.
// Exits 0 and prints nothing on success; exits 1 with a clear message on failure.
//
// Locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

try {
  mkdirSync(outputDir, { recursive: true });
} catch (err) {
  console.error(`Could not create output directory ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`Could not copy ${source} to ${target}: ${(err as Error).message}`);
  process.exit(1);
}
