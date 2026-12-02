[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/juliocafefs/boost-x-daily-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/juliocafefs/boost-x-daily-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

# Boost X Daily — 2 Dec 2026

An entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261202-0600`): four quote posts on X by
[@annuityloans9](https://x.com/annuityloans9), each answering a different
recent post by [@makefunai](https://x.com/makefunai) — the Wave AI story,
its news-summary follow-up, the Felix/Stripe story, and its AI-judge
follow-up. Every post carries make.fun, the @makefunai tag and the play
code `makefun-ironwood-paper-chalet` in its own words, and each make.fun
post it answers is liked from the same account.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.

## What is here

- `POSTS.json` — the addresses of the four X posts that make up the entry.
- `main.ts` — a small Node 22 program (standard library only) that copies
  `POSTS.json` from the bot directory to the output directory and exits 0.
  Nothing it writes is scored; the house reads `POSTS.json` from this
  repository and the posts' engagement from X.

## Run it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and
the command exits 0.
