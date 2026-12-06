# Balance run `abl-noroot`

- Tested commit: `8b89cc6` (2026-12-06T18:44:27Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"takeroot":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| wild vs myr | 72 | 25 | 47 | 0 | 35% (25-46) | 14.1 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 25 | 47 | 0 | 35% (25-46) | 14.1 |
| map highland | 24 | 12 | 12 | 0 | 50% (31-69) | 15.0 |
| map river | 24 | 7 | 17 | 0 | 29% (15-49) | 14.3 |
| map vales | 24 | 6 | 18 | 0 | 25% (12-45) | 13.1 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 14.4 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 14.4 |
| style raider | 18 | 3 | 15 | 0 | 17% (6-39) | 13.3 |
| style warden | 18 | 6 | 12 | 0 | 33% (16-56) | 15.3 |
| wild in seat 0 | 36 | 11 | 25 | 0 | 31% (18-47) | 13.7 |
| wild in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.1 |
| < 14 min | 34 | 4 | 30 | 0 | 12% (5-27) | 12.8 |
| 14-20 min | 35 | 18 | 17 | 0 | 51% (36-67) | 16.0 |
| >= 20 min | 3 | 3 | 0 | 0 | 100% (44-100) | 21.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3571 | 7552 | 2733 | 15.6 | 9.6/5.9 | 2.1 | 730/50 | 25.1 | 1300/528 | 4.1 | 20 | 90% | 3/48 |
| highland | myr | 3656 | 8783 | 2406 | 15.6 | 9.4/5.2 | 1.9 | 527/383 | 24.9 | 1542/271 | 4.1 | 14 | 86% | 6/51 |
| river | wild | 3549 | 8105 | 2798 | 15.6 | 9.7/5.5 | 2.0 | 1121/32 | 15.4 | 809/321 | 3.5 | 14 | 89% | 6/55 |
| river | myr | 3782 | 9339 | 2484 | 15.8 | 7.7/7.0 | 1.7 | 736/355 | 30.0 | 1829/324 | 3.5 | 14 | 82% | 9/60 |
| vales | wild | 4344 | 8121 | 3119 | 13.8 | 8.5/5.2 | 1.8 | 515/194 | 17.5 | 902/375 | 4.6 | 30 | 70% | 17/61 |
| vales | myr | 4320 | 9229 | 2596 | 16.1 | 12.0/3.5 | 2.3 | 483/503 | 35.0 | 2128/351 | 4.8 | 27 | 80% | 8/45 |

