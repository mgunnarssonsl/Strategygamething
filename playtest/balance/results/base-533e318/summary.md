# Balance run `base-533e318`

- Tested commit: `533e318` (2026-12-01T22:26:01Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 44 | 28 | 0 | 61% (50-72) | 15.4 |
| crown vs wild | 72 | 30 | 42 | 0 | 42% (31-53) | 14.2 |
| wild vs myr | 72 | 37 | 34 | 1 | 52% (41-63) | 15.5 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 44 | 28 | 0 | 61% (50-72) | 15.4 |
| map highland | 24 | 15 | 9 | 0 | 62% (43-79) | 16.3 |
| map river | 24 | 10 | 14 | 0 | 42% (24-61) | 15.4 |
| map vales | 24 | 19 | 5 | 0 | 79% (60-91) | 14.2 |
| style balanced | 18 | 12 | 6 | 0 | 67% (44-84) | 15.5 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 15.8 |
| style raider | 18 | 11 | 7 | 0 | 61% (39-80) | 15.4 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 15.1 |
| crown in seat 0 | 36 | 25 | 11 | 0 | 69% (53-82) | 15.2 |
| crown in seat 1 | 36 | 19 | 17 | 0 | 53% (37-68) | 15.8 |
| < 14 min | 21 | 16 | 5 | 0 | 76% (55-89) | 12.6 |
| 14-20 min | 38 | 22 | 16 | 0 | 58% (42-72) | 15.8 |
| >= 20 min | 13 | 6 | 7 | 0 | 46% (23-71) | 21.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3549 | 7457 | 2932 | 13.1 | 7.4/4.7 | 2.0 | 177/1722 | 25.5 | 1738/94 | 3.9 | 10 | 94% | 2/52 |
| highland | myr | 3555 | 7639 | 2801 | 12.1 | 7.2/3.6 | 2.0 | 267/1189 | 17.7 | 1142/154 | 3.9 | 10 | 87% | 7/52 |
| river | crown | 3578 | 7330 | 2823 | 11.9 | 6.6/4.4 | 1.8 | 269/1594 | 18.1 | 1239/82 | 3.5 | 14 | 87% | 5/55 |
| river | myr | 3568 | 7681 | 2757 | 13.2 | 7.9/4.2 | 2.1 | 246/1084 | 25.7 | 1643/240 | 3.6 | 14 | 89% | 4/56 |
| vales | crown | 4136 | 9202 | 2407 | 15.9 | 8.4/6.0 | 2.0 | 389/753 | 33.1 | 2267/167 | 3.7 | 26 | 89% | 6/61 |
| vales | myr | 4179 | 8947 | 2442 | 14.5 | 7.0/6.1 | 1.6 | 744/691 | 16.0 | 1036/136 | 3.7 | 26 | 77% | 17/74 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 30 | 42 | 0 | 42% (31-53) | 14.2 |
| map highland | 24 | 3 | 21 | 0 | 12% (4-31) | 15.6 |
| map river | 24 | 6 | 18 | 0 | 25% (12-45) | 12.7 |
| map vales | 24 | 21 | 3 | 0 | 88% (69-96) | 13.3 |
| style balanced | 18 | 4 | 14 | 0 | 22% (9-45) | 13.7 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 14.7 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 13.8 |
| style warden | 18 | 15 | 3 | 0 | 83% (61-94) | 14.7 |
| crown in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.8 |
| crown in seat 1 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.0 |
| < 14 min | 32 | 14 | 18 | 0 | 44% (28-61) | 12.4 |
| 14-20 min | 36 | 13 | 23 | 0 | 36% (22-52) | 15.7 |
| >= 20 min | 4 | 3 | 1 | 0 | 75% (30-95) | 21.2 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3551 | 7389 | 2901 | 12.3 | 7.0/4.2 | 1.9 | 188/1721 | 16.3 | 1106/61 | 3.9 | 10 | 89% | 5/45 |
| highland | wild | 3538 | 7913 | 3078 | 16.8 | 9.4/7.2 | 2.0 | 1292/328 | 28.5 | 1514/617 | 3.8 | 10 | 96% | 1/49 |
| river | crown | 3580 | 7189 | 2790 | 10.5 | 6.0/3.4 | 1.8 | 175/1599 | 15.6 | 1061/69 | 3.5 | 14 | 90% | 5/51 |
| river | wild | 3538 | 8094 | 2998 | 16.7 | 9.5/7.1 | 2.2 | 1238/160 | 29.2 | 1556/621 | 3.5 | 14 | 88% | 1/50 |
| vales | crown | 4159 | 9442 | 2479 | 16.2 | 8.6/6.3 | 2.0 | 647/860 | 37.2 | 2530/178 | 3.8 | 26 | 89% | 6/55 |
| vales | wild | 3521 | 7149 | 2993 | 15.1 | 7.0/8.0 | 2.1 | 636/399 | 13.4 | 721/280 | 4.4 | 27 | 76% | 15/62 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 37 | 34 | 1 | 52% (41-63) | 15.5 |
| map highland | 24 | 18 | 5 | 1 | 78% (58-90) | 16.4 |
| map river | 24 | 17 | 7 | 0 | 71% (51-85) | 15.6 |
| map vales | 24 | 2 | 22 | 0 | 8% (2-26) | 14.5 |
| style balanced | 18 | 9 | 9 | 0 | 50% (29-71) | 15.8 |
| style expander | 18 | 9 | 9 | 0 | 50% (29-71) | 14.2 |
| style raider | 18 | 12 | 6 | 0 | 67% (44-84) | 15.5 |
| style warden | 18 | 7 | 10 | 1 | 41% (22-64) | 16.8 |
| wild in seat 0 | 36 | 18 | 18 | 0 | 50% (34-66) | 15.5 |
| wild in seat 1 | 36 | 19 | 16 | 1 | 54% (38-70) | 15.6 |
| < 14 min | 15 | 6 | 9 | 0 | 40% (20-64) | 12.7 |
| 14-20 min | 48 | 30 | 18 | 0 | 62% (48-75) | 15.7 |
| >= 20 min | 9 | 1 | 7 | 1 | 12% (2-47) | 23.0 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3540 | 7735 | 3129 | 16.8 | 9.1/7.5 | 2.0 | 1075/354 | 23.9 | 1286/514 | 4.0 | 10 | 96% | 1/52 |
| highland | myr | 3546 | 7708 | 2771 | 13.2 | 7.8/4.2 | 2.0 | 186/1123 | 22.1 | 1418/198 | 3.8 | 10 | 94% | 3/51 |
| river | wild | 3541 | 8101 | 3024 | 16.9 | 9.5/7.2 | 2.2 | 1353/191 | 27.8 | 1477/601 | 3.5 | 14 | 93% | 4/56 |
| river | myr | 3572 | 7661 | 2695 | 11.9 | 7.2/3.6 | 1.8 | 336/1036 | 18.7 | 1205/182 | 3.5 | 14 | 85% | 8/55 |
| vales | wild | 3529 | 7282 | 3000 | 13.6 | 6.2/7.2 | 1.9 | 661/403 | 14.7 | 777/313 | 3.8 | 28 | 72% | 15/61 |
| vales | myr | 4158 | 10081 | 2386 | 17.3 | 10.3/6.0 | 2.1 | 1614/547 | 31.8 | 2070/250 | 3.8 | 26 | 92% | 4/52 |

