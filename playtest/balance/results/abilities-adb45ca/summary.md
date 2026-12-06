# Balance run `abilities-adb45ca`

- Tested commit: `80117c3` (2026-12-06T18:39:53Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 33 | 37 | 2 | 47% (36-59) | 14.4 |
| crown vs wild | 72 | 42 | 30 | 0 | 58% (47-69) | 14.0 |
| wild vs myr | 72 | 26 | 46 | 0 | 36% (26-48) | 14.5 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 33 | 37 | 2 | 47% (36-59) | 14.4 |
| map highland | 24 | 7 | 16 | 1 | 30% (16-51) | 15.0 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 15.2 |
| map vales | 24 | 12 | 11 | 1 | 52% (33-71) | 14.1 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 14.4 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 16.0 |
| style raider | 18 | 8 | 10 | 0 | 44% (25-66) | 13.9 |
| style warden | 18 | 13 | 3 | 2 | 81% (57-93) | 14.1 |
| crown in seat 0 | 36 | 18 | 18 | 0 | 50% (34-66) | 14.1 |
| crown in seat 1 | 36 | 15 | 19 | 2 | 44% (29-61) | 15.1 |
| < 14 min | 29 | 13 | 16 | 0 | 45% (28-62) | 12.8 |
| 14-20 min | 37 | 18 | 19 | 0 | 49% (33-64) | 15.9 |
| >= 20 min | 6 | 2 | 2 | 2 | 50% (15-85) | 20.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3652 | 9049 | 2413 | 15.5 | 10.1/4.5 | 2.1 | 272/441 | 24.8 | 1563/247 | 3.9 | 10 | 96% | 2/46 |
| highland | myr | 3660 | 9220 | 2496 | 16.2 | 9.9/5.4 | 2.0 | 562/384 | 32.1 | 1963/343 | 3.8 | 10 | 90% | 5/49 |
| river | crown | 3826 | 9304 | 2450 | 15.5 | 7.8/6.6 | 1.7 | 472/409 | 24.2 | 1537/253 | 3.5 | 14 | 91% | 5/53 |
| river | myr | 3777 | 9376 | 2468 | 16.2 | 8.2/6.9 | 1.7 | 841/354 | 26.0 | 1601/282 | 3.6 | 14 | 88% | 6/56 |
| vales | crown | 4649 | 9580 | 2531 | 14.4 | 8.9/4.8 | 1.8 | 290/483 | 26.8 | 1691/271 | 4.0 | 27 | 74% | 13/62 |
| vales | myr | 4650 | 9766 | 2624 | 16.1 | 10.6/5.0 | 2.0 | 808/456 | 26.6 | 1629/304 | 3.9 | 27 | 72% | 16/57 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 42 | 30 | 0 | 58% (47-69) | 14.0 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.5 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 14.8 |
| map vales | 24 | 16 | 8 | 0 | 67% (47-82) | 12.9 |
| style balanced | 18 | 12 | 6 | 0 | 67% (44-84) | 14.8 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 15.6 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 13.6 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 13.7 |
| crown in seat 0 | 36 | 23 | 13 | 0 | 64% (48-78) | 14.0 |
| crown in seat 1 | 36 | 19 | 17 | 0 | 53% (37-68) | 14.1 |
| < 14 min | 36 | 23 | 13 | 0 | 64% (48-78) | 12.5 |
| 14-20 min | 31 | 17 | 14 | 0 | 55% (38-71) | 15.9 |
| >= 20 min | 5 | 2 | 3 | 0 | 40% (12-77) | 21.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3646 | 8518 | 2344 | 15.5 | 10.0/4.6 | 2.1 | 244/472 | 23.2 | 1459/226 | 4.4 | 15 | 78% | 11/58 |
| highland | wild | 3549 | 7547 | 2756 | 16.0 | 9.6/6.2 | 2.0 | 813/71 | 28.5 | 1478/589 | 4.1 | 20 | 79% | 8/52 |
| river | crown | 3876 | 9024 | 2548 | 15.3 | 6.6/7.7 | 1.3 | 279/540 | 32.0 | 2012/324 | 3.4 | 14 | 81% | 10/59 |
| river | wild | 3541 | 7985 | 2859 | 16.2 | 9.4/6.5 | 2.0 | 1087/68 | 22.3 | 1157/467 | 3.6 | 14 | 91% | 2/57 |
| vales | crown | 4320 | 8778 | 2593 | 13.7 | 9.5/3.1 | 2.0 | 280/644 | 30.0 | 1876/285 | 4.6 | 27 | 74% | 10/53 |
| vales | wild | 4317 | 8289 | 3143 | 15.3 | 10.6/4.6 | 2.2 | 647/169 | 23.2 | 1188/487 | 4.7 | 27 | 76% | 11/54 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 26 | 46 | 0 | 36% (26-48) | 14.5 |
| map highland | 24 | 12 | 12 | 0 | 50% (31-69) | 15.7 |
| map river | 24 | 7 | 17 | 0 | 29% (15-49) | 14.6 |
| map vales | 24 | 7 | 17 | 0 | 29% (15-49) | 13.3 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 13.9 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 15.0 |
| style raider | 18 | 2 | 16 | 0 | 11% (3-33) | 13.1 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 15.4 |
| wild in seat 0 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.3 |
| wild in seat 1 | 36 | 12 | 24 | 0 | 33% (20-50) | 14.5 |
| < 14 min | 30 | 5 | 25 | 0 | 17% (7-34) | 12.1 |
| 14-20 min | 36 | 17 | 19 | 0 | 47% (32-63) | 15.4 |
| >= 20 min | 6 | 4 | 2 | 0 | 67% (30-90) | 21.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3571 | 7485 | 2762 | 15.6 | 9.5/5.9 | 2.0 | 659/73 | 24.7 | 1266/512 | 4.1 | 20 | 90% | 2/48 |
| highland | myr | 3656 | 8764 | 2377 | 15.5 | 9.7/5.0 | 2.0 | 529/366 | 25.3 | 1569/269 | 4.1 | 14 | 90% | 4/51 |
| river | wild | 3549 | 8040 | 2771 | 14.1 | 8.7/5.2 | 1.8 | 1116/41 | 17.7 | 914/375 | 3.5 | 14 | 83% | 7/52 |
| river | myr | 3782 | 9318 | 2484 | 15.5 | 7.5/7.0 | 1.7 | 752/362 | 30.0 | 1814/330 | 3.5 | 14 | 78% | 12/60 |
| vales | wild | 4344 | 7952 | 3077 | 12.2 | 8.0/4.0 | 1.7 | 485/183 | 20.1 | 1018/429 | 4.6 | 30 | 67% | 15/54 |
| vales | myr | 4320 | 9175 | 2602 | 14.9 | 10.9/3.2 | 2.2 | 394/495 | 36.3 | 2243/364 | 4.8 | 27 | 81% | 7/48 |

