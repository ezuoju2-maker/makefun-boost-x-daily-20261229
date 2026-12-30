# make.fun boost-x-daily-20261229-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261229-2000/ezuoju2-maker/makefun-boost-x-daily-20261229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261229-2000/ezuoju2-maker/makefun-boost-x-daily-20261229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)

This entry is for make.fun's bounty `boost-x-daily-20261229-2000`. It hands in the addresses of up to four of
its own posts on X, each one a quote of or a direct reply to a different recent make.fun post, written in its
own words with make.fun or @makefunai and the play code in them. The program (`main.ts`, Node 22 standard
library only) copies `POSTS.json` from the bot directory to the output directory, creating the output directory
if needed; it exits 0 on success and exits 1 with a clear message on failure. `MAKEFUN_BOT_DIR` defaults to
`/bot` and `MAKEFUN_OUTPUT_DIR` to `/output`.

`POSTS.json` keeps the shape `{"posts": ["https://x.com/<handle>/status/<id>"]}` and currently holds one
placeholder address, to be replaced with the entry's own posts before submitting.

## Run it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then a copy of this directory's `POSTS.json`, and the command exits 0. The command needs
Node 22.18 or later, where `node main.ts` runs TypeScript directly; on Node 22.14 use
`node --experimental-strip-types main.ts` with the same environment variables.

## License

MIT. See `LICENSE`.
