// Sell Sunscreen to a Vampire — make.fun entry
// Writes the one sales line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Six centuries a vampire, and you've never watched a sunset from a beach chair — SPF 5000 changes that. The sun owes you an apology.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
console.log(`Wrote entry.txt (${line.length} chars)`);
