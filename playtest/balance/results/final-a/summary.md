# Balance run `final-a`

- Tested commit: `b33eaf7` (2026-12-06T22:27:46Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `9,10,11`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 41 | 31 | 0 | 57% (45-68) | 14.7 |
| crown vs wild | 72 | 36 | 35 | 1 | 51% (39-62) | 14.5 |
| wild vs myr | 72 | 40 | 31 | 1 | 56% (45-67) | 14.7 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 41 | 31 | 0 | 57% (45-68) | 14.7 |
| map highland | 24 | 12 | 12 | 0 | 50% (31-69) | 15.4 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 13.9 |
| map vales | 24 | 15 | 9 | 0 | 62% (43-79) | 13.2 |
| style balanced | 18 | 10 | 8 | 0 | 56% (34-75) | 14.8 |
| style expander | 18 | 7 | 11 | 0 | 39% (20-61) | 15.4 |
| style raider | 18 | 9 | 9 | 0 | 50% (29-71) | 13.9 |
| style warden | 18 | 15 | 3 | 0 | 83% (61-94) | 14.4 |
| crown in seat 0 | 36 | 25 | 11 | 0 | 69% (53-82) | 14.6 |
| crown in seat 1 | 36 | 16 | 20 | 0 | 44% (30-60) | 14.8 |
| < 14 min | 32 | 19 | 13 | 0 | 59% (42-74) | 12.8 |
| 14-20 min | 34 | 19 | 15 | 0 | 56% (39-71) | 16.1 |
| >= 20 min | 6 | 3 | 3 | 0 | 50% (19-81) | 21.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3628 | 9011 | 2442 | 16.0 | 9.4/5.1 | 2.0 | 328/433 | 26.3 | 1665/263 | 4.0 | 14 | 78% | 11/58 |
| highland | myr | 3638 | 9050 | 2396 | 15.5 | 9.5/5.2 | 1.9 | 588/303 | 24.3 | 1512/276 | 3.9 | 14 | 86% | 5/58 |
| river | crown | 3794 | 9319 | 2459 | 16.1 | 8.7/6.0 | 1.8 | 458/425 | 30.2 | 1910/310 | 3.5 | 14 | 85% | 6/55 |
| river | myr | 3765 | 9375 | 2491 | 15.8 | 7.5/7.2 | 1.6 | 719/364 | 21.1 | 1302/207 | 3.6 | 14 | 88% | 4/50 |
| vales | crown | 4492 | 9502 | 2486 | 16.2 | 11.8/3.9 | 2.1 | 325/510 | 28.7 | 1794/279 | 4.5 | 26 | 82% | 6/56 |
| vales | myr | 4572 | 9554 | 2600 | 14.9 | 10.5/3.8 | 1.9 | 649/478 | 24.6 | 1502/292 | 4.2 | 26 | 82% | 9/57 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 36 | 35 | 1 | 51% (39-62) | 14.5 |
| map highland | 24 | 12 | 12 | 0 | 50% (31-69) | 15.3 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.7 |
| map vales | 24 | 15 | 8 | 1 | 65% (45-81) | 12.2 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 14.6 |
| style expander | 18 | 4 | 13 | 1 | 24% (10-47) | 15.7 |
| style raider | 18 | 12 | 6 | 0 | 67% (44-84) | 12.9 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 14.8 |
| crown in seat 0 | 36 | 16 | 19 | 1 | 46% (30-62) | 14.8 |
| crown in seat 1 | 36 | 20 | 16 | 0 | 56% (40-70) | 14.3 |
| < 14 min | 31 | 18 | 13 | 0 | 58% (41-74) | 12.1 |
| 14-20 min | 36 | 17 | 19 | 0 | 47% (32-63) | 16.1 |
| >= 20 min | 5 | 1 | 3 | 1 | 25% (5-70) | 21.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3611 | 8724 | 2382 | 15.6 | 10.0/4.2 | 2.1 | 322/436 | 24.4 | 1532/238 | 4.2 | 15 | 89% | 6/56 |
| highland | wild | 3562 | 7746 | 2732 | 16.2 | 10.1/5.8 | 2.1 | 914/75 | 31.2 | 1613/585 | 4.0 | 16 | 86% | 6/57 |
| river | crown | 3852 | 9006 | 2572 | 15.5 | 7.8/6.5 | 1.6 | 432/574 | 29.8 | 1884/303 | 3.5 | 14 | 73% | 16/62 |
| river | wild | 3565 | 8096 | 2793 | 16.1 | 9.5/6.4 | 2.0 | 1017/41 | 21.3 | 1116/403 | 3.5 | 14 | 93% | 3/57 |
| vales | crown | 4322 | 8852 | 2507 | 12.7 | 9.2/2.8 | 1.8 | 304/611 | 30.2 | 1870/288 | 4.8 | 27 | 90% | 2/40 |
| vales | wild | 4345 | 8297 | 2956 | 15.4 | 9.4/5.9 | 2.0 | 603/124 | 30.5 | 1553/572 | 4.3 | 27 | 79% | 8/52 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 40 | 31 | 1 | 56% (45-67) | 14.7 |
| map highland | 24 | 18 | 6 | 0 | 75% (55-88) | 15.4 |
| map river | 24 | 11 | 12 | 1 | 48% (29-67) | 14.8 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.6 |
| style balanced | 18 | 12 | 6 | 0 | 67% (44-84) | 15.4 |
| style expander | 18 | 12 | 6 | 0 | 67% (44-84) | 15.3 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 13.1 |
| style warden | 18 | 6 | 11 | 1 | 35% (17-59) | 14.9 |
| wild in seat 0 | 36 | 20 | 16 | 0 | 56% (40-70) | 14.9 |
| wild in seat 1 | 36 | 20 | 15 | 1 | 57% (41-72) | 14.4 |
| < 14 min | 30 | 15 | 15 | 0 | 50% (33-67) | 13.0 |
| 14-20 min | 33 | 22 | 11 | 0 | 67% (50-80) | 15.4 |
| >= 20 min | 9 | 3 | 5 | 1 | 38% (14-69) | 21.2 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3567 | 7819 | 2662 | 16.0 | 9.9/6.1 | 2.0 | 959/62 | 31.2 | 1607/590 | 4.0 | 18 | 89% | 4/54 |
| highland | myr | 3618 | 8530 | 2422 | 15.3 | 9.4/4.7 | 2.0 | 393/393 | 16.4 | 1010/178 | 4.3 | 16 | 83% | 9/64 |
| river | wild | 3587 | 8133 | 2746 | 16.2 | 9.7/6.4 | 2.0 | 1119/70 | 23.2 | 1208/437 | 3.5 | 14 | 93% | 3/55 |
| river | myr | 3782 | 9224 | 2546 | 15.0 | 8.1/5.6 | 1.8 | 669/404 | 22.3 | 1368/239 | 3.5 | 14 | 73% | 17/62 |
| vales | wild | 4340 | 8204 | 2964 | 15.8 | 10.7/5.1 | 2.3 | 493/133 | 25.0 | 1282/470 | 4.8 | 27 | 90% | 5/49 |
| vales | myr | 4324 | 8925 | 2601 | 12.5 | 8.7/3.3 | 1.8 | 469/535 | 25.9 | 1597/266 | 4.6 | 26 | 72% | 13/53 |

