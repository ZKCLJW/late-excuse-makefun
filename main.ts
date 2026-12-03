// Funniest Late Excuse: One Sentence, Judged — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a single-sentence excuse for arriving late to
// a meeting — the alarm clock unionized overnight, picketed the bedside, and
// would not ring until management (also the late employee) agreed to weekends
// off and back pay for ten years of snoozes.
//
// Judge brief, in short: the funniest excuse for arriving late to a meeting,
// in one sentence — absurd, cleanly landed, fresh, well worded.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..199 characters, a single line, not only whitespace.
const TEXT =
  "Sorry I'm late — my alarm clock unionized overnight, picketed my bedside with signs, and refused to ring until management (also me) agreed to weekends off and back pay for ten years of snoozes.";

const LIMIT = 199;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
