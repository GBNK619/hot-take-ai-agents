import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line: a hot take on AI coding agents, stated flatly with no hedging.
const line =
  "AI coding agents are junior developers who never sleep, never learn from their mistakes, and ship your bugs ten times faster than you can.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");

// Read back and confirm the file holds exactly the intended line.
const stored = readFileSync(targetFile, "utf8");
if (stored !== line) {
  console.error("entry.txt does not match the intended line");
  process.exit(1);
}
console.log(`wrote entry.txt (${line.length} chars)`);
