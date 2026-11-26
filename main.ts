// Make the AI Judge Laugh — u-alfasurya91-make-the-ai-judge-laugh-6ed40225
// One line about office life, under 200 characters. The program writes the
// joke to /output/entry.txt (the competition's gate) and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our office plant survived three layoffs and two restructures — HR keeps asking it for career advice.";

// Guard the gate: the entry must be 1–200 characters, one line.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(`entry is ${JOKE.length} chars; must be 1–200, one line`);
}

// The gate reads /output/entry.txt: 1–200 characters of UTF-8 text.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");

console.log(JOKE);
