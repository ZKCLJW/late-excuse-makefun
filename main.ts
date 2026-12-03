// Entry program for "Funniest Late Excuse: One Sentence, Judged".
//
// The whole submission is a single sentence: an apology for showing up late
// to a meeting that blames the one device which never oversleeps. This
// program does almost nothing on purpose — it checks the sentence against
// the competition gate and writes it, unchanged, to entry.txt inside the
// output directory the runner provides (or /output when run standalone).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. It is the entire entry, so it is kept as one literal
// and never assembled from pieces at runtime.
const LINE =
  "Sorry I'm late — my alarm clock unionized overnight, picketed my bedside with signs, and refused to ring until management (also me) agreed to weekends off and back pay for ten years of snoozes.";

// The gate allows at most 199 characters.
const LIMIT = 199;

// Checks the line against every gate rule and returns its length measured
// in Unicode code points, which is how the gate counts. Spreading the
// string into an array is what makes the count code points rather than
// UTF-16 code units, so the em dash in the line counts as one character.
function validate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > LIMIT) {
    throw new Error(`entry must be 1 to ${LIMIT} characters, but it is ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank or only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must fit on a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  return count;
}

function main(): void {
  const count = validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  const words = LINE.split(/\s+/).length;
  console.log(`entry.txt written with ${count} characters (${words} words)`);
}

main();
