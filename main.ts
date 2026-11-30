// The Funniest Gym Excuse — make.fun bounty entry.
//
// One line: the funniest excuse for skipping the gym today. The
// program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt); the judge compares entries two at
// a time and keeps the one that lands the bigger laugh.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I skipped the gym because my smartwatch congratulated me on 47 steps and honestly, that felt like enough.";

// The gate allows 1 to 200 characters of UTF-8 text, not only
// whitespace, on a single line.
const LIMIT = { min: 1, max: 200 };

function validate(text) {
  if (text.length < LIMIT.min || text.length > LIMIT.max) {
    return `excuse is ${text.length} characters; gate allows ${LIMIT.min}-${LIMIT.max}`;
  }
  if (text.trim().length === 0) {
    return "excuse is blank";
  }
  if (text !== text.trim()) {
    return "excuse must not start or end with whitespace";
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "excuse must be a single line";
  }
  // One breath, one excuse: a second sentence would split the joke
  // and hand the judge a paragraph instead of a line.
  if (text.split(".").filter((part) => part.trim().length > 0).length > 1) {
    return "excuse must be one sentence";
  }
  return null;
}

const problem = validate(EXCUSE);
if (problem !== null) {
  console.error(`funniest-gym-excuse: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// Confirm the file on disk is exactly the excuse, so a bad write is
// caught here and never reaches the judge.
const saved = readFileSync(outPath, "utf8");
if (saved !== EXCUSE) {
  console.error("funniest-gym-excuse: entry.txt does not match the excuse");
  process.exit(1);
}
// The payoff lands on the last few words, so the ending has to be
// intact: the file must still close on "enough."
if (!saved.endsWith("that felt like enough.")) {
  console.error("funniest-gym-excuse: entry.txt lost its payoff ending");
  process.exit(1);
}

console.log(`wrote ${EXCUSE.length}-character entry to ${outPath}`);
