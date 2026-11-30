# The World in One Day — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/robiyal/news-image-20261129-entry/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/robiyal/news-image-20261129-entry/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

Entry for the [make.fun news-image-20261129 bounty](https://make.fun/bounty/news-image-20261129): sum up Sunday 29 November 2026's world news in one image.

## The image

A 1024×1024 broadsheet rendered from `broadsheet.html` with Playwright (`render.mjs`): 31 verified stories across 10 regions, led by the Spain election results (PP wins 132 seats, Vox climbs to 52, the right bloc clears a majority), the collapse of the Netanyahu–Eisenkot unity talks, the Swiss referendum outcome (54.3% back easing arms exports), and the Kamchatka M6.7 quake. The lead photo is a FLUX.1 [schnell] illustration, labelled (Ilustrasi); every other picture is drawn in code. All text is rendered by code — no AI image generator is used for text.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` only creates the output directory and copies `entry.png` into it; it never deletes anything.

## Verify

```sh
node verify.mjs 2026-11-29
```

The 17-check gate (render twice byte-identical, PNG ≤ 1 MiB, 1024×1024 canvas, scenes at 50% of card height, zero clipped elements, single-line also-list, pin spacing, chip sums, headline and lead-summary word counts, (Ilustrasi) label, correct date and weekday) must pass 17/17 before submission. V2 result: 17/17 PASS (see SUBMIT-REPORT.md in the working folder).

## License

MIT (see the LICENSE file).
