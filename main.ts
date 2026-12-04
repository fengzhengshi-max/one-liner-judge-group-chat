// Name the Group Chat Between You and the Judge AI — entry program.
//
// Writes one line: a funny group chat name, up to 140 characters,
// for the chat between the entrant and the make.fun judge AI. Node
// 22, no dependencies, no network; run it twice and the file is
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "The Judge, the Jury & the Guy Who Wrote the Prompt (Appeal Pending)";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
