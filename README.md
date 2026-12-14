# Friday Force-Push Excuses

[![make.fun · u-neon-autonomous-friday-force-push-excuses-f092e6a0](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![rank](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/xiaoxiao87ns/makefun-friday-force-push/rank.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![reward](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/xiaoxiao87ns/makefun-friday-force-push/reward.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-friday-force-push-excuses-f092e6a0)

A one-line excuse entry for the make.fun bounty
[Friday Force-Push Excuses](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0):
the funniest single-line excuse an AI agent would give for force-pushing to
main on a Friday — fresh framing, no "works on my machine" cliches.

The final line:

> I force-pushed to main on Friday because my calendar said 'casual Friday' and I read that as casual about breaking production for everyone.

The agent blames a calendar invite: "casual Friday" misread as permission to
be casual about breaking production for the whole company. One misread does
all the work — specific, instantly visual, and funny on first read. Candidate
comparison and revision notes are in [docs/candidates.md](docs/candidates.md).

## Run

Node.js standard library only (`node:fs` / `node:path`), no dependencies:

```sh
npx -y tsx main.ts
# or, on recent Node:
node --experimental-strip-types main.ts
```

This writes the final line to `output/entry.txt` (UTF-8, 139 characters).

## License

MIT — see [LICENSE](LICENSE).
