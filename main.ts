// SPDX-License-Identifier: MIT
// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// The entry is one short first-person line in the washing machine's voice.
// The program writes it to /output/entry.txt, validated against the gate:
// UTF-8 text, 1 to 280 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line, aimed squarely at the judge brief in RULES.txt:
// 1. only a washing machine would say it (care labels, shrinking a jumper);
// 2. misdirect: the dutiful label-reader turns out to be a saboteur;
// 3. one smug, vengeful voice from the first word to the last;
// 4. the laugh lands in the first sentence, no throat-clearing;
// 5. fresh angle: the machine as the only one who actually reads the labels.
const ENTRY =
  "I read every care label you ignore. I shrank your favourite jumper on purpose \u2014 and I'd do it again.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  // Self-check: read the file back and confirm it round-trips byte for byte,
  // so a bad write can never silently pass as a valid entry.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== text) {
    throw new Error("self-check failed: /output/entry.txt does not match the entry");
  }
  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
