// The Office One-Liner Open — make.fun entry.
//
// Writes one short joke about office life to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I wrote 'as discussed' in an email about a meeting that never happened, and my boss replied 'agreed'.";

// The gate: UTF-8 text of 1 to 280 characters, not only whitespace,
// a single line, no trailing newline. The joke turns on an office
// email and a meeting that never happened, with a twist the setup
// earns: the boss agrees to a discussion that never took place.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
