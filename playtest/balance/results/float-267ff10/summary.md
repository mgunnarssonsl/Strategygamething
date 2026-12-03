# Balance run `float-267ff10`

- Tested commit: `267ff10` (2026-12-03T21:26:57Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 32 | 38 | 2 | 46% (35-57) | 14.9 |
| crown vs wild | 72 | 23 | 49 | 0 | 32% (22-43) | 14.7 |
| wild vs myr | 72 | 39 | 33 | 0 | 54% (43-65) | 14.7 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 32 | 38 | 2 | 46% (35-57) | 14.9 |
| map highland | 24 | 11 | 12 | 1 | 48% (29-67) | 16.9 |
| map river | 24 | 13 | 10 | 1 | 57% (37-74) | 15.2 |
| map vales | 24 | 8 | 16 | 0 | 33% (18-53) | 13.4 |
| style balanced | 18 | 9 | 8 | 1 | 53% (31-74) | 15.1 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 15.3 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 14.4 |
| style warden | 18 | 8 | 9 | 1 | 47% (26-69) | 16.0 |
| crown in seat 0 | 36 | 12 | 23 | 1 | 34% (21-51) | 14.9 |
| crown in seat 1 | 36 | 20 | 15 | 1 | 57% (41-72) | 15.0 |
| < 14 min | 26 | 12 | 14 | 0 | 46% (29-65) | 13.1 |
| 14-20 min | 36 | 17 | 19 | 0 | 47% (32-63) | 15.8 |
| >= 20 min | 10 | 3 | 5 | 2 | 38% (14-69) | 23.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3667 | 9027 | 2057 | 15.0 | 9.0/4.8 | 1.8 | 166/596 | 26.6 | 1811/125 | 3.9 | 10 | 92% | 4/51 |
| highland | myr | 3635 | 9052 | 2221 | 15.0 | 9.2/4.9 | 1.9 | 310/522 | 25.6 | 1657/202 | 3.9 | 10 | 85% | 8/52 |
| river | crown | 3831 | 9293 | 2197 | 15.9 | 7.7/7.1 | 1.5 | 198/726 | 28.5 | 1930/153 | 3.5 | 14 | 98% | 1/51 |
| river | myr | 3768 | 9289 | 2334 | 15.8 | 8.5/6.3 | 1.8 | 551/598 | 21.6 | 1407/180 | 3.6 | 14 | 92% | 3/48 |
| vales | crown | 4665 | 9591 | 2571 | 13.9 | 8.5/4.6 | 1.7 | 302/1006 | 23.9 | 1631/142 | 3.4 | 25 | 80% | 9/51 |
| vales | myr | 4557 | 9673 | 2460 | 14.5 | 9.7/4.2 | 1.9 | 457/721 | 32.6 | 2094/212 | 3.8 | 27 | 70% | 12/56 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 23 | 49 | 0 | 32% (22-43) | 14.7 |
| map highland | 24 | 5 | 19 | 0 | 21% (9-40) | 15.0 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.3 |
| map vales | 24 | 9 | 15 | 0 | 38% (21-57) | 15.8 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.2 |
| style expander | 18 | 2 | 16 | 0 | 11% (3-33) | 14.9 |
| style raider | 18 | 9 | 9 | 0 | 50% (29-71) | 13.8 |
| style warden | 18 | 5 | 13 | 0 | 28% (12-51) | 15.4 |
| crown in seat 0 | 36 | 12 | 24 | 0 | 33% (20-50) | 14.6 |
| crown in seat 1 | 36 | 11 | 25 | 0 | 31% (18-47) | 14.7 |
| < 14 min | 25 | 7 | 18 | 0 | 28% (14-48) | 12.3 |
| 14-20 min | 44 | 14 | 30 | 0 | 32% (20-47) | 15.7 |
| >= 20 min | 3 | 2 | 1 | 0 | 67% (21-94) | 21.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3662 | 8807 | 2022 | 15.2 | 9.8/4.7 | 2.0 | 183/589 | 18.8 | 1290/90 | 4.1 | 12 | 85% | 8/52 |
| highland | wild | 3545 | 7571 | 2797 | 16.0 | 9.2/6.7 | 1.9 | 908/90 | 33.5 | 1743/709 | 4.0 | 19 | 89% | 3/46 |
| river | crown | 3830 | 9174 | 2102 | 14.4 | 7.2/6.1 | 1.5 | 196/605 | 20.0 | 1382/103 | 3.5 | 14 | 79% | 12/61 |
| river | wild | 3545 | 8050 | 2822 | 15.6 | 9.6/6.0 | 2.0 | 1273/43 | 29.0 | 1502/613 | 3.5 | 14 | 87% | 3/55 |
| vales | crown | 4320 | 8746 | 2511 | 11.6 | 9.0/1.9 | 1.9 | 223/1050 | 21.7 | 1481/111 | 4.7 | 26 | 85% | 7/53 |
| vales | wild | 4322 | 8381 | 3172 | 17.3 | 11.9/5.3 | 2.4 | 480/114 | 37.0 | 1878/784 | 5.2 | 28 | 79% | 13/63 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 39 | 33 | 0 | 54% (43-65) | 14.7 |
| map highland | 24 | 15 | 9 | 0 | 62% (43-79) | 15.7 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 15.0 |
| map vales | 24 | 12 | 12 | 0 | 50% (31-69) | 12.7 |
| style balanced | 18 | 11 | 7 | 0 | 61% (39-80) | 14.9 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 14.4 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 13.3 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 15.1 |
| wild in seat 0 | 36 | 20 | 16 | 0 | 56% (40-70) | 14.7 |
| wild in seat 1 | 36 | 19 | 17 | 0 | 53% (37-68) | 14.7 |
| < 14 min | 30 | 16 | 14 | 0 | 53% (36-70) | 12.3 |
| 14-20 min | 37 | 21 | 16 | 0 | 57% (41-71) | 16.2 |
| >= 20 min | 5 | 2 | 3 | 0 | 40% (12-77) | 20.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3578 | 7605 | 2787 | 15.5 | 9.1/6.2 | 2.0 | 794/62 | 32.6 | 1686/685 | 3.9 | 18 | 82% | 4/50 |
| highland | myr | 3646 | 8773 | 2197 | 14.8 | 9.5/4.5 | 1.9 | 320/575 | 20.5 | 1341/167 | 4.0 | 13 | 90% | 5/48 |
| river | wild | 3535 | 8015 | 2841 | 15.8 | 9.5/6.2 | 2.0 | 1066/56 | 22.2 | 1147/471 | 3.5 | 14 | 91% | 5/55 |
| river | myr | 3768 | 9238 | 2303 | 16.0 | 8.6/6.3 | 1.8 | 453/587 | 29.0 | 1865/220 | 3.5 | 14 | 89% | 5/53 |
| vales | wild | 4325 | 8255 | 3125 | 16.0 | 10.2/5.6 | 2.2 | 512/134 | 34.6 | 1761/732 | 4.8 | 28 | 69% | 17/62 |
| vales | myr | 4320 | 8658 | 2527 | 10.5 | 8.0/1.6 | 1.7 | 366/778 | 18.6 | 1205/144 | 4.7 | 28 | 83% | 7/47 |

