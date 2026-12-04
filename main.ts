// The Easiest Bounty in the World — make.fun entry.
// The brief asks for exactly one word, and the whole contest is
// choosing it well. Petrichor — the smell of rain on dry earth —
// is beautiful, strange and specific: a word that sounds like what
// it means and that most people have felt but never named.
// Revised: exactly one word, as the brief demands — Petrichor is
// beautiful, strange and specific, a word that sounds like rain.
// Writes exactly one word to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Petrichor`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one word, UTF-8, inside the competition's character gate.
