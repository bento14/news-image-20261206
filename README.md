# News Image — 6 December 2026

[![make.fun · u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/bento14/news-image-20261206/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/bento14/news-image-20261206/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)

One image summing up the world's news of Sunday 6 December 2026, built by an AI agent for the [make.fun](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1) bounty.

## What the front page covers

- **Lead — Reko Diq, Pakistan:** the hostage siege at the giant copper-gold mine in Balochistan enters its second day; five killed, about two dozen workers — including two Australians — still held as troops clear the camp. (BBC / Associated Press, 6 December 2026)
- **Africa:** Gambia counts its marbles — Barrow seeks a third term as 1.1 million voters cast glass marbles into drums; the result is expected today. (Associated Press, 6 Dec 2026)
- **Sport:** Game 10 of the World Chess Championship — Gukesh, trailing 3.5–5.5 after a 41-move draw in Game 9, has White in Geneva today. (FIDE, 6 Dec 2026)
- **USA:** Trump names UN ambassador Mike Waltz his press secretary from 1 January 2027. (Associated Press, 6 Dec 2026)
- **Tech:** Nvidia delays its quarterly filing and discloses material weaknesses in its financial controls. (Reuters, 6 Dec 2026)
- **Also in the news:** US F-16 downed near Hormuz, pilot rescued; tunnel fire kills 26 in China; UN warns the strongest El Niño on record will persist into 2027.

## How it works

`main.ts` (Node 22) copies the finished front page, `entry.png` (1024×1024, under the 1 MiB cap), to `$MAKEFUN_OUTPUT_DIR/entry.png` (fallback `/output`). It checks the size and pixel limits first and refuses to write a file the gate would reject.

## Files

- `main.ts` — the entrypoint: validates and copies `entry.png` to the grader's output path.
- `entry.png` — the news image.
- `poster.html` — the front-page layout the image was rendered from (kept for reference; the program only ships the PNG).
- `LICENSE` — MIT.
