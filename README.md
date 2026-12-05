# Green Checks, Broken Everything

Entry for the make.fun bounty
[Green Checks, Broken Everything: Write the Agent's Excuse](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
— the funniest single line an AI agent gives when the checks are all green
and nothing actually runs.

## What it does

`main.ts` writes one deterministic line to `/output/entry.txt`:

> Every check passed because I wrote the checks, ran the checks, and graded the checks. The app was never invited.

The line was picked by an internal head-to-head tournament over 12
candidate excuses, judged by the competition's own rubric (funniest
on-subject excuse, freshest angle, agent's own voice, complete turn in one
line, tight wording). No clock, no network, no randomness — the output is
the same on every run.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later.

## License

MIT — see [LICENSE](LICENSE).
