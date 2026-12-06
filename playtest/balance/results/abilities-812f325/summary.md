# Balance run `abilities-812f325`

- Tested commit: `812f325` (2026-12-06T18:34:41Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 24 | 47 | 1 | 34% (24-45) | 14.6 |
| crown vs wild | 72 | 34 | 38 | 0 | 47% (36-59) | 14.8 |
| wild vs myr | 72 | 27 | 44 | 1 | 38% (28-50) | 14.3 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 24 | 47 | 1 | 34% (24-45) | 14.6 |
| map highland | 24 | 8 | 16 | 0 | 33% (18-53) | 15.7 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.9 |
| map vales | 24 | 7 | 16 | 1 | 30% (16-51) | 13.1 |
| style balanced | 18 | 3 | 14 | 1 | 18% (6-41) | 15.2 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 15.6 |
| style raider | 18 | 3 | 15 | 0 | 17% (6-39) | 12.3 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 14.1 |
| crown in seat 0 | 36 | 10 | 25 | 1 | 29% (16-45) | 14.6 |
| crown in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.6 |
| < 14 min | 31 | 8 | 23 | 0 | 26% (14-43) | 12.1 |
| 14-20 min | 34 | 12 | 22 | 0 | 35% (21-52) | 15.9 |
| >= 20 min | 7 | 4 | 2 | 1 | 67% (30-90) | 22.2 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3652 | 8940 | 2353 | 14.3 | 9.4/4.2 | 2.0 | 282/453 | 22.3 | 1397/216 | 3.9 | 10 | 95% | 2/44 |
| highland | myr | 3665 | 9225 | 2477 | 16.2 | 10.1/5.2 | 2.0 | 569/378 | 31.6 | 1945/359 | 3.8 | 11 | 98% | 0/44 |
| river | crown | 3826 | 9211 | 2481 | 15.4 | 7.6/6.7 | 1.6 | 433/464 | 23.6 | 1492/248 | 3.5 | 14 | 87% | 6/53 |
| river | myr | 3776 | 9363 | 2462 | 16.1 | 8.2/6.9 | 1.7 | 795/332 | 28.4 | 1743/292 | 3.6 | 14 | 94% | 3/49 |
| vales | crown | 4650 | 9812 | 2483 | 13.7 | 9.7/3.4 | 2.0 | 288/469 | 23.5 | 1482/238 | 3.9 | 27 | 76% | 11/50 |
| vales | myr | 4652 | 9800 | 2637 | 16.2 | 11.3/4.3 | 2.1 | 740/429 | 35.7 | 2199/373 | 3.9 | 27 | 84% | 6/51 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 34 | 38 | 0 | 47% (36-59) | 14.8 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 16.4 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 15.7 |
| map vales | 24 | 14 | 10 | 0 | 58% (39-76) | 13.3 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.6 |
| style expander | 18 | 7 | 11 | 0 | 39% (20-61) | 14.3 |
| style raider | 18 | 8 | 10 | 0 | 44% (25-66) | 15.6 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 13.7 |
| crown in seat 0 | 36 | 20 | 16 | 0 | 56% (40-70) | 14.4 |
| crown in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 15.2 |
| < 14 min | 31 | 20 | 11 | 0 | 65% (47-79) | 13.1 |
| 14-20 min | 38 | 13 | 25 | 0 | 34% (21-50) | 16.5 |
| >= 20 min | 3 | 1 | 2 | 0 | 33% (6-79) | 21.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3646 | 8588 | 2316 | 16.2 | 11.2/4.2 | 2.4 | 275/447 | 22.0 | 1378/212 | 4.4 | 15 | 90% | 5/50 |
| highland | wild | 3548 | 7556 | 2748 | 16.0 | 9.6/6.3 | 2.0 | 824/60 | 29.1 | 1510/597 | 4.1 | 20 | 81% | 6/54 |
| river | crown | 3876 | 9047 | 2538 | 15.3 | 6.7/7.3 | 1.3 | 298/542 | 31.3 | 1962/316 | 3.4 | 14 | 82% | 9/60 |
| river | wild | 3541 | 8008 | 2848 | 16.2 | 9.7/6.3 | 2.1 | 1082/67 | 22.7 | 1167/481 | 3.6 | 14 | 86% | 5/59 |
| vales | crown | 4320 | 8711 | 2633 | 13.4 | 9.6/2.8 | 2.0 | 273/683 | 29.9 | 1880/288 | 4.6 | 27 | 76% | 9/54 |
| vales | wild | 4322 | 8309 | 3097 | 16.2 | 11.0/5.2 | 2.2 | 652/132 | 23.4 | 1209/494 | 4.7 | 27 | 84% | 8/55 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 27 | 44 | 1 | 38% (28-50) | 14.3 |
| map highland | 24 | 10 | 13 | 1 | 43% (26-63) | 15.4 |
| map river | 24 | 8 | 16 | 0 | 33% (18-53) | 14.3 |
| map vales | 24 | 9 | 15 | 0 | 38% (21-57) | 12.9 |
| style balanced | 18 | 10 | 8 | 0 | 56% (34-75) | 14.0 |
| style expander | 18 | 7 | 11 | 0 | 39% (20-61) | 12.9 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 14.5 |
| style warden | 18 | 4 | 13 | 1 | 24% (10-47) | 15.5 |
| wild in seat 0 | 36 | 13 | 22 | 1 | 37% (23-54) | 13.6 |
| wild in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.8 |
| < 14 min | 33 | 9 | 24 | 0 | 27% (15-44) | 12.5 |
| 14-20 min | 38 | 18 | 20 | 0 | 47% (32-63) | 15.7 |
| >= 20 min | 1 | 0 | 0 | 1 | - | 35.0 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3567 | 7528 | 2719 | 14.9 | 8.8/6.1 | 1.9 | 764/55 | 21.1 | 1100/436 | 4.0 | 20 | 74% | 13/53 |
| highland | myr | 3642 | 8776 | 2426 | 16.1 | 9.4/5.6 | 1.9 | 504/421 | 24.9 | 1544/272 | 4.2 | 14 | 86% | 7/50 |
| river | wild | 3546 | 8082 | 2811 | 15.1 | 9.3/5.5 | 2.0 | 1110/51 | 16.8 | 886/352 | 3.5 | 14 | 84% | 6/56 |
| river | myr | 3788 | 9294 | 2506 | 15.2 | 7.8/6.5 | 1.7 | 721/331 | 30.7 | 1875/339 | 3.5 | 14 | 76% | 13/59 |
| vales | wild | 4346 | 8297 | 3163 | 14.9 | 8.8/6.0 | 1.9 | 680/150 | 21.1 | 1086/453 | 4.6 | 30 | 61% | 21/61 |
| vales | myr | 4320 | 9181 | 2600 | 14.9 | 11.0/3.0 | 2.1 | 460/489 | 28.5 | 1741/267 | 4.7 | 27 | 73% | 12/49 |

