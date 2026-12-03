// Entry for make.fun's "Planet Earth v2.0 Patch Notes" bounty.
// The patch note itself lives in entry.txt; this program validates it
// against the bounty gate (one line, 1-180 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (107 chars): the planet's inner core spins 0.1 degrees a year
// faster than the crust — a real geophysics finding — and the fix is a
// resync scheduled for the next ice age, i.e. a maintenance window nobody
// alive will ever see. The joke is the changelog fiction itself: a known
// issue filed against the planet, with a fix date in deep time. The line
// uses one non-ASCII character (the degree sign, U+00B0); it counts as a
// single character under the gate's 1-180 limit, so the line stays 107.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 180) {
  throw new Error(`entry must be at most 180 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
