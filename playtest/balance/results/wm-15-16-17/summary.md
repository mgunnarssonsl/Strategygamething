# Balance run `wm-15-16-17`

- Tested commit: `edebd73` (2026-12-06T19:15:48Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `15,16,17`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| wild vs myr | 72 | 25 | 47 | 0 | 35% (25-46) | 14.9 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 25 | 47 | 0 | 35% (25-46) | 14.9 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 17.1 |
| map river | 24 | 8 | 16 | 0 | 33% (18-53) | 14.4 |
| map vales | 24 | 6 | 18 | 0 | 25% (12-45) | 13.2 |
| style balanced | 18 | 5 | 13 | 0 | 28% (12-51) | 16.0 |
| style expander | 18 | 7 | 11 | 0 | 39% (20-61) | 16.4 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 14.5 |
| style warden | 18 | 3 | 15 | 0 | 17% (6-39) | 14.3 |
| wild in seat 0 | 36 | 11 | 25 | 0 | 31% (18-47) | 16.4 |
| wild in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 13.6 |
| < 14 min | 28 | 6 | 22 | 0 | 21% (10-40) | 12.7 |
| 14-20 min | 38 | 17 | 21 | 0 | 45% (30-60) | 16.7 |
| >= 20 min | 6 | 2 | 4 | 0 | 33% (10-70) | 20.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3609 | 7884 | 2920 | 16.2 | 9.9/6.0 | 2.1 | 1003/119 | 28.9 | 1490/604 | 3.8 | 16 | 87% | 8/62 |
| highland | myr | 3616 | 8760 | 2380 | 16.3 | 10.4/4.7 | 2.1 | 511/362 | 21.9 | 1359/226 | 4.2 | 16 | 92% | 4/60 |
| river | wild | 3632 | 8205 | 2887 | 15.5 | 9.5/5.9 | 2.1 | 1126/61 | 17.8 | 946/369 | 3.4 | 14 | 88% | 3/56 |
| river | myr | 3753 | 9259 | 2509 | 15.2 | 8.4/5.8 | 1.8 | 743/380 | 27.8 | 1697/296 | 3.6 | 14 | 92% | 4/51 |
| vales | wild | 4340 | 8326 | 3126 | 13.7 | 9.5/4.1 | 2.0 | 588/152 | 21.5 | 1113/452 | 4.6 | 31 | 69% | 16/55 |
| vales | myr | 4322 | 9012 | 2753 | 15.0 | 10.4/4.0 | 2.0 | 522/596 | 34.7 | 2130/361 | 4.6 | 28 | 79% | 9/52 |

