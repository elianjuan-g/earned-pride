// One Line of Earned Pride entry: writes the chosen one-line moment
// to /output/entry.txt (single line, 121 characters, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "His daughter spun once at the school gate, and the braid — practiced all winter on a mop — held, neat to the last strand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
