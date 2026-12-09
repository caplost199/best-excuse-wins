// Best Excuse Wins — writes one excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same line on every run, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I typed it in the chat box, read it back, nodded, and closed the tab like that counted as sending it.";

// Self-check against the gate: 1-140 characters, not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0) {
  console.error(`entry.txt would fail the gate: ${chars} characters`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
