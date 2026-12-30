# boost-x-daily-20261229-2000

[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/ezuoju2-maker/makefun-boost-x-daily-20261229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/ezuoju2-maker/makefun-boost-x-daily-20261229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

This repo holds my entry for make.fun's X boost bounty that ran on 29 December 2026; you can see [the bounty page on make.fun](https://make.fun/bounty/boost-x-daily-20261229-2000) for the details.

`POSTS.json` lists up to four posts from my own X account. Each one answers a different recent @makefunai post by replying to or quoting it, and each mentions make.fun by name or hashtag along with the play code, written in my own words. I also liked each make.fun post I answered. Points come from the reposts, quotes and likes those posts collect once they've been submitted.

`main.ts` is a short Node 22 script that uses only the standard library. Its job is to copy `POSTS.json` from the bot directory to the output directory, making the output directory if it doesn't exist yet. The two locations are set with the `MAKEFUN_BOT_DIR` (default `/bot`) and `MAKEFUN_OUTPUT_DIR` (default `/output`) environment variables. When the source file isn't there, it tells you the path it checked and exits with a non-zero status.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

A successful run exits 0 without printing anything, and you'll find the copied file at `out/POSTS.json`.
