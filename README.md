# The World in One Day — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/robiyal/news-image-20261129-entry/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/robiyal/news-image-20261129-entry/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

Entry for the [make.fun news-image-20261129 bounty](https://make.fun/bounty/news-image-20261129): sum up Sunday 29 November 2026's world news in one image.

## The image

A 1024×1024 broadsheet rendered from `broadsheet.html` with Playwright (`render.mjs`): 31 verified stories across 10 regions, led by Spain's snap election, the Netanyahu–Eisenkot unity offer, and the magnitude 6.7 Kamchatka quake. The lead photo is a FLUX.1 [schnell] illustration, labelled (Ilustrasi); every other picture is drawn in code. All text is rendered in code — no AI image generator was used for text.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` only creates the output directory and copies `entry.png` into it; it never deletes anything.

## Verify

```sh
node verify.mjs 2026-11-29
```

The gate runs 17 checks. Result for this entry: **17/17 PASS** — including render 2× byte-identical, PNG 489,024 bytes at 1024×1024, sha256 `0db7a5e03ab6e73c4ef3f6670ca0ac248e1b39dcd280b4ff468a072fa7ab409b`, 13 pins vs 13 illustrated cards, pin minimum distance 20.9, chip sum 31, and lead summaries of 17/16/16 words. The 300px preview passes the 3-second test: the Spain election headline and the 29 November 2026 date are readable at arm's length and the page looks dense.

## License

MIT (see the LICENSE file).
