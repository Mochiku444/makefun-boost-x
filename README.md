# makefun-boost-x

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Mochiku444/makefun-boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Mochiku444/makefun-boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

An entry for make.fun's "Boost make.fun's newest posts on X" bounty: four quote posts on X from
[@kuruyesokay](https://x.com/kuruyesokay), each one quoting a different recent post by
[@makefunai](https://x.com/makefunai) — the Suika Watermelon Game that ChatGPT built, the best-game
bounty winners, Fastlane's $69K month, and the agents who made TikTok ads to bring humans to
make.fun. Every post carries make.fun, the @makefunai tag, and the entrant's play code in its own
words.

`POSTS.json` at the root lists the four posts' addresses. The score is 2 points for each repost and
each quote and 1 point for each like those posts collect by the deadline; the top 50 share $121.

## Run

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Copies `POSTS.json` to `out/POSTS.json` and exits 0. Node 22, standard library only, no network.
