# Balance run `abl2-nojavelin`

- Tested commit: `e457624` (2026-12-06T18:55:13Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"javelin":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| wild vs myr | 72 | 28 | 44 | 0 | 39% (28-50) | 14.6 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 28 | 44 | 0 | 39% (28-50) | 14.6 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 15.6 |
| map river | 24 | 5 | 19 | 0 | 21% (9-40) | 14.2 |
| map vales | 24 | 10 | 14 | 0 | 42% (24-61) | 13.8 |
| style balanced | 18 | 5 | 13 | 0 | 28% (12-51) | 15.2 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 13.6 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 14.2 |
| style warden | 18 | 6 | 12 | 0 | 33% (16-56) | 15.0 |
| wild in seat 0 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.2 |
| wild in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.6 |
| < 14 min | 28 | 8 | 20 | 0 | 29% (15-47) | 11.9 |
| 14-20 min | 41 | 20 | 21 | 0 | 49% (34-64) | 15.7 |
| >= 20 min | 3 | 0 | 3 | 0 | 0% (0-56) | 21.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3572 | 7476 | 2733 | 15.8 | 9.8/5.9 | 2.0 | 744/58 | 28.5 | 1473/591 | 4.1 | 20 | 90% | 4/49 |
| highland | myr | 3655 | 8740 | 2427 | 14.3 | 8.9/4.7 | 1.9 | 507/423 | 21.7 | 1340/232 | 4.1 | 14 | 84% | 8/49 |
| river | wild | 3550 | 8009 | 2810 | 14.6 | 9.0/5.3 | 1.9 | 1108/52 | 16.8 | 894/351 | 3.5 | 14 | 88% | 6/57 |
| river | myr | 3786 | 9212 | 2540 | 15.2 | 7.2/6.8 | 1.6 | 701/421 | 31.5 | 1923/343 | 3.5 | 14 | 91% | 3/53 |
| vales | wild | 4348 | 8166 | 3074 | 14.5 | 8.8/5.5 | 1.8 | 739/170 | 23.8 | 1218/501 | 4.7 | 30 | 72% | 16/58 |
| vales | myr | 4320 | 9157 | 2582 | 15.4 | 11.4/3.5 | 2.2 | 512/561 | 27.6 | 1701/274 | 4.8 | 28 | 84% | 6/49 |

