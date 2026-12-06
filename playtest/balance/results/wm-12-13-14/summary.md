# Balance run `wm-12-13-14`

- Tested commit: `edebd73` (2026-12-06T19:15:48Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `12,13,14`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| wild vs myr | 72 | 28 | 44 | 0 | 39% (28-50) | 14.8 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 28 | 44 | 0 | 39% (28-50) | 14.8 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 15.7 |
| map river | 24 | 5 | 19 | 0 | 21% (9-40) | 14.8 |
| map vales | 24 | 10 | 14 | 0 | 42% (24-61) | 13.9 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 16.1 |
| style expander | 18 | 9 | 9 | 0 | 50% (29-71) | 14.2 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 14.5 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 15.1 |
| wild in seat 0 | 36 | 12 | 24 | 0 | 33% (20-50) | 15.7 |
| wild in seat 1 | 36 | 16 | 20 | 0 | 44% (30-60) | 14.1 |
| < 14 min | 28 | 10 | 18 | 0 | 36% (21-54) | 12.8 |
| 14-20 min | 38 | 14 | 24 | 0 | 37% (23-53) | 16.1 |
| >= 20 min | 6 | 4 | 2 | 0 | 67% (30-90) | 21.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3594 | 7888 | 2883 | 15.8 | 9.5/6.2 | 2.0 | 1030/96 | 25.2 | 1321/533 | 4.0 | 14 | 92% | 4/53 |
| highland | myr | 3639 | 8799 | 2426 | 15.2 | 9.1/4.8 | 1.8 | 445/369 | 21.6 | 1346/234 | 4.2 | 14 | 78% | 13/58 |
| river | wild | 3601 | 8161 | 2915 | 16.2 | 9.7/6.3 | 2.1 | 1045/78 | 18.5 | 966/387 | 3.5 | 15 | 83% | 7/60 |
| river | myr | 3780 | 9298 | 2472 | 15.8 | 8.2/6.4 | 1.7 | 822/397 | 29.1 | 1774/323 | 3.6 | 15 | 91% | 5/55 |
| vales | wild | 4350 | 8670 | 3190 | 16.2 | 10.2/6.0 | 2.2 | 718/157 | 29.9 | 1517/632 | 4.3 | 33 | 78% | 10/54 |
| vales | myr | 4322 | 9058 | 2718 | 13.1 | 8.9/3.4 | 1.8 | 462/544 | 26.7 | 1637/293 | 4.7 | 27 | 80% | 5/51 |

