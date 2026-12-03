// One Line Only: Your Cat's Honest Review of You — entry program.
//
// Writes a single line, the honest review a cat would give its
// human, to $MAKEFUN_OUTPUT_DIR/entry.txt. The output is
// deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, in the cat's voice. Two stars: the food service is
// slow, the warm laptop — the cat's bed — has a man on it, and the
// 3am zoomies are somehow "a problem". The twist is the cat's
// indignation: its own routine is treated as a fault. One concrete
// detail per grievance — food, laptop, zoomies — and the verdict up
// front, the way a review opens.
const LINE =
  "Two stars. The food service is slow, the laptop bed has a man on it, and my 3am zoomies are somehow 'a problem'.";

// The gate allows 1 to 120 characters (counted as characters, not
// bytes); refuse to write anything outside it so a bad line can
// never reach the judge.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
