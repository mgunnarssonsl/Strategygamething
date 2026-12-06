# Balance run `ck-a`

- Tested commit: `38569e9` (2026-12-06T21:52:30Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95}},"skills":{"shieldwall":{"speed":0.85},"lancecharge":{"damage":55},"rescue":{"heal":140}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 32 | 38 | 2 | 46% (35-57) | 14.8 |
| crown vs wild | 72 | 26 | 46 | 0 | 36% (26-48) | 14.2 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 32 | 38 | 2 | 46% (35-57) | 14.8 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.7 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.7 |
| map vales | 24 | 10 | 12 | 2 | 45% (27-65) | 13.5 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 15.4 |
| style expander | 18 | 5 | 12 | 1 | 29% (13-53) | 15.3 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 13.5 |
| style warden | 18 | 13 | 4 | 1 | 76% (53-90) | 14.3 |
| crown in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 14.6 |
| crown in seat 1 | 36 | 13 | 21 | 2 | 38% (24-55) | 15.2 |
| < 14 min | 31 | 14 | 17 | 0 | 45% (29-62) | 12.9 |
| 14-20 min | 35 | 16 | 19 | 0 | 46% (30-62) | 15.6 |
| >= 20 min | 6 | 2 | 2 | 2 | 50% (15-85) | 24.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3652 | 9057 | 2393 | 15.6 | 10.2/4.5 | 2.1 | 264/432 | 27.0 | 1701/268 | 3.9 | 10 | 98% | 1/45 |
| highland | myr | 3661 | 9225 | 2510 | 16.2 | 9.6/5.7 | 2.0 | 586/405 | 30.8 | 1888/333 | 3.8 | 10 | 96% | 2/48 |
| river | crown | 3826 | 9290 | 2461 | 15.9 | 7.8/6.8 | 1.7 | 509/429 | 27.6 | 1771/292 | 3.5 | 14 | 92% | 4/53 |
| river | myr | 3777 | 9343 | 2485 | 16.1 | 8.0/6.8 | 1.6 | 813/385 | 26.0 | 1607/264 | 3.6 | 14 | 86% | 5/51 |
| vales | crown | 4649 | 9668 | 2516 | 14.6 | 9.7/4.3 | 1.8 | 287/497 | 28.0 | 1752/280 | 4.0 | 27 | 76% | 12/58 |
| vales | myr | 4650 | 9881 | 2635 | 16.6 | 11.1/5.2 | 2.1 | 846/461 | 30.0 | 1851/335 | 3.9 | 27 | 85% | 7/46 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 26 | 46 | 0 | 36% (26-48) | 14.2 |
| map highland | 24 | 5 | 19 | 0 | 21% (9-40) | 14.9 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 15.4 |
| map vales | 24 | 12 | 12 | 0 | 50% (31-69) | 13.0 |
| style balanced | 18 | 5 | 13 | 0 | 28% (12-51) | 13.8 |
| style expander | 18 | 2 | 16 | 0 | 11% (3-33) | 13.4 |
| style raider | 18 | 11 | 7 | 0 | 61% (39-80) | 15.3 |
| style warden | 18 | 8 | 10 | 0 | 44% (25-66) | 15.2 |
| crown in seat 0 | 36 | 13 | 23 | 0 | 36% (22-52) | 15.0 |
| crown in seat 1 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.0 |
| < 14 min | 35 | 15 | 20 | 0 | 43% (28-59) | 12.4 |
| 14-20 min | 34 | 10 | 24 | 0 | 29% (17-46) | 15.9 |
| >= 20 min | 3 | 1 | 2 | 0 | 33% (6-79) | 21.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3628 | 8397 | 2296 | 14.7 | 9.6/4.2 | 2.0 | 263/437 | 15.6 | 992/159 | 4.5 | 17 | 84% | 8/57 |
| highland | wild | 3569 | 7598 | 2621 | 16.0 | 10.1/5.8 | 2.2 | 621/46 | 38.3 | 1948/680 | 4.1 | 20 | 89% | 3/44 |
| river | crown | 3875 | 8700 | 2626 | 14.2 | 6.3/6.6 | 1.3 | 397/675 | 23.2 | 1469/242 | 3.4 | 14 | 73% | 18/70 |
| river | wild | 3587 | 8156 | 2785 | 16.3 | 9.9/6.2 | 2.1 | 854/60 | 22.3 | 1154/398 | 3.5 | 14 | 91% | 3/53 |
| vales | crown | 4320 | 8789 | 2553 | 11.8 | 8.0/2.9 | 1.7 | 310/657 | 25.0 | 1559/235 | 4.6 | 27 | 79% | 9/47 |
| vales | wild | 4338 | 8290 | 3067 | 15.2 | 10.2/5.0 | 2.2 | 412/217 | 33.0 | 1679/592 | 4.5 | 27 | 78% | 13/59 |

