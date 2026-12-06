# Balance run `half-a`

- Tested commit: `17bcf7c` (2026-12-06T21:30:59Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 24 | 47 | 1 | 34% (24-45) | 14.5 |
| wild vs myr | 72 | 38 | 34 | 0 | 53% (41-64) | 14.3 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 24 | 47 | 1 | 34% (24-45) | 14.5 |
| map highland | 24 | 4 | 20 | 0 | 17% (7-36) | 15.5 |
| map river | 24 | 8 | 16 | 0 | 33% (18-53) | 14.8 |
| map vales | 24 | 12 | 11 | 1 | 52% (33-71) | 13.5 |
| style balanced | 18 | 3 | 15 | 0 | 17% (6-39) | 13.6 |
| style expander | 18 | 4 | 13 | 1 | 24% (10-47) | 15.5 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 15.1 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 15.0 |
| crown in seat 0 | 36 | 12 | 23 | 1 | 34% (21-51) | 15.2 |
| crown in seat 1 | 36 | 12 | 24 | 0 | 33% (20-50) | 13.5 |
| < 14 min | 33 | 8 | 25 | 0 | 24% (13-41) | 12.7 |
| 14-20 min | 36 | 15 | 21 | 0 | 42% (27-58) | 16.5 |
| >= 20 min | 3 | 1 | 1 | 1 | 50% (9-91) | 29.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3625 | 8350 | 2266 | 15.2 | 10.2/4.2 | 2.1 | 250/418 | 16.4 | 1033/161 | 4.5 | 17 | 81% | 11/58 |
| highland | wild | 3569 | 7625 | 2653 | 16.2 | 9.8/6.4 | 2.1 | 613/50 | 38.2 | 1958/678 | 4.1 | 20 | 90% | 1/48 |
| river | crown | 3875 | 8775 | 2605 | 14.2 | 6.7/6.3 | 1.3 | 383/590 | 21.7 | 1375/226 | 3.4 | 14 | 77% | 14/60 |
| river | wild | 3582 | 8184 | 2779 | 16.7 | 10.0/6.4 | 2.1 | 925/55 | 27.9 | 1433/494 | 3.5 | 14 | 96% | 1/53 |
| vales | crown | 4320 | 8804 | 2574 | 12.0 | 8.2/3.0 | 1.8 | 291/669 | 23.6 | 1479/228 | 4.6 | 27 | 73% | 9/56 |
| vales | wild | 4339 | 8541 | 3044 | 16.1 | 11.0/4.9 | 2.3 | 453/156 | 34.8 | 1790/626 | 4.5 | 27 | 84% | 6/55 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 38 | 34 | 0 | 53% (41-64) | 14.3 |
| map highland | 24 | 15 | 9 | 0 | 62% (43-79) | 14.6 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.5 |
| map vales | 24 | 12 | 12 | 0 | 50% (31-69) | 13.2 |
| style balanced | 18 | 11 | 7 | 0 | 61% (39-80) | 15.1 |
| style expander | 18 | 13 | 5 | 0 | 72% (49-88) | 14.1 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 13.6 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 14.6 |
| wild in seat 0 | 36 | 18 | 18 | 0 | 50% (34-66) | 14.3 |
| wild in seat 1 | 36 | 20 | 16 | 0 | 56% (40-70) | 14.4 |
| < 14 min | 32 | 13 | 19 | 0 | 41% (26-58) | 12.7 |
| 14-20 min | 36 | 22 | 14 | 0 | 61% (45-75) | 15.9 |
| >= 20 min | 4 | 3 | 1 | 0 | 75% (30-95) | 21.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3577 | 7523 | 2640 | 15.3 | 8.8/6.2 | 1.9 | 516/73 | 32.8 | 1669/579 | 4.1 | 20 | 86% | 4/51 |
| highland | myr | 3678 | 8900 | 2405 | 15.7 | 9.8/4.8 | 2.0 | 534/355 | 20.4 | 1278/232 | 4.1 | 13 | 83% | 7/54 |
| river | wild | 3589 | 8220 | 2745 | 16.3 | 10.0/6.3 | 2.1 | 916/36 | 21.8 | 1139/387 | 3.5 | 14 | 87% | 4/54 |
| river | myr | 3783 | 9308 | 2490 | 15.2 | 7.6/6.5 | 1.6 | 667/384 | 22.8 | 1414/248 | 3.5 | 14 | 89% | 6/53 |
| vales | wild | 4343 | 8484 | 3061 | 15.6 | 9.9/5.6 | 2.0 | 580/195 | 24.8 | 1275/444 | 4.7 | 28 | 74% | 11/57 |
| vales | myr | 4320 | 9180 | 2658 | 14.7 | 10.7/3.4 | 2.0 | 469/587 | 31.1 | 1914/300 | 4.7 | 28 | 88% | 5/48 |

