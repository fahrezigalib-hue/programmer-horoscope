// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes the one-line entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "Mercury is in retrograde, but your code was already broken — ";
const LINE_B = "this week, blame the stars, fix nothing, and commit anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B, "utf8");
