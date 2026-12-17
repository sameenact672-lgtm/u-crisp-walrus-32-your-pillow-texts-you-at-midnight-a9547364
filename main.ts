import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "u up? You drooled on my left corner at 12:03, flipped me for the cool side, and still won't commit.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (!line.endsWith(".")) {
  throw new Error("entry must end with a period");
}
// Revision: one line only — no embedded newline may sneak into the entry.
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}
// Second revision: the closing period is the only full stop in the text.
if ((line.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must contain exactly one period, at the end");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
