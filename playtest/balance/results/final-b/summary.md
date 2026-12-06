# Balance run `final-b`

- Tested commit: `b33eaf7` (2026-12-06T22:27:46Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `12,13,14`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 36 | 36 | 0 | 50% (39-61) | 14.9 |
| crown vs wild | 72 | 33 | 39 | 0 | 46% (35-57) | 14.5 |
| wild vs myr | 72 | 39 | 33 | 0 | 54% (43-65) | 14.4 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 36 | 36 | 0 | 50% (39-61) | 14.9 |
| map highland | 24 | 14 | 10 | 0 | 58% (39-76) | 15.4 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 14.4 |
| map vales | 24 | 8 | 16 | 0 | 33% (18-53) | 14.1 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.2 |
| style expander | 18 | 12 | 6 | 0 | 67% (44-84) | 15.1 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 14.7 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 14.2 |
| crown in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 14.8 |
| crown in seat 1 | 36 | 17 | 19 | 0 | 47% (32-63) | 15.0 |
| < 14 min | 25 | 13 | 12 | 0 | 52% (33-70) | 12.5 |
| 14-20 min | 44 | 22 | 22 | 0 | 50% (36-64) | 15.4 |
| >= 20 min | 3 | 1 | 2 | 0 | 33% (6-79) | 21.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3617 | 9002 | 2448 | 15.9 | 10.2/4.4 | 2.1 | 340/483 | 28.1 | 1767/270 | 4.0 | 14 | 87% | 7/52 |
| highland | myr | 3625 | 8975 | 2457 | 15.8 | 9.7/4.9 | 2.0 | 596/405 | 23.0 | 1409/252 | 3.9 | 14 | 84% | 9/56 |
| river | crown | 3790 | 9330 | 2423 | 15.9 | 8.4/6.4 | 1.7 | 523/391 | 28.5 | 1805/294 | 3.6 | 15 | 85% | 7/55 |
| river | myr | 3753 | 9292 | 2447 | 15.6 | 7.8/6.4 | 1.6 | 721/333 | 24.1 | 1484/240 | 3.6 | 15 | 94% | 2/51 |
| vales | crown | 4517 | 9162 | 2593 | 13.0 | 9.6/2.9 | 2.0 | 364/612 | 21.2 | 1331/211 | 4.2 | 30 | 68% | 18/59 |
| vales | myr | 4417 | 9226 | 2687 | 15.7 | 12.1/3.0 | 2.3 | 506/666 | 33.0 | 2021/341 | 4.5 | 31 | 89% | 5/47 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 33 | 39 | 0 | 46% (35-57) | 14.5 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 16.0 |
| map river | 24 | 13 | 11 | 0 | 54% (35-72) | 15.3 |
| map vales | 24 | 9 | 15 | 0 | 38% (21-57) | 13.6 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 15.4 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 16.2 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 13.6 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 14.3 |
| crown in seat 0 | 36 | 15 | 21 | 0 | 42% (27-58) | 14.5 |
| crown in seat 1 | 36 | 18 | 18 | 0 | 50% (34-66) | 14.5 |
| < 14 min | 30 | 18 | 12 | 0 | 60% (42-75) | 12.5 |
| 14-20 min | 35 | 11 | 24 | 0 | 31% (19-48) | 15.9 |
| >= 20 min | 7 | 4 | 3 | 0 | 57% (25-84) | 22.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3630 | 8670 | 2374 | 16.0 | 10.3/4.4 | 2.1 | 417/475 | 23.0 | 1450/225 | 4.3 | 14 | 87% | 7/63 |
| highland | wild | 3555 | 7702 | 2678 | 15.5 | 9.0/6.2 | 1.9 | 875/85 | 32.5 | 1664/610 | 4.1 | 15 | 93% | 4/55 |
| river | crown | 3845 | 8935 | 2527 | 15.2 | 8.0/6.1 | 1.7 | 346/537 | 29.1 | 1845/300 | 3.5 | 15 | 84% | 8/56 |
| river | wild | 3585 | 8136 | 2792 | 16.5 | 9.3/7.1 | 2.0 | 901/51 | 23.0 | 1191/436 | 3.5 | 15 | 86% | 6/57 |
| vales | crown | 4320 | 8861 | 2702 | 13.8 | 10.0/3.0 | 2.0 | 195/704 | 25.0 | 1582/244 | 4.7 | 26 | 69% | 12/61 |
| vales | wild | 4341 | 8502 | 3103 | 15.7 | 10.3/5.3 | 2.1 | 645/175 | 33.5 | 1700/630 | 4.6 | 33 | 80% | 8/50 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 39 | 33 | 0 | 54% (43-65) | 14.4 |
| map highland | 24 | 12 | 12 | 0 | 50% (31-69) | 14.8 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 16.4 |
| map vales | 24 | 13 | 11 | 0 | 54% (35-72) | 13.6 |
| style balanced | 18 | 12 | 6 | 0 | 67% (44-84) | 17.0 |
| style expander | 18 | 13 | 5 | 0 | 72% (49-88) | 15.2 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 13.1 |
| style warden | 18 | 8 | 10 | 0 | 44% (25-66) | 14.6 |
| wild in seat 0 | 36 | 18 | 18 | 0 | 50% (34-66) | 14.6 |
| wild in seat 1 | 36 | 21 | 15 | 0 | 58% (42-73) | 14.3 |
| < 14 min | 32 | 13 | 19 | 0 | 41% (26-58) | 12.3 |
| 14-20 min | 32 | 21 | 11 | 0 | 66% (48-80) | 16.1 |
| >= 20 min | 8 | 5 | 3 | 0 | 62% (31-86) | 24.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3542 | 7746 | 2702 | 15.7 | 9.8/5.8 | 2.0 | 926/95 | 29.0 | 1486/545 | 4.2 | 15 | 82% | 7/56 |
| highland | myr | 3620 | 8827 | 2384 | 14.7 | 9.8/3.7 | 2.0 | 531/337 | 21.6 | 1331/229 | 4.1 | 14 | 96% | 2/53 |
| river | wild | 3593 | 8125 | 2798 | 15.9 | 9.3/6.4 | 2.0 | 982/54 | 25.2 | 1303/476 | 3.4 | 15 | 95% | 2/56 |
| river | myr | 3776 | 9311 | 2454 | 15.5 | 7.9/6.3 | 1.7 | 666/334 | 27.8 | 1698/308 | 3.5 | 15 | 83% | 8/58 |
| vales | wild | 4341 | 8658 | 3009 | 15.5 | 10.0/5.4 | 2.1 | 764/112 | 27.6 | 1421/523 | 4.4 | 31 | 88% | 3/41 |
| vales | myr | 4320 | 9017 | 2714 | 13.1 | 9.3/3.2 | 1.9 | 448/557 | 26.6 | 1643/265 | 4.6 | 26 | 72% | 11/46 |

