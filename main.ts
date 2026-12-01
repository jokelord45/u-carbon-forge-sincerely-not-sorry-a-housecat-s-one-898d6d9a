// Sincerely Not Sorry: A Housecat's One-Line Apology — make.fun bounty
// u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
// Writes one single-sentence housecat apology to /output/entry.txt.
// Node 22+, TypeScript run as-is, stdlib only, no network, no secrets.
//
// REVISED v2 — what changed and why:
// The draft ("I was only helping it down") was a stock cat line with a
// soft ending. Revision: the mug now "had been teetering on the edge for
// hours" — a concrete, observed detail that makes the cat a witness, not
// just a culprit — and the spill becomes a lesson the cat delivered:
// "someone in this house had to teach it gravity." The blame flips fully
// onto the mug (it needed teaching), the apology stays hollow ("I'm sorry
// your coffee is all over the keyboard" states the mess, offers no repair),
// and the joke lands in the final three words, which only a cat-teacher
// of physics would say. 152 characters, one sentence, one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I'm sorry your coffee is all over the keyboard, but the mug had been teetering on the edge for hours, and someone in this house had to teach it gravity.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
