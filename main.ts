import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Hinge: Mom treats voice-to-text like a secretary taking dictation, then
   argues with the phone as it faithfully transcribes the argument itself,
   ending on the dawning horror of "Oh no." */
const line =
  "Tell Michael his meatloaf is in the fridge. Send. SEND. Why are you typing 'send'? Stop typing everything I say. Oh no.";

/* The meatloaf is load-bearing: one specific, picturable mom detail beats
   a generic "dinner is ready" before the dictation gag even starts. */
if (line.includes("\n") || line !== line.trim() || line.length === 0) {
  throw new Error("entry must be a single non-empty line with no padding");
}
if ([...line].length > 120) {
  throw new Error(`entry is ${[...line].length} characters, over the 120 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${[...line].length}-character entry to ${join(outDir, "entry.txt")}`);
