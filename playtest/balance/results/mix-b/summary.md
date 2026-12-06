# Balance run `mix-b`

- Tested commit: `d7dfd24` (2026-12-06T22:09:13Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":350},"slinger":{"cost":{"wood":40}},"tender":{"chopSeconds":0.95}},"skills":{"bellow":{"cooldown":26,"taunt":2},"javelin":{"damage":15,"cooldown":16},"tonic":{"heal":50,"cooldown":22},"hurl":{"damage":40,"stun":0.5},"scent":{"cooldown":35}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 32 | 39 | 1 | 45% (34-57) | 14.4 |
| crown vs wild | 72 | 31 | 41 | 0 | 43% (32-55) | 14.8 |
| wild vs myr | 72 | 28 | 42 | 2 | 40% (29-52) | 14.9 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 32 | 39 | 1 | 45% (34-57) | 14.4 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.4 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 14.4 |
| map vales | 24 | 6 | 17 | 1 | 26% (13-46) | 13.7 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 14.4 |
| style expander | 18 | 7 | 10 | 1 | 41% (22-64) | 16.4 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 13.8 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 14.3 |
| crown in seat 0 | 36 | 13 | 23 | 0 | 36% (22-52) | 15.1 |
| crown in seat 1 | 36 | 19 | 16 | 1 | 54% (38-70) | 14.3 |
| < 14 min | 30 | 9 | 21 | 0 | 30% (17-48) | 12.6 |
| 14-20 min | 34 | 18 | 16 | 0 | 53% (37-69) | 16.0 |
| >= 20 min | 8 | 5 | 2 | 1 | 71% (36-92) | 21.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3636 | 8813 | 2394 | 14.9 | 9.4/4.3 | 1.9 | 269/433 | 22.4 | 1423/223 | 4.0 | 14 | 90% | 6/58 |
| highland | myr | 3658 | 9020 | 2439 | 15.9 | 9.2/5.8 | 1.8 | 546/345 | 26.8 | 1664/296 | 3.8 | 16 | 87% | 6/54 |
| river | crown | 3772 | 9249 | 2479 | 15.7 | 7.9/6.3 | 1.6 | 350/443 | 28.8 | 1818/294 | 3.6 | 14 | 94% | 3/51 |
| river | myr | 3758 | 9368 | 2535 | 16.2 | 8.6/6.7 | 1.8 | 801/406 | 21.1 | 1301/215 | 3.6 | 14 | 94% | 3/52 |
| vales | crown | 4515 | 9086 | 2612 | 12.4 | 8.8/2.8 | 1.7 | 276/684 | 17.0 | 1079/175 | 4.0 | 26 | 79% | 10/56 |
| vales | myr | 4619 | 10010 | 2603 | 16.2 | 12.1/3.8 | 2.2 | 919/484 | 37.7 | 2299/391 | 3.9 | 25 | 95% | 2/43 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 31 | 41 | 0 | 43% (32-55) | 14.8 |
| map highland | 24 | 10 | 14 | 0 | 42% (24-61) | 15.6 |
| map river | 24 | 10 | 14 | 0 | 42% (24-61) | 14.6 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.7 |
| style balanced | 18 | 9 | 9 | 0 | 50% (29-71) | 16.6 |
| style expander | 18 | 4 | 14 | 0 | 22% (9-45) | 14.8 |
| style raider | 18 | 9 | 9 | 0 | 50% (29-71) | 13.7 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 15.4 |
| crown in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.3 |
| crown in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 15.4 |
| < 14 min | 27 | 13 | 14 | 0 | 48% (31-66) | 12.8 |
| 14-20 min | 41 | 17 | 24 | 0 | 41% (28-57) | 16.2 |
| >= 20 min | 4 | 1 | 3 | 0 | 25% (5-70) | 20.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3630 | 8485 | 2359 | 16.6 | 11.3/4.4 | 2.3 | 366/471 | 20.3 | 1291/206 | 4.7 | 18 | 89% | 6/57 |
| highland | wild | 3548 | 7581 | 2752 | 15.8 | 9.2/6.5 | 1.9 | 797/120 | 33.4 | 1715/627 | 4.1 | 18 | 88% | 7/57 |
| river | crown | 3824 | 8926 | 2546 | 14.6 | 7.1/6.1 | 1.5 | 355/518 | 23.2 | 1470/240 | 3.5 | 14 | 86% | 7/57 |
| river | wild | 3605 | 8193 | 2858 | 16.7 | 10.0/6.6 | 2.1 | 937/59 | 27.3 | 1416/526 | 3.4 | 14 | 87% | 5/55 |
| vales | crown | 4320 | 9030 | 2611 | 13.6 | 9.5/3.1 | 1.9 | 288/610 | 25.8 | 1621/255 | 4.7 | 26 | 72% | 13/57 |
| vales | wild | 4344 | 8453 | 3106 | 15.4 | 10.0/5.2 | 2.2 | 559/169 | 31.0 | 1582/582 | 4.0 | 29 | 84% | 8/49 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 28 | 42 | 2 | 40% (29-52) | 14.9 |
| map highland | 24 | 14 | 9 | 1 | 61% (41-78) | 15.7 |
| map river | 24 | 8 | 15 | 1 | 35% (19-55) | 14.9 |
| map vales | 24 | 6 | 18 | 0 | 25% (12-45) | 13.2 |
| style balanced | 18 | 10 | 7 | 1 | 59% (36-78) | 15.4 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 15.3 |
| style raider | 18 | 8 | 10 | 0 | 44% (25-66) | 13.6 |
| style warden | 18 | 5 | 12 | 1 | 29% (13-53) | 14.0 |
| wild in seat 0 | 36 | 15 | 20 | 1 | 43% (28-59) | 14.3 |
| wild in seat 1 | 36 | 13 | 22 | 1 | 37% (23-54) | 15.1 |
| < 14 min | 30 | 8 | 22 | 0 | 27% (14-44) | 12.4 |
| 14-20 min | 37 | 19 | 18 | 0 | 51% (36-67) | 15.7 |
| >= 20 min | 5 | 1 | 2 | 2 | 33% (6-79) | 24.2 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3556 | 7644 | 2725 | 16.0 | 8.9/6.8 | 2.0 | 708/86 | 31.0 | 1585/581 | 4.1 | 18 | 91% | 1/53 |
| highland | myr | 3632 | 8613 | 2447 | 15.8 | 9.3/5.5 | 2.0 | 585/490 | 18.8 | 1176/190 | 4.2 | 16 | 83% | 9/59 |
| river | wild | 3606 | 8262 | 2764 | 16.0 | 9.8/6.1 | 2.0 | 1168/50 | 18.6 | 975/352 | 3.4 | 14 | 71% | 15/62 |
| river | myr | 3745 | 9312 | 2496 | 15.5 | 8.5/5.9 | 1.7 | 705/364 | 27.8 | 1695/324 | 3.6 | 14 | 88% | 6/49 |
| vales | wild | 4346 | 8236 | 3070 | 13.6 | 8.7/4.7 | 1.8 | 533/161 | 20.6 | 1065/386 | 4.1 | 28 | 74% | 14/58 |
| vales | myr | 4325 | 9239 | 2685 | 14.7 | 10.1/3.6 | 2.0 | 546/495 | 33.0 | 2018/378 | 4.7 | 25 | 74% | 8/47 |

