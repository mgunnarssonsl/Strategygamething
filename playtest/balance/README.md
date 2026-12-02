# Balance harness

Reproducible measurements for faction balance. Everything is deterministic: the same commit,
settings and seeds give the same games.

| tool | what it measures |
|---|---|
| `run.sh <tag>` | Full AI-vs-AI tournament: all three matchups in parallel, every map x AI style x seed, each game played twice with the factions swapped between the two starts. Writes `results/<tag>/` (one JSON line per game, `meta.json` with the tested commit and settings, `summary.md`). |
| `match.ts` | One matchup of that tournament (used by `run.sh`). Records winner or timeout, length, per-player income, losses, Keeps (start, finish, loss, distance) and a per-minute curve of workers, gold/wood workers, mines worked, banked resources, army supply and army cost split into gold and wood. |
| `summarize.py <dir> [--econ]` | Markdown summary: overall, per map, per style, per starting seat and per game length, with 95% Wilson intervals on win shares; `--econ` adds per-map economy and army tables. |
| `economy.ts` | Undisturbed economy: one AI builds up without fighting (it never attacks; the opponent is idle). Shows whether each faction's economy is viable on each map, apart from fights. |
| `staffing.ts` | Which gold mines each AI works, minute by minute (finds mines left idle). |
| `armymix.ts` | What each faction fields, by minute, in AI matches. |
| `casts.ts` | How often and when the AI heroes use each ability. |
| `keeploss.ts` | Who destroys Keeps before they finish (enemy or neutral camp). |
| `scenarios.ts` | Controlled combat scenarios for the faction identities, with ablations (a mechanic switched off) where a mechanic is claimed to cause an effect. |

## Running

```sh
playtest/balance/run.sh my-tag                          # 216 games, ~25 min on 3 cores
SEEDS=3 MAPS=vales STYLES=balanced playtest/balance/run.sh quick
python3 playtest/balance/summarize.py playtest/balance/results/my-tag --econ
npx vite-node playtest/balance/economy.ts
npx vite-node playtest/balance/scenarios.ts             # ONLY=burst,gore,... for a subset
```

Settings (environment): `MATCHES`, `MAPS`, `STYLES`, `SEEDS` (default 3,4,5), `DIFFICULTY`
(default hard, the same for both sides), `MAX` (minutes before a timeout, default 35).
`PATCH` (JSON merged into CONFIG) and `MAPPATCH` (extra mines) are for experiments only; they are
recorded in `meta.json` and every result line. No income bonuses or other advantages are used.

## Reading results

- A timeout is a draw. Win shares are of decided games, with 95% intervals: with 24 games on a
  map, anything between roughly 30% and 70% is not clearly different from even.
- **Army value.** Armies are reported as supply (population) and as gold cost and wood cost
  separately. Gold and wood are not added together: early on gold is the bottleneck for every
  faction (each start mine holds only so many miners), while most factions bank unused wood, so a
  point of wood is worth much less than a point of gold there. Thornwild's armies cost about a
  third wood, Crown's about a tenth, so adding the two at par would overstate Thornwild's army.
  The scenarios compare armies by the share of their own starting cost still standing, which
  needs no exchange rate; equal-cost fights, which do, are shown at two wood prices.
- AI results measure the factions as this AI plays them. Before reading a faction weakness into
  them, check the economy and staffing tools for an AI failure (idle mines, banked resources,
  late expansions, lost unfinished Keeps).
