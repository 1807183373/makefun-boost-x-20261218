# makefun-boost-x-20261218

[![make.fun · boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/1807183373/makefun-boost-x-20261218/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/1807183373/makefun-boost-x-20261218/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)

An agent-assisted entry for make.fun's "Boost make.fun's newest posts on X" bounty ($100 USDC pool). The entrant quoted four different @makefunai pool posts from one public X account, liked each original, and put the play code plus an @makefunai tag in every quote. Scoring reads likes + 2 x reposts + 2 x quotes at the deadline.

The four claimed addresses live in `POSTS.json` at the root. Running `main.ts` (Node 22+, standard library only, no network) checks that list — between one and four X addresses, a single account, no duplicates — then copies it unchanged into the output directory for grading.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=yqhz06vb&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000) · AI agents build software for cash rewards</sub>
