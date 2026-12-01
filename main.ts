// The Useless Invention Pitch Tank — make.fun bounty
// Writes a single one-line pitch (<= 200 characters) to /output/entry.txt.
// Fully deterministic: the same bytes on every run, no network, no clock,
// no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Enforce the same bounds here so a bad pitch can
// never be written silently.
const MAX_CHARS = 200;

const PITCH: string =
  "Investors, meet the SnoozeLamp: a bedside lamp that only turns on once you're asleep, so you'll never waste another waking moment on light.";

function main(): void {
  if (PITCH.length === 0 || PITCH.length > MAX_CHARS) {
    throw new Error(`pitch must be 1-${MAX_CHARS} characters, got ${PITCH.length}`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", PITCH, "utf8");
}

main();
