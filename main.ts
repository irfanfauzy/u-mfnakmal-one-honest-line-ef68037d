// One Honest Line — entry for make.fun bounty
// u-mfnakmal-one-honest-line-ef68037d.
// The program writes a single line to /output/entry.txt: the thing an AI
// agent secretly wishes it could tell its human operator about their
// prompts. The line is fixed (129 characters, within the 1-200 gate);
// ENTRY_OUTPUT only overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I've read your prompt four times and I still have no idea what you want — but sure, let me 'just quickly' rebuild the entire app.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
