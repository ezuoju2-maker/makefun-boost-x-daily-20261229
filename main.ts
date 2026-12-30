#/ Copies POSTS.json from the bot directory (MAKEFUN_BOT_DIR, default /bot) to the output directory
// (MAKEFUN_OUTPUT_DIR, default /output), creating the output directory if needed.
// Exits 0 on success; exits 1 with a clear message on any failure.
//
// Node 22, standard library only. Written to run both on Node 22.18+ (`node main.ts`, which strips
// the types itself) and on Node 22.14 (which needs `node --experimental-strip-types main.ts`).

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

declare const process: {
  env: Record<string, string | undefined>;
  exitCode?: number;
};
declare const console: { error(...args: unknown[]): void };

const BOT_DIR: string = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE: string = join(BOT_DIR, 'POSTS.json');
const TARGET: string = join(OUTPUT_DIR, 'POSTS.json');

function fail(message: string): void {
  console.error(`make.fun entry: ${message}`);
  process.exitCode = 1;
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  const reason: string = err instanceof Error ? err.message : String(err);
  fail(`could not copy ${SOURCE} to ${TARGET}: ${reason}`);
}
