# Balance run `myroff-javelin`

- Tested commit: `f6033f9` (2026-12-06T22:01:38Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5,6`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"javelin":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 96 | 41 | 53 | 2 | 44% (34-54) | 15.0 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 96 | 41 | 53 | 2 | 44% (34-54) | 15.0 |
| map highland | 32 | 10 | 20 | 2 | 33% (19-51) | 16.0 |
| map river | 32 | 15 | 17 | 0 | 47% (31-64) | 14.9 |
| map vales | 32 | 16 | 16 | 0 | 50% (34-66) | 13.6 |
| style balanced | 24 | 8 | 16 | 0 | 33% (18-53) | 16.2 |
| style expander | 24 | 7 | 17 | 0 | 29% (15-49) | 15.3 |
| style raider | 24 | 12 | 12 | 0 | 50% (31-69) | 14.1 |
| style warden | 24 | 14 | 8 | 2 | 64% (43-80) | 13.7 |
| crown in seat 0 | 48 | 23 | 24 | 1 | 49% (35-63) | 14.8 |
| crown in seat 1 | 48 | 18 | 29 | 1 | 38% (26-53) | 15.1 |
| < 14 min | 35 | 20 | 15 | 0 | 57% (41-72) | 12.9 |
| 14-20 min | 53 | 18 | 35 | 0 | 34% (23-47) | 16.0 |
| >= 20 min | 8 | 3 | 3 | 2 | 50% (19-81) | 22.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3655 | 9032 | 2399 | 15.8 | 10.1/4.7 | 2.1 | 285/451 | 25.7 | 1603/250 | 3.9 | 10 | 91% | 6/65 |
| highland | myr | 3663 | 9180 | 2476 | 15.9 | 9.8/5.3 | 2.0 | 545/346 | 27.1 | 1661/299 | 3.8 | 10 | 88% | 8/64 |
| river | crown | 3820 | 9338 | 2447 | 16.5 | 7.7/7.6 | 1.6 | 519/436 | 28.7 | 1814/298 | 3.5 | 14 | 92% | 6/72 |
| river | myr | 3773 | 9298 | 2501 | 15.8 | 8.4/6.3 | 1.7 | 694/379 | 23.1 | 1414/239 | 3.6 | 14 | 89% | 8/75 |
| vales | crown | 4599 | 9491 | 2536 | 14.6 | 10.0/4.0 | 1.9 | 276/511 | 25.8 | 1634/263 | 4.1 | 27 | 78% | 14/78 |
| vales | myr | 4654 | 9736 | 2593 | 14.6 | 10.1/4.1 | 2.0 | 865/474 | 29.5 | 1813/325 | 3.9 | 26 | 72% | 18/69 |

