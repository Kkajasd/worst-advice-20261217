import { mkdirSync, writeFileSync } from "node:fs";

// Worst advice actually followed, plus the lasting cost, in one line.
const line: string =
  "'Cut your own fringe, salons rip you off.' I went to my sister's wedding looking like a Tudor monk; the photos outlive us all.";

if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
