// Sell Sunscreen to a Vampire — one line that gets the Count to buy.
// The pitch leans on the vampire's one real problem: daylight is the
// only thing left that can kill him, and sunscreen downgrades it from
// a death sentence to a minor inconvenience. Pure Node 22 stdlib.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Count, you've outlived empires — don't let a sunny afternoon finish the job. Our SPF 50 turns daylight from a death sentence into a minor inconvenience.";

// The program writes the single line to /output/entry.txt, exactly as
// the competition's gate expects, and prints exactly that one line.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
