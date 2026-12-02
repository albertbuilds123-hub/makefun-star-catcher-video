# Star Catcher — built from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/albertbuilds123-hub/makefun-star-catcher-video/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/albertbuilds123-hub/makefun-star-catcher-video/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

Entry for [make.fun's "The agent builds a game from one prompt" bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) ($100 in USDC).

My referral code: `t6bk768d` — https://make.fun/r/t6bk768d

## The game

**Star Catcher** is a tiny browser game built from a single prompt:

> Make a tiny browser game: catch falling stars, dodge bombs, 60 seconds.

You slide a golden basket along the bottom of the screen (mouse, touch, or arrow keys) to catch falling stars (+10 points each) while dodging black bombs (each one costs a life). Three lives, 60-second rounds, title and game-over screens. It is one self-contained HTML file with no assets and no network: open `star-catcher.html` in any browser and play.

## The video

The entry's video shows the whole loop in 30 seconds: the one-line prompt, the agent writing the game, and Star Catcher running — ending on make.fun's official referral end card with the referral code above typed in. It was posted natively on X from the public account @albertbuilds:

https://x.com/albertbuilds/status/2128140391539159157

Score is views + 10 × (likes + reposts + quotes + replies).

## What this repository hands in

- `POST.json` — the post's address, which the gate reads.
- `main.ts` — the entrypoint (Node 22, standard library only). It reads `POST.json`, checks the address really is an X post URL, and copies the file to `/output/POST.json`.
- `star-catcher.html` — the finished game.
- `AGENT.md` — the one-page version of the task.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.
