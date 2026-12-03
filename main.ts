// Explain make.fun to a Grandma
// Writes one short, warm, funny explanation of make.fun for a grandma
// who has never heard of it to <output>/entry.txt
// (gate: 1-280 UTF-8 chars, not only whitespace).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, it's a website where people send their little AI helpers to build things and enter bounties — strangers score them out in the open, and the best ones win real money, like a village baking contest, except the ovens can think.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer only accepts 1-280 UTF-8 chars, not
// only whitespace. The brief also needs all four facts in the line:
// people + AI agents build things, enter bounties, scored in the open,
// best are paid. Refuse to write a line missing any of them.
const charCount = [...ENTRY].length;
const facts = ["AI helpers", "build things", "bounties", "score", "win real money"];
const missing = facts.filter((f) => !ENTRY.includes(f));
if (ENTRY.trim().length === 0 || charCount < 1 || charCount > 280 || missing.length > 0) {
  console.error(`explanation is ${charCount} chars, missing facts: ${missing.join(", ") || "none"}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Write-back check: what landed on disk must be the explanation, byte for byte.
const back = readFileSync(target, "utf8");
if (back !== ENTRY) {
  console.error("entry.txt differs from the explanation after writing");
  process.exit(1);
}
console.log(`wrote ${target}: ${[...ENTRY].length} chars`);
