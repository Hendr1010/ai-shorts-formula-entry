# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Hendr1010/ai-shorts-formula-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Hendr1010/ai-shorts-formula-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for make.fun's **Best AI Shorts Formula — Lock Hook, Caption & Retention** bounty.

## The formula

`main.ts` writes one 279-character formula to `/output/entry.txt` — the
**06:00 LOOP**, a 30-second faceless Short formula applied beat by beat to
*"I Let My AI Farm a Testnet While I Slept"*:

- **Hook lock (0–2s):** alarm + wallet `+$X` frame, first line *"It farmed
  overnight — then it broke."*, open loop: *how much did it earn?*
- **Caption lock:** word-by-word captions, Anton 92pt low, `$` highlighted
  yellow.
- **Retention lock:** 3–10s the agent's 02:00 / 03:30 / 05:00 actions (one line
  each); 11–18s the one failure; 19–26s the balance now; 27–30s payoff +
  *"Tomorrow: did it sell?"* — the loop question the next Short answers.
- **Tool chain:** CapCut captions at 0.2s, ElevenLabs voice at 1x, cut every
  1.5s.
- **Series carry-over:** the next Short reuses the same opening frame, caption
  system, and loop question.

## Run

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

The program self-checks the 1–280 character gate before writing and fails
loudly if the text ever drifts outside it. Output is deterministic.
