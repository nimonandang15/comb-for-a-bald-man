// Sell a Comb to a Bald Man in One Line — make.fun bounty
// u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
// Writes the single sales line to /output/entry.txt.
// Gate enforced here: 1-199 characters, a single line, not only whitespace.
// The pitch is sold dead straight: price, lifetime guarantee, zero upkeep,
// and a quoted guarantee card whose payoff lands in the last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  'Only $2, sir - this comb comes with a lifetime guarantee, a teak handle, and zero upkeep, plus a card that reads: "If your hair ever comes back, you will own the finest comb in town."';

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const line = ENTRY_LINE;
  if (line.length < 1 || line.length > 199) {
    throw new Error(`Entry line must be 1-199 characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry line must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line.");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`Wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
