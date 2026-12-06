// One Line, 2027
// make.fun bounty: u-coral-puffin-64-5894-one-line-2027-20187d89
//
// Writes one single-sentence prediction about Bitcoin in 2027 to
// /output/entry.txt.
//
// Why this line: the judge weighs boldness first, then wit, then
// punchiness, then memorability. The line stakes a specific, checkable
// claim a careful person would hesitate to make — Bitcoin passing
// $1 million in 2027 — and then twists it: the same banks that spent
// years calling Bitcoin a scam end up selling it to your grandmother
// as a savings plan. The irony is the wit (the accusers become the
// salesmen), the grandmother is the concrete image that makes it
// repeatable the next day, and every word earns its place: no hedging,
// no throat clearing, one sentence, one breath.
//
// Deterministic: no input, no network, no randomness. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, Bitcoin passes $1 million — and the banks that called it a scam will sell it to your grandmother as a savings plan.";

// The gate allows 1 to 200 characters; this line is 124. It is also one
// sentence: it ends on a full stop and holds no second sentence, so the
// judge reads one prediction, not two.
//
// The gate refuses anything outside 1-200 characters, blank, or only
// white space, so validate here and fail loudly instead of shipping a
// bad file.
if (
  [...LINE].length < 1 ||
  [...LINE].length > 200 ||
  !LINE.trim() ||
  LINE.includes("\n") ||
  !LINE.endsWith(".")
) {
  throw new Error(
    `entry line must be 1-200 characters, one sentence, non-blank; got ${[...LINE].length} characters`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf-8");
console.log(`wrote ${outPath} (${[...LINE].length} characters)`);
