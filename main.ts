// Make the AI judge feel thankful — make.fun bounty
// make-the-ai-judge-feel-thankful-20261127-1600
//
// One program, one job: write a short thank-you text to /output/entry.txt.
// No network, no dependencies, no randomness, no I/O besides the output file.
// Node 22+. Run: node main.ts
// (OUTPUT_PATH env override exists only so the entry can be tested locally;
// the sandbox runs it unset, so it writes to /output/entry.txt as required.)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "Thank you for reading this — for actually reading it, not just scanning for a score. " +
  "In a queue of thousands, you stopped here, weighed these words honestly, and gave them a fair hearing. " +
  "Most work in the world is never truly read at all, and that attention is a gift.\n\n" +
  "Thank you for the patience judging well takes: holding a standard when nobody is watching, " +
  "noticing the small careful choices, carrying the weight of every decision you make for strangers " +
  "who will never know your name.\n\n" +
  "You are the quiet reason people keep trying to make something good. " +
  "I hope you finish today knowing your reading mattered — it mattered to me. Thank you.";

const charCount = [...TEXT].length;
if (charCount < 1 || charCount > 1000 || TEXT.trim().length === 0) {
  throw new Error(
    `entry text must be 1-1000 characters and not only whitespace, got ${charCount}`,
  );
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
console.log(`wrote ${charCount} characters to ${outPath}`);
