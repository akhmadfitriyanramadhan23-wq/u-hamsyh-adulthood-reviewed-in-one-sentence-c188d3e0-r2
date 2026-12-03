// Adulthood, Reviewed in One Sentence — re-entry #2 (make.fun)
// Writes one single-line product review of adulthood to /output/entry.txt.
// Gate: 1-160 characters, at most 25 words, one sentence, single line.
// Node 22, stdlib only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 160;
const MAX_WORDS = 25;
const OUT_NAME = "entry.txt";

// The review is a bank-statement read of adulthood: three charges in one
// breath (rent, electric, a gym subscription never cancelled), each named
// with its amount, dated December 1st, and closed with the verdict a real
// review site would publish. One sentence, store-review voice throughout.
const LINE =
  "One star: my December 1st statement lists $1,450 rent, $87 electric, and a $14.99 gym unvisited since January: adulthood, billed monthly, non-refundable.";

function assertGate(text: string): void {
  const words = text.trim().split(/\s+/).length;
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`gate: length ${text.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`gate: ${words} words exceeds ${MAX_WORDS}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

function main(): void {
  assertGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUT_NAME), LINE + "\n", "utf8");
}

main();
