# Balance run `briar-cafe802`

- Tested commit: `cafe802` (2026-12-02T18:46:42Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 33 | 39 | 0 | 46% (35-57) | 14.9 |
| wild vs myr | 72 | 36 | 36 | 0 | 50% (39-61) | 14.8 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 33 | 39 | 0 | 46% (35-57) | 14.9 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.7 |
| map river | 24 | 17 | 7 | 0 | 71% (51-85) | 15.7 |
| map vales | 24 | 5 | 19 | 0 | 21% (9-40) | 12.9 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 14.4 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 15.6 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 15.4 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 15.0 |
| crown in seat 0 | 36 | 20 | 16 | 0 | 56% (40-70) | 15.2 |
| crown in seat 1 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.4 |
| < 14 min | 26 | 13 | 13 | 0 | 50% (32-68) | 12.3 |
| 14-20 min | 43 | 20 | 23 | 0 | 47% (33-61) | 15.9 |
| >= 20 min | 3 | 0 | 3 | 0 | 0% (0-56) | 21.0 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3664 | 9099 | 2041 | 14.6 | 9.9/3.6 | 2.0 | 707/521 | 24.1 | 1660/122 | 3.9 | 10 | 96% | 2/49 |
| highland | wild | 3566 | 8159 | 2736 | 16.2 | 10.0/6.1 | 2.1 | 1584/81 | 22.6 | 1185/470 | 3.8 | 11 | 85% | 7/54 |
| river | crown | 3830 | 9251 | 2101 | 15.2 | 8.3/5.6 | 1.6 | 586/545 | 30.5 | 2081/146 | 3.5 | 14 | 81% | 11/59 |
| river | wild | 3553 | 8170 | 2699 | 16.2 | 9.8/6.2 | 2.0 | 1663/64 | 14.0 | 759/290 | 3.5 | 14 | 85% | 7/61 |
| vales | crown | 4320 | 8604 | 2500 | 10.3 | 7.4/2.0 | 1.7 | 153/1048 | 15.0 | 1038/85 | 4.7 | 27 | 73% | 11/55 |
| vales | wild | 4320 | 8392 | 3151 | 16.8 | 12.2/4.6 | 2.4 | 704/132 | 40.5 | 2086/867 | 5.1 | 28 | 86% | 5/51 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 36 | 36 | 0 | 50% (39-61) | 14.8 |
| map highland | 24 | 15 | 9 | 0 | 62% (43-79) | 16.6 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.2 |
| map vales | 24 | 12 | 12 | 0 | 50% (31-69) | 13.3 |
| style balanced | 18 | 10 | 8 | 0 | 56% (34-75) | 16.1 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 14.9 |
| style raider | 18 | 13 | 5 | 0 | 72% (49-88) | 14.3 |
| style warden | 18 | 5 | 13 | 0 | 28% (12-51) | 14.0 |
| wild in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.9 |
| wild in seat 1 | 36 | 19 | 17 | 0 | 53% (37-68) | 14.2 |
| < 14 min | 28 | 12 | 16 | 0 | 43% (27-61) | 12.6 |
| 14-20 min | 39 | 21 | 18 | 0 | 54% (39-68) | 16.0 |
| >= 20 min | 5 | 3 | 2 | 0 | 60% (23-88) | 21.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3588 | 8237 | 2715 | 16.9 | 10.9/6.0 | 2.2 | 1638/67 | 25.0 | 1328/532 | 3.7 | 10 | 83% | 7/53 |
| highland | myr | 3649 | 9141 | 2178 | 14.8 | 9.9/3.8 | 2.0 | 1084/493 | 19.4 | 1271/174 | 3.8 | 10 | 94% | 3/49 |
| river | wild | 3555 | 8083 | 2734 | 15.8 | 9.4/6.1 | 1.9 | 1630/91 | 13.6 | 721/283 | 3.5 | 14 | 81% | 8/64 |
| river | myr | 3767 | 9246 | 2267 | 15.7 | 8.1/6.4 | 1.6 | 1283/518 | 31.3 | 2006/275 | 3.5 | 14 | 90% | 5/58 |
| vales | wild | 4331 | 8373 | 3143 | 16.3 | 11.2/5.1 | 2.2 | 806/160 | 33.9 | 1730/713 | 4.6 | 31 | 70% | 15/61 |
| vales | myr | 4320 | 8718 | 2513 | 10.8 | 8.0/2.0 | 1.7 | 396/680 | 19.6 | 1222/205 | 4.6 | 28 | 71% | 17/59 |

