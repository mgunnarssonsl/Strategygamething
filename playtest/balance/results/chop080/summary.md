# Balance run `chop080`

- Tested commit: `eb0cc13` (2026-12-06T18:59:17Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"tender":{"chopSeconds":0.8}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 21 | 50 | 1 | 30% (20-41) | 14.5 |
| wild vs myr | 72 | 40 | 32 | 0 | 56% (44-66) | 14.2 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 21 | 50 | 1 | 30% (20-41) | 14.5 |
| map highland | 24 | 4 | 19 | 1 | 17% (7-37) | 14.6 |
| map river | 24 | 6 | 18 | 0 | 25% (12-45) | 14.5 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.3 |
| style balanced | 18 | 3 | 15 | 0 | 17% (6-39) | 14.5 |
| style expander | 18 | 3 | 15 | 0 | 17% (6-39) | 15.8 |
| style raider | 18 | 4 | 14 | 0 | 22% (9-45) | 12.7 |
| style warden | 18 | 11 | 6 | 1 | 65% (41-83) | 15.5 |
| crown in seat 0 | 36 | 11 | 25 | 0 | 31% (18-47) | 15.1 |
| crown in seat 1 | 36 | 10 | 25 | 1 | 29% (16-45) | 13.5 |
| < 14 min | 32 | 8 | 24 | 0 | 25% (13-42) | 12.7 |
| 14-20 min | 35 | 13 | 22 | 0 | 37% (23-54) | 15.8 |
| >= 20 min | 5 | 0 | 4 | 1 | 0% (0-49) | 23.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3648 | 8685 | 2361 | 14.8 | 9.0/4.8 | 1.9 | 244/461 | 20.8 | 1316/208 | 4.2 | 14 | 83% | 9/52 |
| highland | wild | 3596 | 7828 | 3148 | 16.7 | 10.0/6.5 | 2.1 | 528/164 | 34.7 | 1797/733 | 3.8 | 19 | 85% | 5/48 |
| river | crown | 3862 | 8878 | 2647 | 15.7 | 6.8/7.6 | 1.4 | 418/679 | 21.2 | 1351/220 | 3.4 | 14 | 88% | 7/57 |
| river | wild | 3711 | 8478 | 3109 | 17.0 | 10.2/6.5 | 2.2 | 908/29 | 30.2 | 1545/627 | 3.3 | 14 | 95% | 1/55 |
| vales | crown | 4320 | 8699 | 2629 | 12.2 | 8.6/2.8 | 1.8 | 261/691 | 24.5 | 1526/235 | 4.6 | 26 | 74% | 12/57 |
| vales | wild | 4347 | 8526 | 3537 | 15.4 | 11.4/4.0 | 2.2 | 488/292 | 33.5 | 1707/719 | 4.5 | 26 | 76% | 10/50 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 40 | 32 | 0 | 56% (44-66) | 14.2 |
| map highland | 24 | 17 | 7 | 0 | 71% (51-85) | 16.2 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.7 |
| map vales | 24 | 12 | 12 | 0 | 50% (31-69) | 13.6 |
| style balanced | 18 | 9 | 9 | 0 | 50% (29-71) | 13.4 |
| style expander | 18 | 11 | 7 | 0 | 61% (39-80) | 14.5 |
| style raider | 18 | 11 | 7 | 0 | 61% (39-80) | 15.2 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 14.0 |
| wild in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 13.9 |
| wild in seat 1 | 36 | 23 | 13 | 0 | 64% (48-78) | 14.5 |
| < 14 min | 33 | 16 | 17 | 0 | 48% (33-65) | 12.4 |
| 14-20 min | 33 | 22 | 11 | 0 | 67% (50-80) | 15.9 |
| >= 20 min | 6 | 2 | 4 | 0 | 33% (10-70) | 21.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3628 | 8048 | 3134 | 17.0 | 10.6/6.1 | 2.2 | 612/96 | 31.9 | 1662/684 | 3.7 | 17 | 85% | 3/47 |
| highland | myr | 3650 | 8844 | 2390 | 14.5 | 9.1/4.6 | 1.9 | 491/368 | 21.5 | 1322/243 | 4.0 | 12 | 83% | 8/47 |
| river | wild | 3705 | 8418 | 3122 | 15.8 | 9.3/6.2 | 2.1 | 809/49 | 23.5 | 1225/499 | 3.3 | 14 | 85% | 4/55 |
| river | myr | 3792 | 9196 | 2500 | 14.8 | 7.5/6.3 | 1.7 | 702/382 | 25.9 | 1579/278 | 3.5 | 14 | 84% | 9/57 |
| vales | wild | 4365 | 8680 | 3413 | 15.2 | 10.6/4.5 | 2.1 | 494/193 | 26.2 | 1352/551 | 4.2 | 29 | 83% | 5/48 |
| vales | myr | 4321 | 9067 | 2571 | 14.6 | 10.4/3.7 | 2.0 | 402/505 | 29.2 | 1769/292 | 4.7 | 27 | 72% | 11/53 |

