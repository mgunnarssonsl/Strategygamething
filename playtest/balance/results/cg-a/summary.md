# Balance run `cg-a`

- Tested commit: `cb913fa` (2026-12-06T21:42:15Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95},"archer":{"cost":{"gold":110}},"guard":{"cost":{"gold":110}}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 32 | 40 | 0 | 44% (34-56) | 15.2 |
| crown vs wild | 72 | 27 | 43 | 2 | 39% (28-50) | 14.5 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 32 | 40 | 0 | 44% (34-56) | 15.2 |
| map highland | 24 | 9 | 15 | 0 | 38% (21-57) | 15.7 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 15.2 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 14.0 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 15.2 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 15.3 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 15.5 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 14.5 |
| crown in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 15.2 |
| crown in seat 1 | 36 | 15 | 21 | 0 | 42% (27-58) | 15.0 |
| < 14 min | 20 | 9 | 11 | 0 | 45% (26-66) | 12.7 |
| 14-20 min | 46 | 21 | 25 | 0 | 46% (32-60) | 15.5 |
| >= 20 min | 6 | 2 | 4 | 0 | 33% (10-70) | 20.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3688 | 9181 | 2468 | 16.0 | 10.0/5.2 | 2.0 | 469/379 | 25.4 | 1511/254 | 3.8 | 10 | 88% | 6/48 |
| highland | myr | 3657 | 9091 | 2482 | 15.8 | 9.2/5.5 | 1.9 | 488/398 | 30.4 | 1856/336 | 3.8 | 11 | 96% | 2/46 |
| river | crown | 3827 | 9426 | 2496 | 16.3 | 6.5/8.5 | 1.4 | 691/382 | 28.0 | 1663/282 | 3.5 | 14 | 93% | 1/54 |
| river | myr | 3785 | 9361 | 2479 | 15.9 | 8.1/6.8 | 1.7 | 724/379 | 23.4 | 1444/244 | 3.5 | 14 | 90% | 5/51 |
| vales | crown | 4635 | 9840 | 2489 | 14.3 | 9.0/4.3 | 1.8 | 428/329 | 24.8 | 1494/258 | 4.0 | 27 | 81% | 9/59 |
| vales | myr | 4647 | 9753 | 2586 | 15.3 | 10.2/4.7 | 2.0 | 722/420 | 33.5 | 2045/349 | 3.8 | 27 | 81% | 9/52 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 27 | 43 | 2 | 39% (28-50) | 14.5 |
| map highland | 24 | 4 | 19 | 1 | 17% (7-37) | 15.4 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.9 |
| map vales | 24 | 12 | 11 | 1 | 52% (33-71) | 13.4 |
| style balanced | 18 | 3 | 13 | 2 | 19% (7-43) | 15.9 |
| style expander | 18 | 4 | 14 | 0 | 22% (9-45) | 16.3 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 13.7 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 14.0 |
| crown in seat 0 | 36 | 12 | 23 | 1 | 34% (21-51) | 14.5 |
| crown in seat 1 | 36 | 15 | 20 | 1 | 43% (28-59) | 14.7 |
| < 14 min | 31 | 15 | 16 | 0 | 48% (32-65) | 12.9 |
| 14-20 min | 34 | 11 | 23 | 0 | 32% (19-49) | 16.1 |
| >= 20 min | 7 | 1 | 4 | 2 | 20% (4-62) | 21.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3690 | 8737 | 2395 | 14.8 | 9.0/5.0 | 1.8 | 296/415 | 22.5 | 1339/225 | 4.2 | 15 | 83% | 8/48 |
| highland | wild | 3573 | 7639 | 2661 | 16.1 | 9.8/6.3 | 2.0 | 638/71 | 34.9 | 1794/621 | 4.1 | 20 | 89% | 0/44 |
| river | crown | 3825 | 9192 | 2539 | 15.2 | 6.4/7.6 | 1.3 | 487/458 | 27.7 | 1644/283 | 3.5 | 14 | 84% | 9/63 |
| river | wild | 3588 | 8169 | 2758 | 16.4 | 10.0/6.2 | 2.1 | 918/45 | 22.6 | 1169/402 | 3.5 | 14 | 94% | 1/51 |
| vales | crown | 4321 | 8853 | 2607 | 13.6 | 10.1/3.0 | 1.9 | 392/640 | 27.4 | 1590/264 | 5.0 | 29 | 69% | 15/55 |
| vales | wild | 4338 | 8437 | 3072 | 15.9 | 11.3/4.7 | 2.3 | 500/213 | 33.2 | 1703/599 | 4.6 | 27 | 85% | 6/53 |

