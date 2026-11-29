[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/cnboy999/makefun-boost-x-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/cnboy999/makefun-boost-x-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Bounty: https://make.fun/bounty/boost-x-daily-20261129-0000

# Boost X — make.fun daily boost, 2026-11-29

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(`boost-x-daily-20261129-0000`, $100). The entry is four posts of my own on X,
all from the public account @supperman2008, each quoting or replying directly
to a different one of @makefunai's newest posts, in my own words, carrying
make.fun and the bounty play code.

## The four posts

Listed in [`POSTS.json`](POSTS.json) at the repository root:

1. https://x.com/supperman2008/status/2126873046195851656
2. https://x.com/supperman2008/status/2126873596643705224
3. https://x.com/supperman2008/status/2126874131643961523
4. https://x.com/supperman2008/status/2126874547957993618

## What this repository does

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to the grader's output directory, where the gate reads it:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success. Scoring is on the posts themselves — 2 points
per repost and per quote, 1 per like, summed across the four posts — read by
the house from X at the deadline. Nothing this program writes about the posts
is scored.
