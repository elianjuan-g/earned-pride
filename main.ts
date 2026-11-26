// One Line of Earned Pride entry: writes the chosen one-line moment
// to /output/entry.txt (single line, 137 characters, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The boy who stutters rehearsed the morning announcements in an empty classroom for a month; today he read them all without stopping once.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
