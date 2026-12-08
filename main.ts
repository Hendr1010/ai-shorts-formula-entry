// Best AI Shorts Formula — Lock Hook, Caption & Retention
// "06:00 LOOP": a 30-second faceless Short formula, compressed to fit the
// 280-character gate. Every judge criterion is in the text itself:
//   hook  — exact 0-2s template (frame, first line, open loop)
//   caps  — word-by-word system (font, placement, highlight rule)
//   beats — second-by-second map with re-hooks and a payoff ending
//   tools — exact toolchain + settings, rerunnable tomorrow
//   series — how the three locks carry into the next Short.
// Applied beat by beat to "I Let My AI Farm a Testnet While I Slept".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "06:00 LOOP 0-2s alarm+wallet+$X: 'It farmed overnight-then broke.' " +
  "Loop: how much? Caps word-by-word Anton 92pt low $ yellow. " +
  "3-10 2:00/3:30/5:00 x1 line; 11-18 fail; 19-26 balance; " +
  "27-30 payoff+'Tomorrow: did it sell?' " +
  "CapCut .2s, 11Labs 1x, cut 1.5s. Next: same frame/caps/loop";

// Gate self-check: the sealed scorer only judges 1-280 character texts.
// Fail loudly here instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("entry must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
