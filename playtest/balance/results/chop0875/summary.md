# Balance run `chop0875`

- Tested commit: `2f13d88` (2026-12-06T19:03:25Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"tender":{"chopSeconds":0.875}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 30 | 42 | 0 | 42% (31-53) | 15.1 |
| wild vs myr | 72 | 25 | 46 | 1 | 35% (25-47) | 14.3 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 30 | 42 | 0 | 42% (31-53) | 15.1 |
| map highland | 24 | 5 | 19 | 0 | 21% (9-40) | 17.0 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 15.0 |
| map vales | 24 | 13 | 11 | 0 | 54% (35-72) | 13.3 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 15.8 |
| style expander | 18 | 4 | 14 | 0 | 22% (9-45) | 14.0 |
| style raider | 18 | 9 | 9 | 0 | 50% (29-71) | 15.2 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 13.5 |
| crown in seat 0 | 36 | 16 | 20 | 0 | 44% (30-60) | 13.7 |
| crown in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 15.2 |
| < 14 min | 31 | 14 | 17 | 0 | 45% (29-62) | 12.6 |
| 14-20 min | 37 | 13 | 24 | 0 | 35% (22-51) | 16.2 |
| >= 20 min | 4 | 3 | 1 | 0 | 75% (30-95) | 21.3 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3646 | 8561 | 2292 | 14.7 | 9.8/4.2 | 2.1 | 179/419 | 19.4 | 1219/191 | 4.3 | 15 | 87% | 5/55 |
| highland | wild | 3570 | 7676 | 2872 | 15.9 | 9.8/6.0 | 2.0 | 845/97 | 32.5 | 1669/669 | 3.9 | 19 | 84% | 3/50 |
| river | crown | 3858 | 9086 | 2487 | 15.1 | 7.0/7.0 | 1.4 | 395/496 | 28.1 | 1787/292 | 3.4 | 14 | 84% | 9/57 |
| river | wild | 3601 | 8148 | 2894 | 16.3 | 9.8/6.4 | 2.1 | 1182/84 | 20.8 | 1090/440 | 3.5 | 14 | 88% | 7/59 |
| vales | crown | 4320 | 8775 | 2617 | 12.3 | 8.5/3.1 | 1.7 | 358/689 | 24.5 | 1519/232 | 4.7 | 28 | 80% | 9/55 |
| vales | wild | 4348 | 8518 | 3287 | 16.7 | 10.7/6.0 | 2.1 | 648/160 | 35.3 | 1775/739 | 4.3 | 29 | 77% | 11/53 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 25 | 46 | 1 | 35% (25-47) | 14.3 |
| map highland | 24 | 7 | 17 | 0 | 29% (15-49) | 15.2 |
| map river | 24 | 8 | 16 | 0 | 33% (18-53) | 14.3 |
| map vales | 24 | 10 | 13 | 1 | 43% (26-63) | 13.2 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 16.1 |
| style expander | 18 | 9 | 8 | 1 | 53% (31-74) | 14.3 |
| style raider | 18 | 3 | 15 | 0 | 17% (6-39) | 13.2 |
| style warden | 18 | 5 | 13 | 0 | 28% (12-51) | 14.0 |
| wild in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.8 |
| wild in seat 1 | 36 | 8 | 27 | 1 | 23% (12-39) | 13.9 |
| < 14 min | 33 | 8 | 25 | 0 | 24% (13-41) | 12.2 |
| 14-20 min | 33 | 15 | 18 | 0 | 45% (30-62) | 16.2 |
| >= 20 min | 6 | 2 | 3 | 1 | 40% (12-77) | 23.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3576 | 7653 | 2856 | 15.0 | 9.5/5.4 | 2.1 | 729/55 | 21.4 | 1108/453 | 4.0 | 16 | 78% | 9/54 |
| highland | myr | 3632 | 8999 | 2392 | 16.0 | 9.5/5.5 | 2.0 | 593/322 | 27.3 | 1669/298 | 4.0 | 11 | 96% | 2/50 |
| river | wild | 3610 | 8085 | 2918 | 15.3 | 9.3/5.9 | 2.0 | 1042/80 | 18.0 | 939/382 | 3.4 | 14 | 89% | 5/57 |
| river | myr | 3772 | 9346 | 2482 | 16.0 | 8.4/6.5 | 1.9 | 736/344 | 29.7 | 1808/314 | 3.5 | 14 | 86% | 8/56 |
| vales | wild | 4360 | 8267 | 3195 | 14.5 | 9.0/5.5 | 2.0 | 574/188 | 26.2 | 1339/555 | 4.3 | 34 | 75% | 10/52 |
| vales | myr | 4321 | 9103 | 2630 | 14.2 | 10.1/3.7 | 2.0 | 477/518 | 30.4 | 1884/308 | 4.7 | 27 | 76% | 10/49 |

