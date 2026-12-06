# Balance run `r2-a`

- Tested commit: `d73a8c2` (2026-12-06T22:17:57Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"boarguard":{"hp":410},"guard":{"hp":480},"archer":{"attack":{"damage":16}}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 44 | 27 | 1 | 62% (50-72) | 15.1 |
| crown vs wild | 72 | 35 | 37 | 0 | 49% (37-60) | 14.5 |
| wild vs myr | 72 | 34 | 38 | 0 | 47% (36-59) | 14.7 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 44 | 27 | 1 | 62% (50-72) | 15.1 |
| map highland | 24 | 13 | 10 | 1 | 57% (37-74) | 16.1 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 14.5 |
| map vales | 24 | 16 | 8 | 0 | 67% (47-82) | 14.7 |
| style balanced | 18 | 9 | 9 | 0 | 50% (29-71) | 14.7 |
| style expander | 18 | 9 | 9 | 0 | 50% (29-71) | 15.8 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 15.6 |
| style warden | 18 | 16 | 1 | 1 | 94% (73-99) | 14.3 |
| crown in seat 0 | 36 | 23 | 12 | 1 | 66% (49-79) | 15.9 |
| crown in seat 1 | 36 | 21 | 15 | 0 | 58% (42-73) | 14.5 |
| < 14 min | 26 | 16 | 10 | 0 | 62% (43-78) | 12.9 |
| 14-20 min | 39 | 25 | 14 | 0 | 64% (48-77) | 16.4 |
| >= 20 min | 7 | 3 | 3 | 1 | 50% (19-81) | 20.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3670 | 9102 | 2459 | 15.8 | 10.1/4.7 | 2.0 | 283/483 | 28.0 | 1761/274 | 3.8 | 10 | 90% | 5/48 |
| highland | myr | 3655 | 9166 | 2469 | 15.7 | 9.4/5.4 | 1.9 | 474/396 | 27.7 | 1699/302 | 3.9 | 10 | 91% | 4/47 |
| river | crown | 3826 | 9251 | 2499 | 16.3 | 7.6/7.5 | 1.6 | 477/464 | 30.9 | 1955/319 | 3.5 | 14 | 89% | 6/56 |
| river | myr | 3776 | 9307 | 2506 | 15.9 | 8.6/6.0 | 1.7 | 773/418 | 21.8 | 1348/224 | 3.6 | 14 | 86% | 8/56 |
| vales | crown | 4650 | 9841 | 2525 | 15.8 | 11.5/3.9 | 2.1 | 350/486 | 34.5 | 2153/339 | 4.0 | 27 | 81% | 9/59 |
| vales | myr | 4651 | 9530 | 2688 | 16.0 | 10.6/4.8 | 2.0 | 694/564 | 25.0 | 1544/270 | 3.9 | 26 | 84% | 10/63 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 35 | 37 | 0 | 49% (37-60) | 14.5 |
| map highland | 24 | 8 | 16 | 0 | 33% (18-53) | 16.0 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.4 |
| map vales | 24 | 16 | 8 | 0 | 67% (47-82) | 13.6 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 15.5 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 15.0 |
| style raider | 18 | 9 | 9 | 0 | 50% (29-71) | 13.7 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 14.5 |
| crown in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.2 |
| crown in seat 1 | 36 | 18 | 18 | 0 | 50% (34-66) | 14.9 |
| < 14 min | 27 | 17 | 10 | 0 | 63% (44-78) | 13.0 |
| 14-20 min | 43 | 17 | 26 | 0 | 40% (26-54) | 15.7 |
| >= 20 min | 2 | 1 | 1 | 0 | 50% (9-91) | 20.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3634 | 8495 | 2373 | 15.8 | 10.0/5.0 | 2.1 | 209/464 | 18.4 | 1167/184 | 4.4 | 16 | 85% | 10/65 |
| highland | wild | 3557 | 7554 | 2676 | 16.0 | 9.6/6.3 | 2.0 | 596/46 | 35.3 | 1803/663 | 4.1 | 21 | 91% | 4/46 |
| river | crown | 3875 | 8781 | 2632 | 15.0 | 7.2/6.6 | 1.5 | 396/647 | 25.7 | 1620/261 | 3.4 | 14 | 83% | 11/63 |
| river | wild | 3560 | 8149 | 2790 | 16.1 | 9.9/6.0 | 2.0 | 988/37 | 23.2 | 1215/443 | 3.5 | 14 | 88% | 5/57 |
| vales | crown | 4320 | 8850 | 2521 | 13.5 | 9.0/3.4 | 1.8 | 242/561 | 29.5 | 1831/280 | 4.6 | 28 | 69% | 12/58 |
| vales | wild | 4336 | 8240 | 3163 | 15.0 | 9.9/5.1 | 2.1 | 439/251 | 24.0 | 1241/454 | 4.7 | 27 | 79% | 13/61 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 34 | 38 | 0 | 47% (36-59) | 14.7 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.8 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.7 |
| map vales | 24 | 12 | 12 | 0 | 50% (31-69) | 13.1 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.1 |
| style expander | 18 | 11 | 7 | 0 | 61% (39-80) | 14.9 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 14.2 |
| style warden | 18 | 10 | 8 | 0 | 56% (34-75) | 15.0 |
| wild in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 15.1 |
| wild in seat 1 | 36 | 15 | 21 | 0 | 42% (27-58) | 14.3 |
| < 14 min | 26 | 11 | 15 | 0 | 42% (26-61) | 12.2 |
| 14-20 min | 43 | 23 | 20 | 0 | 53% (39-67) | 16.0 |
| >= 20 min | 3 | 0 | 3 | 0 | 0% (0-56) | 22.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3569 | 7595 | 2698 | 16.4 | 10.0/6.3 | 2.2 | 591/49 | 28.7 | 1480/540 | 4.1 | 20 | 84% | 6/49 |
| highland | myr | 3668 | 8851 | 2378 | 16.1 | 10.2/4.8 | 2.2 | 410/362 | 25.7 | 1563/283 | 4.2 | 13 | 96% | 2/47 |
| river | wild | 3580 | 8161 | 2745 | 16.3 | 10.0/6.1 | 2.1 | 1059/48 | 24.9 | 1274/470 | 3.5 | 14 | 89% | 5/56 |
| river | myr | 3784 | 9195 | 2491 | 14.7 | 7.8/5.8 | 1.7 | 678/368 | 22.5 | 1383/241 | 3.5 | 14 | 83% | 10/58 |
| vales | wild | 4350 | 8490 | 3013 | 14.8 | 9.1/5.6 | 2.0 | 684/129 | 29.0 | 1487/548 | 4.3 | 29 | 79% | 9/52 |
| vales | myr | 4320 | 9065 | 2549 | 14.4 | 11.0/3.0 | 2.1 | 371/549 | 29.6 | 1826/280 | 4.8 | 28 | 77% | 10/48 |

