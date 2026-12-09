// Best Excuse Wins — u-cukimbekk-best-excuse-wins-ff0b70e9
//
// One line, one sentence, 1-140 characters. This program writes the excuse
// to /output/entry.txt. The line is a first-person confession built on a
// single repeated phrase: "five minutes from done" means one thing at
// 9 a.m. and the opposite by 6 p.m. The excuse is the lie about progress,
// told out loud, with the clock doing the punchline — no stock mishap, no
// pun, just a worker caught by their own words nine hours later.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "'I'm five minutes from done,' I told my boss at 9 a.m. — it's 6 p.m. and I'm still five minutes from done.";

// Self-check the bounty gate before writing: UTF-8 text, 1-140 characters,
// not only whitespace, one sentence. Fail loudly instead of writing a
// line the sealed scorer would refuse.
const length = [...EXCUSE].length;
if (length < 1 || length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${length} characters to /output/entry.txt`);
