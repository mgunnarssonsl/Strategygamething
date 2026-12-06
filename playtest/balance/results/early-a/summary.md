# Balance run `early-a`

- Tested commit: `effef35` (2026-12-06T21:26:13Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":380,"armor":2},"slinger":{"hp":270,"cost":{"wood":35}},"tender":{"chopSeconds":0.95}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 16 | 56 | 0 | 22% (14-33) | 13.8 |
| wild vs myr | 72 | 37 | 34 | 1 | 52% (41-63) | 14.4 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 16 | 56 | 0 | 22% (14-33) | 13.8 |
| map highland | 24 | 2 | 22 | 0 | 8% (2-26) | 14.6 |
| map river | 24 | 7 | 17 | 0 | 29% (15-49) | 14.7 |
| map vales | 24 | 7 | 17 | 0 | 29% (15-49) | 13.2 |
| style balanced | 18 | 2 | 16 | 0 | 11% (3-33) | 13.6 |
| style expander | 18 | 2 | 16 | 0 | 11% (3-33) | 13.9 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 13.2 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 14.7 |
| crown in seat 0 | 36 | 10 | 26 | 0 | 28% (16-44) | 14.2 |
| crown in seat 1 | 36 | 6 | 30 | 0 | 17% (8-32) | 13.6 |
| < 14 min | 37 | 6 | 31 | 0 | 16% (8-31) | 12.9 |
| 14-20 min | 34 | 10 | 24 | 0 | 29% (17-46) | 15.8 |
| >= 20 min | 1 | 0 | 1 | 0 | 0% (0-79) | 21.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3627 | 8386 | 2299 | 14.6 | 9.5/4.2 | 2.0 | 217/433 | 16.5 | 1040/164 | 4.5 | 16 | 70% | 16/57 |
| highland | wild | 3553 | 7685 | 2660 | 16.2 | 10.3/5.8 | 2.2 | 725/28 | 36.9 | 1893/654 | 4.0 | 20 | 88% | 1/43 |
| river | crown | 3875 | 8800 | 2611 | 14.8 | 7.7/6.0 | 1.5 | 402/667 | 20.8 | 1322/211 | 3.4 | 14 | 85% | 8/59 |
| river | wild | 3570 | 8155 | 2772 | 16.4 | 10.0/6.2 | 2.1 | 892/75 | 32.6 | 1677/579 | 3.5 | 14 | 98% | 0/51 |
| vales | crown | 4320 | 8470 | 2565 | 10.0 | 7.0/2.2 | 1.6 | 219/656 | 18.2 | 1144/180 | 4.6 | 27 | 64% | 17/55 |
| vales | wild | 4338 | 8478 | 3109 | 16.6 | 11.0/5.5 | 2.3 | 386/194 | 43.4 | 2219/778 | 4.6 | 27 | 88% | 4/51 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 37 | 34 | 1 | 52% (41-63) | 14.4 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 16.2 |
| map river | 24 | 13 | 11 | 0 | 54% (35-72) | 15.1 |
| map vales | 24 | 11 | 12 | 1 | 48% (29-67) | 13.2 |
| style balanced | 18 | 9 | 8 | 1 | 53% (31-74) | 14.2 |
| style expander | 18 | 9 | 9 | 0 | 50% (29-71) | 15.9 |
| style raider | 18 | 8 | 10 | 0 | 44% (25-66) | 13.2 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 14.4 |
| wild in seat 0 | 36 | 24 | 12 | 0 | 67% (50-80) | 14.6 |
| wild in seat 1 | 36 | 13 | 22 | 1 | 37% (23-54) | 14.3 |
| < 14 min | 30 | 14 | 16 | 0 | 47% (30-64) | 12.9 |
| 14-20 min | 37 | 22 | 15 | 0 | 59% (43-74) | 16.1 |
| >= 20 min | 5 | 1 | 3 | 1 | 25% (5-70) | 22.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3574 | 7516 | 2649 | 15.5 | 9.5/5.9 | 2.1 | 485/84 | 31.3 | 1603/554 | 4.1 | 21 | 92% | 3/50 |
| highland | myr | 3675 | 8987 | 2445 | 16.2 | 9.9/5.6 | 2.0 | 537/408 | 25.2 | 1558/280 | 4.1 | 13 | 84% | 8/51 |
| river | wild | 3600 | 8217 | 2736 | 16.2 | 10.0/6.0 | 2.1 | 1012/50 | 25.9 | 1343/459 | 3.5 | 14 | 85% | 6/53 |
| river | myr | 3778 | 9211 | 2512 | 14.2 | 6.9/6.0 | 1.5 | 658/392 | 20.2 | 1251/220 | 3.5 | 14 | 86% | 8/56 |
| vales | wild | 4344 | 8497 | 3059 | 16.5 | 11.0/5.3 | 2.1 | 649/246 | 30.0 | 1529/534 | 4.8 | 28 | 76% | 10/50 |
| vales | myr | 4320 | 9052 | 2639 | 14.8 | 10.5/3.8 | 2.0 | 359/562 | 27.1 | 1642/255 | 4.7 | 29 | 75% | 11/52 |

