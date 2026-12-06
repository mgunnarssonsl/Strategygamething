# Balance run `wm-6-7-8`

- Tested commit: `edebd73` (2026-12-06T19:15:48Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| wild vs myr | 72 | 25 | 47 | 0 | 35% (25-46) | 15.3 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 25 | 47 | 0 | 35% (25-46) | 15.3 |
| map highland | 24 | 7 | 17 | 0 | 29% (15-49) | 16.4 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 15.2 |
| map vales | 24 | 9 | 15 | 0 | 38% (21-57) | 14.8 |
| style balanced | 18 | 9 | 9 | 0 | 50% (29-71) | 15.0 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 17.2 |
| style raider | 18 | 3 | 15 | 0 | 17% (6-39) | 13.1 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 16.3 |
| wild in seat 0 | 36 | 10 | 26 | 0 | 28% (16-44) | 15.3 |
| wild in seat 1 | 36 | 15 | 21 | 0 | 42% (27-58) | 15.2 |
| < 14 min | 29 | 7 | 22 | 0 | 24% (12-42) | 12.6 |
| 14-20 min | 38 | 15 | 23 | 0 | 39% (26-55) | 16.5 |
| >= 20 min | 5 | 3 | 2 | 0 | 60% (23-88) | 21.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3566 | 7715 | 2885 | 15.8 | 8.8/6.8 | 1.9 | 840/115 | 25.0 | 1294/525 | 3.9 | 17 | 83% | 6/54 |
| highland | myr | 3662 | 8974 | 2372 | 15.7 | 9.4/5.3 | 1.9 | 625/337 | 23.9 | 1461/260 | 3.9 | 15 | 93% | 3/55 |
| river | wild | 3621 | 8211 | 2918 | 15.1 | 9.1/5.8 | 2.0 | 1116/65 | 21.2 | 1094/447 | 3.4 | 14 | 85% | 4/54 |
| river | myr | 3747 | 9298 | 2513 | 15.2 | 8.2/5.8 | 1.7 | 569/339 | 26.8 | 1644/309 | 3.6 | 14 | 84% | 8/51 |
| vales | wild | 4354 | 8314 | 3162 | 14.3 | 9.5/4.6 | 2.0 | 580/150 | 22.5 | 1158/477 | 4.1 | 29 | 66% | 18/65 |
| vales | myr | 4325 | 9358 | 2718 | 14.7 | 10.6/3.1 | 2.0 | 501/529 | 30.6 | 1884/344 | 4.7 | 25 | 81% | 9/54 |

