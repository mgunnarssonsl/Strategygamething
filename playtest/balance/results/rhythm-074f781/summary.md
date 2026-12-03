# Balance run `rhythm-074f781`

- Tested commit: `074f781` (2026-12-03T09:10:29Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 46 | 25 | 1 | 65% (53-75) | 15.5 |
| crown vs wild | 72 | 30 | 42 | 0 | 42% (31-53) | 15.1 |
| wild vs myr | 72 | 40 | 32 | 0 | 56% (44-66) | 15.9 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 46 | 25 | 1 | 65% (53-75) | 15.5 |
| map highland | 24 | 12 | 12 | 0 | 50% (31-69) | 16.8 |
| map river | 24 | 19 | 5 | 0 | 79% (60-91) | 15.6 |
| map vales | 24 | 15 | 8 | 1 | 65% (45-81) | 14.9 |
| style balanced | 18 | 13 | 4 | 1 | 76% (53-90) | 15.5 |
| style expander | 18 | 9 | 9 | 0 | 50% (29-71) | 17.5 |
| style raider | 18 | 13 | 5 | 0 | 72% (49-88) | 15.7 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 14.9 |
| crown in seat 0 | 36 | 25 | 10 | 1 | 71% (55-84) | 15.8 |
| crown in seat 1 | 36 | 21 | 15 | 0 | 58% (42-73) | 15.5 |
| < 14 min | 17 | 12 | 5 | 0 | 71% (47-87) | 13.3 |
| 14-20 min | 45 | 30 | 15 | 0 | 67% (52-79) | 15.9 |
| >= 20 min | 10 | 4 | 5 | 1 | 44% (19-73) | 20.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3667 | 9089 | 2067 | 14.5 | 9.2/4.2 | 1.9 | 666/558 | 21.9 | 1503/115 | 3.9 | 10 | 92% | 4/51 |
| highland | myr | 3635 | 9073 | 2156 | 14.1 | 9.2/3.9 | 1.9 | 961/463 | 22.8 | 1491/196 | 3.9 | 10 | 92% | 3/51 |
| river | crown | 3831 | 9342 | 2177 | 15.8 | 8.2/6.1 | 1.7 | 659/580 | 29.8 | 2055/184 | 3.5 | 14 | 93% | 1/55 |
| river | myr | 3768 | 9259 | 2257 | 14.9 | 8.7/4.8 | 1.8 | 1224/489 | 16.0 | 1055/167 | 3.6 | 14 | 85% | 9/59 |
| vales | crown | 4682 | 9734 | 2501 | 13.9 | 9.4/3.5 | 1.8 | 355/675 | 29.5 | 2037/211 | 3.4 | 25 | 78% | 13/60 |
| vales | myr | 4592 | 10003 | 2411 | 14.4 | 10.1/3.2 | 2.0 | 848/393 | 24.6 | 1602/239 | 3.5 | 25 | 78% | 13/64 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 30 | 42 | 0 | 42% (31-53) | 15.1 |
| map highland | 24 | 10 | 14 | 0 | 42% (24-61) | 16.8 |
| map river | 24 | 13 | 11 | 0 | 54% (35-72) | 15.2 |
| map vales | 24 | 7 | 17 | 0 | 29% (15-49) | 13.7 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.7 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 15.7 |
| style raider | 18 | 4 | 14 | 0 | 22% (9-45) | 14.9 |
| style warden | 18 | 14 | 4 | 0 | 78% (55-91) | 14.9 |
| crown in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 15.1 |
| crown in seat 1 | 36 | 13 | 23 | 0 | 36% (22-52) | 15.1 |
| < 14 min | 24 | 11 | 13 | 0 | 46% (28-65) | 12.8 |
| 14-20 min | 44 | 18 | 26 | 0 | 41% (28-56) | 16.5 |
| >= 20 min | 4 | 1 | 3 | 0 | 25% (5-70) | 21.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3664 | 9052 | 2034 | 13.7 | 9.5/3.1 | 1.9 | 642/549 | 23.0 | 1572/112 | 3.9 | 10 | 96% | 2/49 |
| highland | wild | 3564 | 8117 | 2718 | 16.4 | 10.0/6.4 | 2.1 | 1565/71 | 23.6 | 1241/506 | 3.8 | 11 | 89% | 5/55 |
| river | crown | 3830 | 9273 | 2102 | 15.2 | 8.7/5.1 | 1.7 | 613/532 | 29.3 | 2008/143 | 3.5 | 14 | 79% | 12/63 |
| river | wild | 3553 | 8202 | 2692 | 16.8 | 10.3/6.4 | 2.1 | 1740/68 | 18.2 | 979/377 | 3.5 | 14 | 90% | 5/60 |
| vales | crown | 4320 | 8690 | 2482 | 10.8 | 8.1/2.0 | 1.8 | 208/1035 | 17.5 | 1191/91 | 4.7 | 27 | 73% | 15/56 |
| vales | wild | 4322 | 8395 | 3159 | 17.0 | 12.2/4.8 | 2.4 | 710/143 | 39.7 | 2051/846 | 5.1 | 28 | 79% | 9/58 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 40 | 32 | 0 | 56% (44-66) | 15.9 |
| map highland | 24 | 18 | 6 | 0 | 75% (55-88) | 18.4 |
| map river | 24 | 8 | 16 | 0 | 33% (18-53) | 15.1 |
| map vales | 24 | 14 | 10 | 0 | 58% (39-76) | 14.1 |
| style balanced | 18 | 11 | 7 | 0 | 61% (39-80) | 16.7 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 14.8 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 15.3 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 16.0 |
| wild in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 15.9 |
| wild in seat 1 | 36 | 21 | 15 | 0 | 58% (42-73) | 15.9 |
| < 14 min | 22 | 11 | 11 | 0 | 50% (31-69) | 12.6 |
| 14-20 min | 44 | 24 | 20 | 0 | 55% (40-68) | 16.7 |
| >= 20 min | 6 | 5 | 1 | 0 | 83% (44-97) | 20.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3587 | 8215 | 2736 | 16.8 | 10.8/6.0 | 2.2 | 1613/100 | 26.2 | 1367/555 | 3.7 | 10 | 96% | 2/52 |
| highland | myr | 3649 | 9094 | 2185 | 15.0 | 9.7/4.2 | 2.0 | 999/495 | 18.1 | 1176/169 | 3.8 | 10 | 98% | 1/50 |
| river | wild | 3554 | 8084 | 2714 | 15.3 | 8.7/6.4 | 1.9 | 1548/63 | 14.8 | 778/315 | 3.5 | 14 | 90% | 5/60 |
| river | myr | 3768 | 9332 | 2230 | 16.1 | 9.3/5.4 | 1.8 | 1306/458 | 28.7 | 1865/261 | 3.5 | 14 | 89% | 5/55 |
| vales | wild | 4331 | 8417 | 3104 | 16.7 | 11.5/5.1 | 2.2 | 815/125 | 35.8 | 1840/756 | 4.6 | 30 | 79% | 10/58 |
| vales | myr | 4320 | 8807 | 2515 | 11.2 | 8.7/1.8 | 1.8 | 412/682 | 20.7 | 1341/190 | 4.6 | 28 | 73% | 14/62 |

