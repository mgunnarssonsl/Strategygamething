# Balance run `crownwood-761930a`

- Tested commit: `761930a` (2026-12-03T21:49:12Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 45 | 25 | 2 | 64% (53-74) | 14.7 |
| crown vs wild | 72 | 34 | 38 | 0 | 47% (36-59) | 14.2 |
| wild vs myr | 72 | 40 | 32 | 0 | 56% (44-66) | 14.8 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 45 | 25 | 2 | 64% (53-74) | 14.7 |
| map highland | 24 | 17 | 7 | 0 | 71% (51-85) | 15.7 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 14.5 |
| map vales | 24 | 14 | 8 | 2 | 64% (43-80) | 13.6 |
| style balanced | 18 | 11 | 5 | 2 | 69% (44-86) | 15.9 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 16.1 |
| style raider | 18 | 11 | 7 | 0 | 61% (39-80) | 14.3 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 13.0 |
| crown in seat 0 | 36 | 21 | 14 | 1 | 60% (44-74) | 14.5 |
| crown in seat 1 | 36 | 24 | 11 | 1 | 69% (52-81) | 14.7 |
| < 14 min | 27 | 18 | 9 | 0 | 67% (48-81) | 12.8 |
| 14-20 min | 37 | 24 | 13 | 0 | 65% (49-78) | 15.8 |
| >= 20 min | 8 | 3 | 3 | 2 | 50% (19-81) | 22.3 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3648 | 9075 | 2444 | 16.0 | 10.1/4.9 | 2.0 | 349/438 | 29.9 | 1896/299 | 3.9 | 10 | 94% | 3/47 |
| highland | myr | 3661 | 9061 | 2290 | 14.8 | 9.3/4.7 | 1.9 | 308/579 | 21.2 | 1371/169 | 3.8 | 10 | 89% | 5/45 |
| river | crown | 3813 | 9335 | 2485 | 16.2 | 8.0/6.9 | 1.7 | 486/434 | 29.7 | 1879/309 | 3.5 | 14 | 85% | 8/59 |
| river | myr | 3759 | 9316 | 2393 | 16.2 | 8.8/6.5 | 1.8 | 509/635 | 21.5 | 1403/160 | 3.6 | 14 | 92% | 3/49 |
| vales | crown | 4655 | 9744 | 2502 | 15.9 | 11.6/3.9 | 2.2 | 338/434 | 31.6 | 1988/313 | 3.9 | 26 | 85% | 8/52 |
| vales | myr | 4632 | 9454 | 2508 | 12.5 | 9.0/2.6 | 1.8 | 420/617 | 25.5 | 1646/221 | 3.6 | 26 | 71% | 17/62 |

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
| all | 72 | 40 | 32 | 0 | 56% (44-66) | 14.8 |
| map highland | 24 | 17 | 7 | 0 | 71% (51-85) | 15.7 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 15.0 |
| map vales | 24 | 12 | 12 | 0 | 50% (31-69) | 13.1 |
| style balanced | 18 | 11 | 7 | 0 | 61% (39-80) | 15.0 |
| style expander | 18 | 9 | 9 | 0 | 50% (29-71) | 14.0 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 13.4 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 15.1 |
| wild in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 14.9 |
| wild in seat 1 | 36 | 21 | 15 | 0 | 58% (42-73) | 14.7 |
| < 14 min | 31 | 16 | 15 | 0 | 52% (35-68) | 12.3 |
| 14-20 min | 35 | 20 | 15 | 0 | 57% (41-72) | 16.1 |
| >= 20 min | 6 | 4 | 2 | 0 | 67% (30-90) | 20.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3578 | 7610 | 2784 | 15.6 | 9.1/6.2 | 2.0 | 815/67 | 32.4 | 1675/679 | 3.9 | 18 | 84% | 2/51 |
| highland | myr | 3646 | 8773 | 2197 | 14.8 | 9.5/4.6 | 1.9 | 319/575 | 20.6 | 1347/167 | 4.0 | 13 | 90% | 5/48 |
| river | wild | 3535 | 8015 | 2841 | 15.9 | 9.5/6.3 | 2.0 | 1083/58 | 21.9 | 1125/462 | 3.5 | 14 | 89% | 6/56 |
| river | myr | 3768 | 9238 | 2310 | 16.0 | 8.6/6.3 | 1.8 | 456/590 | 28.7 | 1848/214 | 3.5 | 14 | 90% | 5/52 |
| vales | wild | 4325 | 8241 | 3132 | 16.0 | 10.3/5.6 | 2.2 | 498/142 | 34.4 | 1753/729 | 4.8 | 28 | 71% | 16/62 |
| vales | myr | 4320 | 8657 | 2528 | 10.5 | 8.0/1.7 | 1.7 | 354/782 | 18.3 | 1178/142 | 4.7 | 28 | 85% | 7/47 |

