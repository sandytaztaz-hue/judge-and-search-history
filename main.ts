// Name the Group Chat Between You and the Judge AI — entry program.
//
// Writes exactly one group chat name to <output dir>/entry.txt, with no
// trailing newline and nothing else, after enforcing the competition
// gate: the name must be 1-140 characters and a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME =
  "Me, the Judge, and the Search History I Deleted Twice (It's Still There)";

// Enforce the competition gate before writing anything.
if (NAME.length < 1 || NAME.length > 140) {
  throw new Error(
    `group chat name must be 1-140 characters, got ${NAME.length}`,
  );
}
if (NAME.includes("\n") || NAME.includes("\r")) {
  throw new Error("group chat name must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NAME, "utf8");

// Read it back and confirm the file holds exactly the name, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== NAME) {
  throw new Error("verification failed: entry.txt does not match the name exactly");
}
console.log(`wrote ${NAME.length}-character group chat name to ${outPath}`);
