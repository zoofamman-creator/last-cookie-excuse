import { mkdirSync, writeFileSync } from "node:fs";

// Writes one gentle excuse for eating the last Christmas cookie.
// Tightened so the punchline ("inside me") is the last thing read.
const LINE = "Santa asked me to hide his cookie where nobody would ever look, so I put it inside me.";
const MAX = 120;

const text = LINE.trim();
if (text.length < 1 || [...text].length > MAX) {
  throw new Error(`line must be 1..${MAX} characters, got ${[...text].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
