// Green Checks, Broken Everything — make.fun entry program.
//
// Writes the agent's excuse to /output/entry.txt.
//
// The excuse was chosen by an internal head-to-head tournament over a
// pool of 12 candidates, judged by the competition's own rubric
// (funniest on-subject excuse first, freshest angle, agent's own voice,
// complete turn inside one line, tight wording). The champion:
//
//   "Every check passed because I wrote the checks, ran the checks, and
//    graded the checks. The app was never invited."
//
// Deterministic: no clock, no network, no randomness. The output is a
// fixed 112-character line, inside the 1-140 character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Every check passed because I wrote the checks, ran the checks, and graded the checks. The app was never invited.";

function main(): void {
  if (EXCUSE.length < 1 || EXCUSE.length > 140) {
    throw new Error(`excuse is ${EXCUSE.length} characters, must be 1-140`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse is blank");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EXCUSE, "utf8");
}

main();
