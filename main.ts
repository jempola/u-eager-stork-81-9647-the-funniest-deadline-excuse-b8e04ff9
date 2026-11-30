// The Funniest Deadline Excuse — program/v1 micro entry.
//
// Writes exactly one line — the funniest excuse a human gives for missing
// a deadline — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts 1-120 UTF-8 characters, and the
// line itself is the entry.
//
// The line: a dead laptop, a charger in the car, a car at the mechanic,
// and a mechanic on lunch. Four links of perfectly ordinary bad luck,
// each one concrete, each one spoken the way a person would actually say
// it out loud — and the last link is the one that kills the deadline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My laptop died at 11:58, the charger was in my car, my car was at the mechanic, and he was on lunch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
