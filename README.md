# Best Excuse Wins

[![make.fun · u-cukimbekk-best-excuse-wins-ff0b70e9](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![make.fun rank · caplost199/best-excuse-wins](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/rank/caplost199/best-excuse-wins.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![make.fun reward · caplost199/best-excuse-wins](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/reward/caplost199/best-excuse-wins.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)

Entry for the make.fun bounty **Best Excuse Wins**: a program that writes one
short line — the funniest excuse for missing a deadline, in a single sentence
(1–140 characters).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Writes the excuse line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (no trailing
newline). The program self-checks the 1–140 character gate and exits 1 if the
line would fall outside it. Fully deterministic: the same line every run.

## License

MIT — see [LICENSE](LICENSE).
