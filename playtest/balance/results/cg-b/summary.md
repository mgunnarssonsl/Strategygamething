# Balance run `cg-b`

- Tested commit: `cb913fa` (2026-12-06T21:42:15Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95},"archer":{"cost":{"gold":110}},"guard":{"cost":{"gold":110}}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 22 | 49 | 1 | 31% (21-42) | 14.2 |
| crown vs wild | 72 | 33 | 37 | 2 | 47% (36-59) | 15.2 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 22 | 49 | 1 | 31% (21-42) | 14.2 |
| map highland | 24 | 7 | 16 | 1 | 30% (16-51) | 16.5 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 15.0 |
| map vales | 24 | 3 | 21 | 0 | 12% (4-31) | 12.2 |
| style balanced | 18 | 5 | 13 | 0 | 28% (12-51) | 15.6 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 15.3 |
| style raider | 18 | 3 | 15 | 0 | 17% (6-39) | 13.1 |
| style warden | 18 | 9 | 8 | 1 | 53% (31-74) | 14.5 |
| crown in seat 0 | 36 | 10 | 25 | 1 | 29% (16-45) | 14.4 |
| crown in seat 1 | 36 | 12 | 24 | 0 | 33% (20-50) | 14.1 |
| < 14 min | 33 | 6 | 27 | 0 | 18% (9-34) | 12.5 |
| 14-20 min | 34 | 14 | 20 | 0 | 41% (26-58) | 16.2 |
| >= 20 min | 5 | 2 | 2 | 1 | 50% (15-85) | 23.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3688 | 9053 | 2591 | 16.4 | 9.4/6.1 | 1.9 | 493/537 | 23.1 | 1383/236 | 3.8 | 14 | 89% | 6/55 |
| highland | myr | 3640 | 9061 | 2460 | 16.5 | 9.6/5.8 | 1.9 | 617/363 | 28.0 | 1730/311 | 3.8 | 16 | 94% | 3/52 |
| river | crown | 3812 | 9391 | 2510 | 16.2 | 7.1/8.3 | 1.5 | 572/423 | 26.5 | 1571/270 | 3.6 | 14 | 92% | 3/52 |
| river | myr | 3754 | 9271 | 2566 | 15.9 | 8.8/6.0 | 1.8 | 891/469 | 24.2 | 1501/256 | 3.6 | 14 | 89% | 3/53 |
| vales | crown | 4560 | 8886 | 2531 | 8.2 | 5.5/2.0 | 1.2 | 255/544 | 10.4 | 629/111 | 4.2 | 26 | 61% | 19/54 |
| vales | myr | 4617 | 10058 | 2617 | 16.9 | 12.3/4.0 | 2.3 | 888/449 | 47.8 | 2957/473 | 3.9 | 25 | 95% | 0/40 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 33 | 37 | 2 | 47% (36-59) | 15.2 |
| map highland | 24 | 11 | 11 | 2 | 50% (31-69) | 16.4 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.8 |
| map vales | 24 | 13 | 11 | 0 | 54% (35-72) | 13.9 |
| style balanced | 18 | 6 | 11 | 1 | 35% (17-59) | 15.6 |
| style expander | 18 | 7 | 11 | 0 | 39% (20-61) | 15.2 |
| style raider | 18 | 8 | 10 | 0 | 44% (25-66) | 14.1 |
| style warden | 18 | 12 | 5 | 1 | 71% (47-87) | 15.3 |
| crown in seat 0 | 36 | 19 | 16 | 1 | 54% (38-70) | 15.3 |
| crown in seat 1 | 36 | 14 | 21 | 1 | 40% (26-56) | 15.1 |
| < 14 min | 22 | 11 | 11 | 0 | 50% (31-69) | 12.6 |
| 14-20 min | 45 | 21 | 24 | 0 | 47% (33-61) | 15.8 |
| >= 20 min | 5 | 1 | 2 | 2 | 33% (6-79) | 23.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3664 | 8938 | 2438 | 16.5 | 9.6/5.8 | 2.0 | 379/396 | 27.0 | 1589/267 | 4.1 | 16 | 86% | 8/63 |
| highland | wild | 3594 | 7715 | 2717 | 15.1 | 8.2/6.5 | 1.8 | 741/116 | 28.8 | 1481/509 | 3.9 | 18 | 83% | 10/64 |
| river | crown | 3788 | 9293 | 2463 | 15.7 | 8.3/6.1 | 1.7 | 469/366 | 28.7 | 1713/294 | 3.6 | 14 | 88% | 4/51 |
| river | wild | 3613 | 8203 | 2807 | 16.8 | 10.3/6.4 | 2.2 | 854/53 | 23.5 | 1228/422 | 3.5 | 14 | 95% | 2/55 |
| vales | crown | 4322 | 9078 | 2622 | 13.8 | 10.0/3.1 | 2.0 | 319/490 | 23.0 | 1374/225 | 4.8 | 27 | 81% | 9/59 |
| vales | wild | 4344 | 8423 | 3056 | 15.5 | 10.1/5.2 | 2.1 | 536/179 | 34.5 | 1769/620 | 4.1 | 29 | 76% | 11/59 |

