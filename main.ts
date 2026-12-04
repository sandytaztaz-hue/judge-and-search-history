// Name the Group Chat Between You and the Judge AI — entry program.
//
// Writes exactly one group chat name to <output dir>/entry.txt, with no
// trailing newline and nothing else, after enforcing the competition
// gate: the name must be 1-140 characters and a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Me, the Judge, and the Search History I Can't Delete";

// Enforce the competition gate before writing anything.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(
    `entry line must be 1-140 characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read it back and confirm the file holds exactly the line, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: entry.txt does not match the line exactly");
}
console.log(`wrote ${LINE.length}-character entry to ${outPath}`);
