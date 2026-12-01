# Balance run `ai-096d24b`

- Tested commit: `096d24b` (2026-12-01T22:50:04Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 50 | 21 | 1 | 70% (59-80) | 15.4 |
| crown vs wild | 72 | 37 | 35 | 0 | 51% (40-63) | 15.2 |
| wild vs myr | 72 | 40 | 32 | 0 | 56% (44-66) | 15.4 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 50 | 21 | 1 | 70% (59-80) | 15.4 |
| map highland | 24 | 15 | 9 | 0 | 62% (43-79) | 16.0 |
| map river | 24 | 16 | 8 | 0 | 67% (47-82) | 16.0 |
| map vales | 24 | 19 | 4 | 1 | 83% (63-93) | 14.4 |
| style balanced | 18 | 10 | 8 | 0 | 56% (34-75) | 15.8 |
| style expander | 18 | 11 | 6 | 1 | 65% (41-83) | 17.4 |
| style raider | 18 | 12 | 6 | 0 | 67% (44-84) | 15.5 |
| style warden | 18 | 17 | 1 | 0 | 94% (74-99) | 14.5 |
| crown in seat 0 | 36 | 27 | 9 | 0 | 75% (59-86) | 15.6 |
| crown in seat 1 | 36 | 23 | 12 | 1 | 66% (49-79) | 15.1 |
| < 14 min | 20 | 19 | 1 | 0 | 95% (76-99) | 12.6 |
| 14-20 min | 44 | 27 | 17 | 0 | 61% (47-74) | 16.0 |
| >= 20 min | 8 | 4 | 3 | 1 | 57% (25-84) | 22.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3666 | 9092 | 2078 | 14.8 | 9.2/4.5 | 1.9 | 742/553 | 27.2 | 1868/146 | 3.9 | 10 | 94% | 3/51 |
| highland | myr | 3631 | 9016 | 2139 | 14.5 | 9.2/4.2 | 1.9 | 914/453 | 18.4 | 1204/160 | 3.9 | 10 | 83% | 9/54 |
| river | crown | 3829 | 9370 | 2180 | 15.4 | 8.3/5.6 | 1.7 | 849/603 | 26.6 | 1833/165 | 3.5 | 14 | 96% | 1/57 |
| river | myr | 3769 | 9284 | 2279 | 15.1 | 8.7/4.9 | 1.8 | 1150/469 | 18.6 | 1212/169 | 3.6 | 14 | 90% | 6/58 |
| vales | crown | 4675 | 9850 | 2456 | 14.0 | 10.2/3.0 | 1.9 | 379/595 | 33.1 | 2277/229 | 3.4 | 25 | 91% | 2/57 |
| vales | myr | 4591 | 9719 | 2500 | 13.8 | 8.5/4.2 | 1.7 | 532/436 | 25.7 | 1666/272 | 3.5 | 25 | 69% | 21/71 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 37 | 35 | 0 | 51% (40-63) | 15.2 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 16.1 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 15.0 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.2 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.4 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 15.6 |
| style raider | 18 | 11 | 7 | 0 | 61% (39-80) | 15.1 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 14.5 |
| crown in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 15.2 |
| crown in seat 1 | 36 | 20 | 16 | 0 | 56% (40-70) | 15.3 |
| < 14 min | 28 | 19 | 9 | 0 | 68% (49-82) | 12.6 |
| 14-20 min | 42 | 18 | 24 | 0 | 43% (29-58) | 16.0 |
| >= 20 min | 2 | 0 | 2 | 0 | 0% (0-66) | 22.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3662 | 9094 | 2042 | 14.2 | 9.6/3.2 | 2.0 | 679/567 | 23.7 | 1634/117 | 3.9 | 10 | 100% | 0/48 |
| highland | wild | 3580 | 8155 | 2732 | 16.3 | 10.0/6.2 | 2.0 | 1547/76 | 21.5 | 1111/452 | 3.7 | 10 | 87% | 6/55 |
| river | crown | 3830 | 9289 | 2103 | 15.0 | 8.3/5.3 | 1.7 | 682/580 | 29.7 | 2035/144 | 3.5 | 14 | 85% | 9/59 |
| river | wild | 3564 | 8144 | 2723 | 16.8 | 9.7/6.9 | 2.0 | 1492/68 | 15.1 | 805/320 | 3.5 | 14 | 86% | 8/63 |
| vales | crown | 4320 | 8845 | 2511 | 11.4 | 8.8/2.2 | 1.8 | 338/1058 | 21.3 | 1450/104 | 4.7 | 27 | 62% | 17/56 |
| vales | wild | 4320 | 8347 | 3144 | 16.8 | 12.0/4.6 | 2.4 | 630/124 | 32.1 | 1665/684 | 5.1 | 27 | 79% | 11/57 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 40 | 32 | 0 | 56% (44-66) | 15.4 |
| map highland | 24 | 16 | 8 | 0 | 67% (47-82) | 17.6 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 15.2 |
| map vales | 24 | 15 | 9 | 0 | 62% (43-79) | 13.6 |
| style balanced | 18 | 11 | 7 | 0 | 61% (39-80) | 15.6 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 16.1 |
| style raider | 18 | 13 | 5 | 0 | 72% (49-88) | 15.5 |
| style warden | 18 | 6 | 12 | 0 | 33% (16-56) | 14.8 |
| wild in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 15.4 |
| wild in seat 1 | 36 | 21 | 15 | 0 | 58% (42-73) | 15.4 |
| < 14 min | 23 | 12 | 11 | 0 | 52% (33-71) | 12.7 |
| 14-20 min | 43 | 26 | 17 | 0 | 60% (46-74) | 16.6 |
| >= 20 min | 6 | 2 | 4 | 0 | 33% (10-70) | 21.3 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3588 | 8228 | 2746 | 17.0 | 10.7/6.3 | 2.2 | 1578/53 | 24.3 | 1281/515 | 3.7 | 10 | 91% | 5/53 |
| highland | myr | 3639 | 9027 | 2208 | 15.0 | 9.0/5.0 | 1.9 | 878/506 | 21.6 | 1407/200 | 3.8 | 10 | 86% | 6/51 |
| river | wild | 3554 | 8150 | 2697 | 15.7 | 9.8/5.7 | 2.0 | 1643/72 | 15.5 | 824/325 | 3.5 | 14 | 77% | 11/62 |
| river | myr | 3766 | 9260 | 2242 | 15.2 | 8.6/5.8 | 1.8 | 1305/496 | 24.9 | 1600/234 | 3.5 | 14 | 88% | 7/56 |
| vales | wild | 4332 | 8424 | 3103 | 16.3 | 12.1/4.1 | 2.3 | 834/192 | 30.8 | 1583/649 | 4.7 | 31 | 79% | 8/58 |
| vales | myr | 4320 | 8439 | 2621 | 12.0 | 8.5/2.5 | 1.8 | 407/806 | 21.9 | 1397/205 | 4.6 | 27 | 74% | 15/57 |

