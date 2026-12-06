# Balance run `abilities-5f04738`

- Tested commit: `5f04738` (2026-12-06T18:50:51Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 34 | 36 | 2 | 49% (37-60) | 14.8 |
| crown vs wild | 72 | 42 | 30 | 0 | 58% (47-69) | 14.0 |
| wild vs myr | 72 | 31 | 41 | 0 | 43% (32-55) | 14.4 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 34 | 36 | 2 | 49% (37-60) | 14.8 |
| map highland | 24 | 8 | 15 | 1 | 35% (19-55) | 15.2 |
| map river | 24 | 13 | 11 | 0 | 54% (35-72) | 15.1 |
| map vales | 24 | 13 | 10 | 1 | 57% (37-74) | 13.5 |
| style balanced | 18 | 6 | 11 | 1 | 35% (17-59) | 15.8 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 15.2 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 13.9 |
| style warden | 18 | 14 | 3 | 1 | 82% (59-94) | 13.5 |
| crown in seat 0 | 36 | 18 | 17 | 1 | 51% (36-67) | 14.0 |
| crown in seat 1 | 36 | 16 | 19 | 1 | 46% (30-62) | 14.9 |
| < 14 min | 30 | 12 | 18 | 0 | 40% (25-58) | 13.0 |
| 14-20 min | 36 | 18 | 18 | 0 | 50% (34-66) | 16.1 |
| >= 20 min | 6 | 4 | 0 | 2 | 100% (51-100) | 28.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3652 | 9036 | 2390 | 15.2 | 9.9/4.5 | 2.1 | 267/427 | 27.1 | 1700/268 | 3.9 | 10 | 89% | 4/47 |
| highland | myr | 3662 | 9225 | 2509 | 16.0 | 9.7/5.5 | 2.0 | 593/390 | 30.7 | 1882/325 | 3.8 | 10 | 92% | 3/49 |
| river | crown | 3826 | 9257 | 2483 | 15.8 | 7.4/7.2 | 1.5 | 457/452 | 24.2 | 1530/251 | 3.5 | 14 | 86% | 9/63 |
| river | myr | 3777 | 9352 | 2483 | 15.9 | 8.2/6.5 | 1.7 | 755/340 | 26.0 | 1599/280 | 3.6 | 14 | 92% | 4/53 |
| vales | crown | 4649 | 9653 | 2577 | 14.9 | 9.6/4.7 | 1.9 | 315/558 | 25.7 | 1609/258 | 4.0 | 27 | 80% | 9/56 |
| vales | myr | 4650 | 9793 | 2610 | 15.6 | 11.0/4.1 | 2.1 | 747/419 | 28.0 | 1733/310 | 3.9 | 27 | 79% | 9/56 |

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
| all | 72 | 31 | 41 | 0 | 43% (32-55) | 14.4 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 14.9 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.7 |
| map vales | 24 | 9 | 15 | 0 | 38% (21-57) | 13.3 |
| style balanced | 18 | 9 | 9 | 0 | 50% (29-71) | 14.3 |
| style expander | 18 | 11 | 7 | 0 | 61% (39-80) | 15.1 |
| style raider | 18 | 4 | 14 | 0 | 22% (9-45) | 12.7 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 14.9 |
| wild in seat 0 | 36 | 16 | 20 | 0 | 44% (30-60) | 14.4 |
| wild in seat 1 | 36 | 15 | 21 | 0 | 42% (27-58) | 14.4 |
| < 14 min | 32 | 8 | 24 | 0 | 25% (13-42) | 11.9 |
| 14-20 min | 39 | 23 | 16 | 0 | 59% (43-73) | 16.2 |
| >= 20 min | 1 | 0 | 1 | 0 | 0% (0-79) | 20.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3570 | 7510 | 2727 | 15.6 | 10.0/5.4 | 2.2 | 802/61 | 25.0 | 1302/520 | 4.1 | 20 | 82% | 6/49 |
| highland | myr | 3656 | 8737 | 2374 | 15.0 | 9.3/4.7 | 1.9 | 449/320 | 26.3 | 1613/283 | 4.1 | 14 | 81% | 9/54 |
| river | wild | 3549 | 8051 | 2807 | 14.9 | 9.0/5.6 | 1.9 | 1102/54 | 18.8 | 974/396 | 3.5 | 14 | 82% | 6/51 |
| river | myr | 3782 | 9337 | 2493 | 15.8 | 7.7/7.2 | 1.7 | 757/365 | 30.0 | 1848/333 | 3.5 | 14 | 86% | 5/51 |
| vales | wild | 4344 | 8110 | 3066 | 13.6 | 8.5/5.0 | 1.8 | 552/127 | 22.7 | 1159/481 | 4.6 | 30 | 69% | 15/54 |
| vales | myr | 4320 | 9027 | 2631 | 15.2 | 10.8/3.9 | 2.1 | 356/509 | 30.6 | 1889/300 | 4.8 | 27 | 77% | 12/53 |

