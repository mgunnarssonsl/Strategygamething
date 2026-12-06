# Balance run `arch-b`

- Tested commit: `9559caa` (2026-12-06T21:36:46Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95},"archer":{"cost":{"gold":110}}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 29 | 42 | 1 | 41% (30-52) | 14.2 |
| crown vs wild | 72 | 28 | 40 | 4 | 41% (30-53) | 14.9 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 29 | 42 | 1 | 41% (30-52) | 14.2 |
| map highland | 24 | 6 | 17 | 1 | 26% (13-46) | 15.6 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 14.6 |
| map vales | 24 | 8 | 16 | 0 | 33% (18-53) | 13.2 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 14.0 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 15.3 |
| style raider | 18 | 8 | 10 | 0 | 44% (25-66) | 14.5 |
| style warden | 18 | 9 | 8 | 1 | 53% (31-74) | 14.1 |
| crown in seat 0 | 36 | 12 | 23 | 1 | 34% (21-51) | 14.1 |
| crown in seat 1 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.6 |
| < 14 min | 31 | 10 | 21 | 0 | 32% (19-50) | 12.5 |
| 14-20 min | 37 | 17 | 20 | 0 | 46% (31-62) | 16.1 |
| >= 20 min | 4 | 2 | 1 | 1 | 67% (21-94) | 28.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3658 | 8955 | 2453 | 15.2 | 9.5/4.5 | 1.9 | 249/447 | 22.2 | 1362/222 | 3.8 | 14 | 85% | 7/59 |
| highland | myr | 3647 | 9060 | 2457 | 16.0 | 8.8/6.1 | 1.8 | 590/375 | 28.7 | 1760/314 | 3.8 | 15 | 96% | 2/50 |
| river | crown | 3768 | 9300 | 2541 | 15.7 | 7.4/7.5 | 1.6 | 355/481 | 30.5 | 1874/312 | 3.6 | 14 | 88% | 4/52 |
| river | myr | 3767 | 9335 | 2540 | 16.0 | 8.0/6.7 | 1.7 | 687/417 | 22.2 | 1378/218 | 3.6 | 14 | 79% | 8/57 |
| vales | crown | 4519 | 9516 | 2551 | 12.8 | 9.0/2.8 | 1.7 | 417/542 | 16.3 | 995/168 | 4.1 | 26 | 74% | 10/54 |
| vales | myr | 4614 | 9824 | 2696 | 15.7 | 11.6/3.7 | 2.1 | 853/563 | 41.7 | 2530/413 | 3.9 | 25 | 87% | 5/46 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 28 | 40 | 4 | 41% (30-53) | 14.9 |
| map highland | 24 | 9 | 14 | 1 | 39% (22-59) | 15.5 |
| map river | 24 | 7 | 16 | 1 | 30% (16-51) | 15.1 |
| map vales | 24 | 12 | 10 | 2 | 55% (35-73) | 13.7 |
| style balanced | 18 | 4 | 12 | 2 | 25% (10-49) | 15.4 |
| style expander | 18 | 9 | 8 | 1 | 53% (31-74) | 15.4 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 14.4 |
| style warden | 18 | 9 | 8 | 1 | 53% (31-74) | 14.9 |
| crown in seat 0 | 36 | 12 | 21 | 3 | 36% (22-53) | 14.9 |
| crown in seat 1 | 36 | 16 | 19 | 1 | 46% (30-62) | 15.0 |
| < 14 min | 23 | 13 | 10 | 0 | 57% (37-74) | 13.1 |
| 14-20 min | 40 | 13 | 27 | 0 | 32% (20-48) | 15.4 |
| >= 20 min | 9 | 2 | 3 | 4 | 40% (12-77) | 22.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3644 | 8703 | 2417 | 16.8 | 10.8/5.0 | 2.2 | 383/495 | 24.2 | 1464/238 | 4.3 | 17 | 85% | 9/61 |
| highland | wild | 3599 | 7759 | 2684 | 15.6 | 9.9/5.6 | 2.0 | 826/81 | 30.1 | 1546/533 | 3.9 | 18 | 85% | 6/62 |
| river | crown | 3761 | 9122 | 2544 | 14.7 | 7.6/5.9 | 1.5 | 357/463 | 25.2 | 1559/263 | 3.6 | 14 | 83% | 11/63 |
| river | wild | 3612 | 8208 | 2839 | 16.2 | 10.0/6.1 | 2.1 | 949/78 | 24.7 | 1278/441 | 3.4 | 14 | 85% | 7/55 |
| vales | crown | 4320 | 8996 | 2629 | 13.4 | 9.6/2.8 | 1.9 | 337/603 | 27.5 | 1664/264 | 4.7 | 26 | 75% | 10/52 |
| vales | wild | 4345 | 8430 | 3102 | 15.8 | 10.5/5.2 | 2.1 | 546/219 | 35.2 | 1797/626 | 4.2 | 30 | 80% | 7/51 |

