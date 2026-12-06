# Balance run `abl-nobellow`

- Tested commit: `8b89cc6` (2026-12-06T18:44:27Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"bellow":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| wild vs myr | 72 | 33 | 39 | 0 | 46% (35-57) | 14.4 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 33 | 39 | 0 | 46% (35-57) | 14.4 |
| map highland | 24 | 14 | 10 | 0 | 58% (39-76) | 15.1 |
| map river | 24 | 10 | 14 | 0 | 42% (24-61) | 15.5 |
| map vales | 24 | 9 | 15 | 0 | 38% (21-57) | 13.9 |
| style balanced | 18 | 9 | 9 | 0 | 50% (29-71) | 14.3 |
| style expander | 18 | 11 | 7 | 0 | 61% (39-80) | 14.9 |
| style raider | 18 | 4 | 14 | 0 | 22% (9-45) | 13.4 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 15.6 |
| wild in seat 0 | 36 | 16 | 20 | 0 | 44% (30-60) | 14.2 |
| wild in seat 1 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.5 |
| < 14 min | 30 | 5 | 25 | 0 | 17% (7-34) | 12.6 |
| 14-20 min | 37 | 23 | 14 | 0 | 62% (46-76) | 16.1 |
| >= 20 min | 5 | 5 | 0 | 0 | 100% (57-100) | 21.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3571 | 7512 | 2758 | 15.8 | 9.7/6.0 | 2.0 | 699/65 | 24.7 | 1280/514 | 4.1 | 20 | 86% | 4/50 |
| highland | myr | 3656 | 8777 | 2389 | 15.6 | 9.7/4.9 | 2.0 | 475/374 | 24.5 | 1521/265 | 4.1 | 14 | 86% | 7/50 |
| river | wild | 3549 | 8078 | 2784 | 14.9 | 9.5/5.2 | 2.0 | 1157/57 | 18.3 | 950/384 | 3.5 | 14 | 82% | 8/56 |
| river | myr | 3782 | 9336 | 2476 | 15.7 | 7.7/6.8 | 1.7 | 759/351 | 31.0 | 1877/327 | 3.5 | 14 | 90% | 5/52 |
| vales | wild | 4344 | 8073 | 3126 | 13.4 | 8.9/4.4 | 1.9 | 528/183 | 21.1 | 1081/449 | 4.6 | 30 | 75% | 12/52 |
| vales | myr | 4320 | 9184 | 2610 | 16.0 | 11.4/4.1 | 2.2 | 394/503 | 29.8 | 1860/303 | 4.8 | 27 | 85% | 6/47 |

