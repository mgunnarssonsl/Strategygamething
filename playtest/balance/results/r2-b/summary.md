# Balance run `r2-b`

- Tested commit: `d73a8c2` (2026-12-06T22:17:57Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"boarguard":{"hp":410},"guard":{"hp":480},"archer":{"attack":{"damage":16}}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 33 | 39 | 0 | 46% (35-57) | 14.9 |
| crown vs wild | 72 | 38 | 33 | 1 | 54% (42-65) | 14.0 |
| wild vs myr | 72 | 26 | 46 | 0 | 36% (26-48) | 13.9 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 33 | 39 | 0 | 46% (35-57) | 14.9 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.4 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 14.9 |
| map vales | 24 | 8 | 16 | 0 | 33% (18-53) | 13.5 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 14.7 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 15.9 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 14.5 |
| style warden | 18 | 15 | 3 | 0 | 83% (61-94) | 14.5 |
| crown in seat 0 | 36 | 15 | 21 | 0 | 42% (27-58) | 15.0 |
| crown in seat 1 | 36 | 18 | 18 | 0 | 50% (34-66) | 14.2 |
| < 14 min | 25 | 11 | 14 | 0 | 44% (27-63) | 13.0 |
| 14-20 min | 46 | 21 | 25 | 0 | 46% (32-60) | 15.8 |
| >= 20 min | 1 | 1 | 0 | 0 | 100% (21-100) | 24.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3639 | 8988 | 2446 | 16.0 | 10.0/4.8 | 2.0 | 330/461 | 26.0 | 1633/257 | 4.0 | 14 | 83% | 9/54 |
| highland | myr | 3663 | 9041 | 2398 | 16.3 | 9.5/5.7 | 1.9 | 640/345 | 23.0 | 1422/260 | 3.8 | 16 | 87% | 6/52 |
| river | crown | 3770 | 9359 | 2492 | 16.6 | 8.1/7.4 | 1.6 | 389/442 | 32.2 | 2042/331 | 3.6 | 14 | 94% | 2/50 |
| river | myr | 3760 | 9333 | 2545 | 15.9 | 8.2/6.5 | 1.8 | 735/414 | 17.0 | 1060/184 | 3.6 | 14 | 91% | 5/54 |
| vales | crown | 4514 | 9322 | 2630 | 13.2 | 8.6/4.0 | 1.7 | 355/682 | 21.8 | 1354/210 | 4.0 | 26 | 75% | 11/56 |
| vales | myr | 4619 | 9828 | 2607 | 15.7 | 11.8/3.4 | 2.3 | 776/496 | 35.7 | 2174/369 | 3.9 | 25 | 92% | 3/50 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 38 | 33 | 1 | 54% (42-65) | 14.0 |
| map highland | 24 | 13 | 10 | 1 | 57% (37-74) | 15.2 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 13.8 |
| map vales | 24 | 13 | 11 | 0 | 54% (35-72) | 13.2 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 14.5 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 14.1 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 13.4 |
| style warden | 18 | 14 | 3 | 1 | 82% (59-94) | 14.1 |
| crown in seat 0 | 36 | 18 | 18 | 0 | 50% (34-66) | 13.8 |
| crown in seat 1 | 36 | 20 | 15 | 1 | 57% (41-72) | 14.2 |
| < 14 min | 36 | 18 | 18 | 0 | 50% (34-66) | 12.8 |
| 14-20 min | 32 | 20 | 12 | 0 | 62% (45-77) | 15.7 |
| >= 20 min | 4 | 0 | 3 | 1 | 0% (0-56) | 21.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3630 | 8428 | 2381 | 16.3 | 10.5/4.6 | 2.2 | 302/473 | 21.4 | 1345/209 | 4.7 | 18 | 82% | 11/61 |
| highland | wild | 3548 | 7529 | 2794 | 15.8 | 9.4/6.2 | 2.0 | 743/173 | 32.3 | 1661/604 | 4.1 | 18 | 83% | 8/60 |
| river | crown | 3823 | 8793 | 2588 | 14.1 | 7.3/5.5 | 1.6 | 277/581 | 25.7 | 1630/269 | 3.5 | 14 | 81% | 11/58 |
| river | wild | 3597 | 8245 | 2820 | 16.5 | 10.2/6.1 | 2.1 | 996/35 | 22.2 | 1146/420 | 3.4 | 14 | 85% | 5/53 |
| vales | crown | 4320 | 8907 | 2665 | 12.9 | 8.9/2.9 | 1.8 | 265/676 | 29.7 | 1872/288 | 4.7 | 26 | 81% | 6/52 |
| vales | wild | 4344 | 8402 | 3072 | 14.9 | 10.3/4.6 | 2.0 | 568/157 | 33.0 | 1691/624 | 4.1 | 29 | 71% | 12/52 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 26 | 46 | 0 | 36% (26-48) | 13.9 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 16.1 |
| map river | 24 | 7 | 17 | 0 | 29% (15-49) | 13.9 |
| map vales | 24 | 6 | 18 | 0 | 25% (12-45) | 12.9 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.5 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 15.4 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 12.9 |
| style warden | 18 | 5 | 13 | 0 | 28% (12-51) | 13.9 |
| wild in seat 0 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.3 |
| wild in seat 1 | 36 | 13 | 23 | 0 | 36% (22-52) | 13.9 |
| < 14 min | 37 | 12 | 25 | 0 | 32% (20-49) | 12.8 |
| 14-20 min | 31 | 12 | 19 | 0 | 39% (24-56) | 16.5 |
| >= 20 min | 4 | 2 | 2 | 0 | 50% (15-85) | 22.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3556 | 7611 | 2734 | 15.7 | 9.5/6.0 | 2.0 | 764/118 | 28.0 | 1438/524 | 4.1 | 18 | 91% | 5/58 |
| highland | myr | 3636 | 8615 | 2389 | 15.8 | 8.8/5.8 | 1.8 | 493/418 | 24.2 | 1476/248 | 4.3 | 16 | 90% | 6/61 |
| river | wild | 3600 | 8261 | 2755 | 15.4 | 9.8/5.6 | 2.0 | 1177/46 | 21.1 | 1080/399 | 3.4 | 14 | 75% | 11/56 |
| river | myr | 3745 | 9312 | 2504 | 15.8 | 8.5/6.2 | 1.8 | 758/358 | 26.2 | 1594/296 | 3.6 | 14 | 78% | 12/60 |
| vales | wild | 4350 | 8328 | 3055 | 14.4 | 9.1/5.1 | 1.9 | 480/129 | 25.4 | 1307/474 | 4.1 | 28 | 73% | 15/55 |
| vales | myr | 4325 | 9045 | 2672 | 13.6 | 9.4/3.1 | 1.9 | 521/469 | 34.5 | 2120/390 | 4.7 | 25 | 76% | 9/50 |

