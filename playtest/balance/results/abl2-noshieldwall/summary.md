# Balance run `abl2-noshieldwall`

- Tested commit: `e457624` (2026-12-06T18:55:13Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"shieldwall":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 41 | 31 | 0 | 57% (45-68) | 13.8 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 41 | 31 | 0 | 57% (45-68) | 13.8 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.0 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 14.2 |
| map vales | 24 | 16 | 8 | 0 | 67% (47-82) | 12.8 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 14.1 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 14.8 |
| style raider | 18 | 11 | 7 | 0 | 61% (39-80) | 13.5 |
| style warden | 18 | 14 | 4 | 0 | 78% (55-91) | 13.2 |
| crown in seat 0 | 36 | 24 | 12 | 0 | 67% (50-80) | 13.6 |
| crown in seat 1 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.2 |
| < 14 min | 38 | 25 | 13 | 0 | 66% (50-79) | 12.6 |
| 14-20 min | 32 | 16 | 16 | 0 | 50% (34-66) | 16.3 |
| >= 20 min | 2 | 0 | 2 | 0 | 0% (0-66) | 20.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3646 | 8455 | 2307 | 14.9 | 10.0/4.1 | 2.0 | 328/474 | 24.1 | 1513/233 | 4.4 | 15 | 83% | 9/52 |
| highland | wild | 3549 | 7528 | 2739 | 16.3 | 9.9/6.4 | 2.0 | 691/41 | 31.5 | 1634/660 | 4.1 | 20 | 78% | 5/49 |
| river | crown | 3876 | 8975 | 2575 | 15.3 | 6.3/7.8 | 1.3 | 313/582 | 34.9 | 2186/348 | 3.4 | 14 | 80% | 12/59 |
| river | wild | 3541 | 8046 | 2843 | 16.3 | 10.2/5.9 | 2.2 | 1124/62 | 20.6 | 1071/431 | 3.6 | 14 | 85% | 8/60 |
| vales | crown | 4320 | 8810 | 2607 | 13.4 | 9.7/2.7 | 1.9 | 309/633 | 30.5 | 1921/293 | 4.6 | 27 | 78% | 10/51 |
| vales | wild | 4317 | 8180 | 3183 | 15.2 | 10.0/5.0 | 2.1 | 545/199 | 22.3 | 1142/470 | 4.7 | 27 | 85% | 6/54 |

