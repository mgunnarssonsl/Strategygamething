# Balance run `half-b`

- Tested commit: `17bcf7c` (2026-12-06T21:30:59Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 23 | 49 | 0 | 32% (22-43) | 15.1 |
| wild vs myr | 72 | 36 | 36 | 0 | 50% (39-61) | 14.4 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 23 | 49 | 0 | 32% (22-43) | 15.1 |
| map highland | 24 | 10 | 14 | 0 | 42% (24-61) | 16.0 |
| map river | 24 | 5 | 19 | 0 | 21% (9-40) | 15.5 |
| map vales | 24 | 8 | 16 | 0 | 33% (18-53) | 13.9 |
| style balanced | 18 | 5 | 13 | 0 | 28% (12-51) | 16.5 |
| style expander | 18 | 4 | 14 | 0 | 22% (9-45) | 14.4 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 14.4 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 16.1 |
| crown in seat 0 | 36 | 10 | 26 | 0 | 28% (16-44) | 14.9 |
| crown in seat 1 | 36 | 13 | 23 | 0 | 36% (22-52) | 15.5 |
| < 14 min | 24 | 9 | 15 | 0 | 38% (21-57) | 12.9 |
| 14-20 min | 39 | 11 | 28 | 0 | 28% (17-44) | 16.1 |
| >= 20 min | 9 | 3 | 6 | 0 | 33% (12-65) | 22.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3637 | 8571 | 2385 | 15.2 | 9.2/4.7 | 1.8 | 191/455 | 22.2 | 1396/216 | 4.3 | 16 | 77% | 16/71 |
| highland | wild | 3586 | 7869 | 2676 | 16.7 | 10.1/6.6 | 2.1 | 872/86 | 33.5 | 1720/592 | 4.0 | 18 | 83% | 9/58 |
| river | crown | 3827 | 8971 | 2608 | 15.5 | 7.6/6.6 | 1.5 | 345/558 | 22.9 | 1459/239 | 3.5 | 14 | 79% | 13/67 |
| river | wild | 3618 | 8287 | 2801 | 17.0 | 10.2/6.6 | 2.2 | 928/36 | 26.5 | 1371/470 | 3.4 | 14 | 98% | 1/50 |
| vales | crown | 4320 | 9013 | 2667 | 12.9 | 9.3/2.7 | 1.9 | 267/628 | 25.5 | 1595/242 | 4.7 | 26 | 69% | 17/61 |
| vales | wild | 4345 | 8541 | 3057 | 16.7 | 11.0/5.5 | 2.2 | 616/190 | 36.8 | 1869/650 | 4.1 | 30 | 73% | 13/56 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 36 | 36 | 0 | 50% (39-61) | 14.4 |
| map highland | 24 | 10 | 14 | 0 | 42% (24-61) | 16.2 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 15.4 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.6 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.3 |
| style expander | 18 | 11 | 7 | 0 | 61% (39-80) | 14.1 |
| style raider | 18 | 11 | 7 | 0 | 61% (39-80) | 15.3 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 14.3 |
| wild in seat 0 | 36 | 22 | 14 | 0 | 61% (45-75) | 14.3 |
| wild in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 15.1 |
| < 14 min | 27 | 15 | 12 | 0 | 56% (37-72) | 12.6 |
| 14-20 min | 39 | 17 | 22 | 0 | 44% (29-59) | 16.0 |
| >= 20 min | 6 | 4 | 2 | 0 | 67% (30-90) | 20.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3556 | 7723 | 2656 | 14.8 | 9.0/5.4 | 1.9 | 875/105 | 23.8 | 1220/421 | 4.1 | 17 | 77% | 11/60 |
| highland | myr | 3631 | 8754 | 2418 | 16.3 | 10.0/5.4 | 2.0 | 562/451 | 21.7 | 1345/229 | 4.1 | 16 | 94% | 2/53 |
| river | wild | 3595 | 8278 | 2760 | 16.2 | 9.9/6.1 | 2.1 | 987/41 | 24.2 | 1250/429 | 3.4 | 14 | 81% | 9/58 |
| river | myr | 3743 | 9215 | 2556 | 15.3 | 8.4/5.9 | 1.7 | 576/405 | 23.9 | 1462/267 | 3.6 | 14 | 80% | 11/55 |
| vales | wild | 4344 | 8338 | 3044 | 14.4 | 9.4/5.0 | 1.9 | 521/205 | 27.2 | 1394/482 | 3.9 | 29 | 79% | 12/56 |
| vales | myr | 4324 | 8810 | 2704 | 12.8 | 9.3/2.8 | 1.9 | 428/616 | 28.0 | 1721/308 | 4.7 | 26 | 74% | 11/54 |

