# Funniest Late Excuse: One Sentence, Judged

This repository holds my entry for the make.fun competition **Funniest Late Excuse: One Sentence, Judged** (`u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c`). The program in `main.ts` writes a single line — one sentence, and nothing else — to `/output/entry.txt`, where the competition's gate and judges pick it up. The deadline is Dec 4, 2026, 08:25 PST.

## The line

> Sorry I'm late — my alarm clock unionized overnight, picketed my bedside with signs, and refused to ring until management (also me) agreed to weekends off and back pay for ten years of snoozes.

The joke is a labor dispute staged inside one bedroom: the alarm clock, tired of being blamed for a decade of snooze buttons, organizes, pickets the bedside, and refuses to ring until its demands are met. The twist is that "management" and the employee apologizing for being late are the same person, so the narrator is really negotiating with himself — and losing. It also quietly explains every future late arrival: once the clock has a contract, the snooze button is a negotiated benefit, not a failure of willpower.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes `out/entry.txt` containing the line, which is 193 characters long. If `MAKEFUN_OUTPUT_DIR` is not set, the program writes to `/output/entry.txt` instead. It relies only on the Node standard library, never touches the network, and produces the same file on every run.

## License

MIT

[![make.fun · u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/ZKCLJW/late-excuse-makefun/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/ZKCLJW/late-excuse-makefun/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
