# Balance run `bgwood-8a2bfff`

- Tested commit: `8a2bfff` (2026-12-03T21:56:52Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 39 | 33 | 0 | 54% (43-65) | 14.4 |
| crown vs wild | 72 | 34 | 38 | 0 | 47% (36-59) | 14.2 |
| wild vs myr | 72 | 41 | 30 | 1 | 58% (46-69) | 15.1 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 39 | 33 | 0 | 54% (43-65) | 14.4 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 15.4 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 14.6 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.6 |
| style balanced | 18 | 10 | 8 | 0 | 56% (34-75) | 14.7 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 14.8 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 14.1 |
| style warden | 18 | 14 | 4 | 0 | 78% (55-91) | 13.7 |
| crown in seat 0 | 36 | 23 | 13 | 0 | 64% (48-78) | 14.3 |
| crown in seat 1 | 36 | 16 | 20 | 0 | 44% (30-60) | 14.4 |
| < 14 min | 32 | 20 | 12 | 0 | 62% (45-77) | 12.4 |
| 14-20 min | 36 | 18 | 18 | 0 | 50% (34-66) | 15.6 |
| >= 20 min | 4 | 1 | 3 | 0 | 25% (5-70) | 22.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3648 | 9033 | 2419 | 15.1 | 9.9/4.3 | 2.0 | 288/421 | 28.7 | 1816/284 | 3.9 | 10 | 85% | 6/53 |
| highland | myr | 3673 | 9138 | 2391 | 15.5 | 9.4/5.5 | 1.9 | 578/344 | 27.1 | 1660/290 | 3.8 | 12 | 85% | 7/47 |
| river | crown | 3829 | 9283 | 2454 | 15.4 | 7.4/7.0 | 1.6 | 493/424 | 28.1 | 1792/292 | 3.5 | 14 | 89% | 6/53 |
| river | myr | 3782 | 9288 | 2495 | 15.6 | 8.7/5.5 | 1.8 | 642/371 | 22.3 | 1376/215 | 3.6 | 14 | 87% | 7/54 |
| vales | crown | 4650 | 9825 | 2483 | 14.4 | 10.0/3.9 | 2.0 | 424/451 | 29.4 | 1863/297 | 4.0 | 27 | 72% | 12/53 |
| vales | myr | 4651 | 9670 | 2611 | 14.5 | 9.0/4.8 | 1.8 | 650/438 | 27.1 | 1655/294 | 3.9 | 26 | 82% | 7/56 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 34 | 38 | 0 | 47% (36-59) | 14.2 |
| map highland | 24 | 8 | 16 | 0 | 33% (18-53) | 15.6 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.3 |
| map vales | 24 | 15 | 9 | 0 | 62% (43-79) | 13.1 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 14.6 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 13.8 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 13.1 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 15.6 |
| crown in seat 0 | 36 | 20 | 16 | 0 | 56% (40-70) | 14.2 |
| crown in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.3 |
| < 14 min | 35 | 21 | 14 | 0 | 60% (44-74) | 12.7 |
| 14-20 min | 33 | 12 | 21 | 0 | 36% (22-53) | 15.9 |
| >= 20 min | 4 | 1 | 3 | 0 | 25% (5-70) | 21.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3636 | 8616 | 2323 | 15.8 | 10.3/4.7 | 2.0 | 334/476 | 18.4 | 1183/187 | 4.3 | 15 | 91% | 5/53 |
| highland | wild | 3547 | 7590 | 2774 | 16.2 | 9.8/6.3 | 2.0 | 847/73 | 32.3 | 1664/679 | 4.1 | 17 | 89% | 2/47 |
| river | crown | 3864 | 9233 | 2461 | 15.8 | 7.2/7.5 | 1.5 | 328/428 | 28.1 | 1784/291 | 3.4 | 14 | 84% | 8/57 |
| river | wild | 3542 | 7989 | 2837 | 16.2 | 9.9/6.1 | 2.0 | 1178/95 | 24.5 | 1280/507 | 3.5 | 14 | 83% | 7/60 |
| vales | crown | 4320 | 9204 | 2489 | 14.9 | 10.7/3.4 | 2.0 | 447/518 | 33.3 | 2080/316 | 4.6 | 30 | 78% | 7/46 |
| vales | wild | 4323 | 8135 | 3114 | 15.0 | 10.5/4.5 | 2.1 | 488/139 | 23.3 | 1197/492 | 5.0 | 27 | 78% | 10/54 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 41 | 30 | 1 | 58% (46-69) | 15.1 |
| map highland | 24 | 17 | 7 | 0 | 71% (51-85) | 15.8 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 15.2 |
| map vales | 24 | 9 | 14 | 1 | 39% (22-59) | 14.1 |
| style balanced | 18 | 12 | 6 | 0 | 67% (44-84) | 15.3 |
| style expander | 18 | 11 | 7 | 0 | 61% (39-80) | 15.3 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 14.4 |
| style warden | 18 | 12 | 5 | 1 | 71% (47-87) | 15.6 |
| wild in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 15.1 |
| wild in seat 1 | 36 | 22 | 13 | 1 | 63% (46-77) | 15.1 |
| < 14 min | 24 | 12 | 12 | 0 | 50% (31-69) | 12.8 |
| 14-20 min | 43 | 28 | 15 | 0 | 65% (50-78) | 15.8 |
| >= 20 min | 5 | 1 | 3 | 1 | 25% (5-70) | 22.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3576 | 7690 | 2802 | 16.2 | 9.9/6.2 | 2.0 | 824/54 | 30.9 | 1594/652 | 3.9 | 17 | 86% | 2/49 |
| highland | myr | 3643 | 8627 | 2383 | 14.8 | 9.1/4.7 | 1.9 | 440/434 | 20.3 | 1263/220 | 4.1 | 15 | 80% | 10/54 |
| river | wild | 3540 | 7971 | 2868 | 16.0 | 9.7/6.2 | 2.0 | 1065/64 | 25.0 | 1303/527 | 3.6 | 14 | 85% | 6/54 |
| river | myr | 3777 | 9139 | 2535 | 15.7 | 7.7/6.8 | 1.6 | 636/434 | 21.3 | 1313/254 | 3.5 | 15 | 94% | 1/54 |
| vales | wild | 4342 | 8354 | 3120 | 14.9 | 9.6/5.2 | 2.0 | 666/105 | 22.6 | 1148/485 | 4.6 | 29 | 76% | 13/58 |
| vales | myr | 4321 | 9027 | 2685 | 15.3 | 11.0/3.8 | 2.1 | 414/572 | 29.5 | 1806/289 | 4.7 | 29 | 77% | 10/52 |

