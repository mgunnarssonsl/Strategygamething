# Balance run `arch-a`

- Tested commit: `9559caa` (2026-12-06T21:36:46Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95},"archer":{"cost":{"gold":110}}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 27 | 44 | 1 | 38% (28-50) | 14.7 |
| crown vs wild | 72 | 28 | 44 | 0 | 39% (28-50) | 14.1 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 27 | 44 | 1 | 38% (28-50) | 14.7 |
| map highland | 24 | 11 | 12 | 1 | 48% (29-67) | 15.7 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 15.3 |
| map vales | 24 | 7 | 17 | 0 | 29% (15-49) | 13.6 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 15.7 |
| style expander | 18 | 7 | 10 | 1 | 41% (22-64) | 16.0 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 13.3 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 13.2 |
| crown in seat 0 | 36 | 18 | 17 | 1 | 51% (36-67) | 13.4 |
| crown in seat 1 | 36 | 9 | 27 | 0 | 25% (14-41) | 15.9 |
| < 14 min | 31 | 15 | 16 | 0 | 48% (32-65) | 12.7 |
| 14-20 min | 35 | 9 | 26 | 0 | 26% (14-42) | 16.3 |
| >= 20 min | 6 | 3 | 2 | 1 | 60% (23-88) | 21.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3676 | 9109 | 2465 | 15.6 | 10.1/4.6 | 2.0 | 376/477 | 29.5 | 1803/286 | 3.9 | 10 | 84% | 8/50 |
| highland | myr | 3650 | 9194 | 2462 | 16.3 | 9.8/5.5 | 2.0 | 490/368 | 28.0 | 1712/293 | 3.8 | 10 | 98% | 1/45 |
| river | crown | 3818 | 9227 | 2553 | 15.6 | 6.9/7.6 | 1.4 | 359/495 | 28.4 | 1744/296 | 3.5 | 14 | 91% | 4/53 |
| river | myr | 3781 | 9370 | 2482 | 16.1 | 8.4/6.7 | 1.7 | 749/371 | 23.4 | 1441/245 | 3.6 | 14 | 92% | 2/50 |
| vales | crown | 4673 | 9802 | 2530 | 15.8 | 10.5/4.5 | 2.0 | 400/462 | 24.7 | 1512/249 | 3.8 | 26 | 75% | 13/60 |
| vales | myr | 4648 | 9600 | 2644 | 15.5 | 10.8/4.0 | 2.0 | 718/482 | 32.6 | 1999/363 | 3.9 | 27 | 81% | 8/53 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 28 | 44 | 0 | 39% (28-50) | 14.1 |
| map highland | 24 | 7 | 17 | 0 | 29% (15-49) | 14.9 |
| map river | 24 | 8 | 16 | 0 | 33% (18-53) | 13.9 |
| map vales | 24 | 13 | 11 | 0 | 54% (35-72) | 13.8 |
| style balanced | 18 | 5 | 13 | 0 | 28% (12-51) | 13.9 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 14.8 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 14.2 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 13.7 |
| crown in seat 0 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.3 |
| crown in seat 1 | 36 | 15 | 21 | 0 | 42% (27-58) | 13.9 |
| < 14 min | 34 | 13 | 21 | 0 | 38% (24-55) | 13.1 |
| 14-20 min | 34 | 12 | 22 | 0 | 35% (21-52) | 16.1 |
| >= 20 min | 4 | 3 | 1 | 0 | 75% (30-95) | 21.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3661 | 8522 | 2368 | 14.4 | 9.2/4.5 | 1.9 | 312/498 | 17.2 | 1079/177 | 4.3 | 15 | 83% | 9/52 |
| highland | wild | 3561 | 7578 | 2670 | 16.4 | 10.2/6.1 | 2.2 | 568/82 | 39.1 | 1996/691 | 4.1 | 21 | 83% | 4/46 |
| river | crown | 3802 | 8861 | 2585 | 13.5 | 6.3/6.2 | 1.4 | 336/557 | 23.2 | 1434/246 | 3.5 | 14 | 75% | 13/61 |
| river | wild | 3578 | 8191 | 2763 | 16.8 | 10.4/6.2 | 2.2 | 962/65 | 29.5 | 1525/524 | 3.5 | 14 | 94% | 0/50 |
| vales | crown | 4320 | 9006 | 2596 | 14.8 | 9.9/3.9 | 1.9 | 330/612 | 30.3 | 1840/284 | 4.6 | 28 | 85% | 5/52 |
| vales | wild | 4340 | 8198 | 3101 | 15.5 | 11.0/4.4 | 2.3 | 334/262 | 28.7 | 1471/513 | 4.6 | 27 | 82% | 10/60 |

