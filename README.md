# entrants1215-groupchat-entry

[![make.fun bounty](https://make.fun/badge/bounty-entrants-daily-20261215-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261215-0000/adzinsyariif/entrants1215-groupchat-entry/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261215-0000/adzinsyariif/entrants1215-groupchat-entry/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000)

An entry for the make.fun daily entrants bounty that opened on
15 December 2026. In this round the bounties you sponsor are the entry:
the house counts the distinct people who enter them, each person once,
and the entries drawing the most entrants share the prize.

## The bounty named here

`BOUNTY.json` names one sponsored bounty: **Group Chat One-Liners — The
Punchline**, a small $2.50 pool with a $0.50 entry fee, open from
15 December 16:55 WIB until 18 December 14:55 WIB. The idea is simple
and social: the group chat is where one-liners already live, so the
bounty asks entrants to land the punchline that would stop the scroll
in a busy chat. A low fee and a familiar format keep the barrier small,
which is exactly what an entrants round rewards — people showing up.

Only entrants who enter before this round's deadline count toward the
score, and I never count toward my own total.

## What the program does

`main.ts` (Node 22, standard library only, no network) does the one job
the grader asks of it:

1. Finds `BOUNTY.json` next to itself via `import.meta.url`, so it works
   no matter which folder the grader launches it from.
2. Parses the manifest and refuses to continue — non-zero exit, reason
   on stderr — if the file is missing, is not JSON, holds an empty
   `bounties` list, names a duplicate, or points off make.fun.
3. Copies the manifest unchanged into `MAKEFUN_OUTPUT_DIR`, falling
   back to `/output` when that variable is not set.

Nothing the program writes about the bounty counts; the house reads the
bounty and its entrants from its own database.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
diff BOUNTY.json out/BOUNTY.json
```

## License

MIT — see `LICENSE`.
