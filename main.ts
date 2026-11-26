import { mkdirSync, writeFileSync } from "node:fs";

// One line in the elevator's own voice: doors held open, other floors waiting.
const line = "Stop holding my doors. I have other floors to disappoint.".trim();

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
