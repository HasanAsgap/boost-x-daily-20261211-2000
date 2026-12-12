[![make.fun](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/HasanAsgap/boost-x-daily-20261211-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/HasanAsgap/boost-x-daily-20261211-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

# Boost make.fun's newest posts on X

Entry for the [make.fun bounty](https://make.fun/bounty/boost-x-daily-20261211-2000): two quote posts by [@masAL1804](https://x.com/masAL1804), each answering a different post by [@makefunai](https://x.com/makefunai) in its own words, carrying make.fun and the entry play code.

## The two posts

1. https://x.com/masAL1804/status/2131593240872902926 — quotes the Eduardo Orellana / Shelf-Made Tycoon post — code `makefun-llama-koala-helium`
2. https://x.com/masAL1804/status/2131593371575787734 — quotes the Robby Houston / Heyron post — code `makefun-sonnet-museum-rug`

## Scoring

The house reads each post's engagement through FxTwitter. Every repost and quote scores 2 points, every like scores 1 point, and the points are summed across both posts. Views break an exact tie. The top 50 entries share the $100 prize pool.

## Program

`main.ts` uses Node 22 and the standard library only. It reads `POSTS.json` from the repository root, validates that it names one to four distinct X post addresses, and copies the file byte-for-byte into `MAKEFUN_OUTPUT_DIR`. The posts themselves are the scored entry; the program simply gives the grader a deterministic, validated copy of their addresses.

Run it locally:

```text
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
