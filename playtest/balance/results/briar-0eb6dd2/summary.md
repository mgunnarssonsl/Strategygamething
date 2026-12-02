# Balance run `briar-0eb6dd2`

- Tested commit: `0eb6dd2` (2026-12-02T18:40:26Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 31 | 41 | 0 | 43% (32-55) | 15.1 |
| wild vs myr | 72 | 30 | 40 | 2 | 43% (32-55) | 14.8 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 31 | 41 | 0 | 43% (32-55) | 15.1 |
| map highland | 24 | 9 | 15 | 0 | 38% (21-57) | 16.4 |
| map river | 24 | 17 | 7 | 0 | 71% (51-85) | 14.5 |
| map vales | 24 | 5 | 19 | 0 | 21% (9-40) | 13.4 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 14.7 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 15.7 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 14.5 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 15.0 |
| crown in seat 0 | 36 | 19 | 17 | 0 | 53% (37-68) | 15.2 |
| crown in seat 1 | 36 | 12 | 24 | 0 | 33% (20-50) | 14.6 |
| < 14 min | 28 | 14 | 14 | 0 | 50% (33-67) | 12.8 |
| 14-20 min | 42 | 17 | 25 | 0 | 40% (27-56) | 16.1 |
| >= 20 min | 2 | 0 | 2 | 0 | 0% (0-66) | 20.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3664 | 9071 | 2027 | 14.5 | 9.9/3.5 | 2.0 | 688/564 | 22.7 | 1561/122 | 3.9 | 10 | 100% | 0/49 |
| highland | wild | 3566 | 8182 | 2726 | 16.8 | 10.6/5.9 | 2.2 | 1631/93 | 23.1 | 1219/485 | 3.8 | 11 | 92% | 4/52 |
| river | crown | 3830 | 9253 | 2092 | 15.5 | 8.3/5.6 | 1.6 | 521/520 | 31.4 | 2149/145 | 3.5 | 14 | 82% | 9/61 |
| river | wild | 3553 | 8160 | 2684 | 16.0 | 9.8/6.2 | 2.0 | 1680/55 | 15.5 | 846/326 | 3.5 | 14 | 90% | 6/60 |
| vales | crown | 4320 | 8710 | 2512 | 10.9 | 8.1/2.1 | 1.8 | 186/1040 | 16.0 | 1092/93 | 4.7 | 27 | 72% | 14/60 |
| vales | wild | 4320 | 8411 | 3136 | 17.2 | 13.1/4.0 | 2.5 | 733/133 | 39.1 | 2001/837 | 5.1 | 28 | 85% | 6/54 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 30 | 40 | 2 | 43% (32-55) | 14.8 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 16.3 |
| map river | 24 | 7 | 17 | 0 | 29% (15-49) | 14.5 |
| map vales | 24 | 10 | 12 | 2 | 45% (27-65) | 13.7 |
| style balanced | 18 | 7 | 10 | 1 | 41% (22-64) | 14.4 |
| style expander | 18 | 8 | 9 | 1 | 47% (26-69) | 15.8 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 14.5 |
| style warden | 18 | 5 | 13 | 0 | 28% (12-51) | 14.8 |
| wild in seat 0 | 36 | 14 | 21 | 1 | 40% (26-56) | 14.9 |
| wild in seat 1 | 36 | 16 | 19 | 1 | 46% (30-62) | 14.5 |
| < 14 min | 24 | 10 | 14 | 0 | 42% (24-61) | 12.0 |
| 14-20 min | 40 | 16 | 24 | 0 | 40% (26-55) | 15.8 |
| >= 20 min | 8 | 4 | 2 | 2 | 67% (30-90) | 22.0 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3588 | 8234 | 2728 | 16.9 | 10.5/6.2 | 2.2 | 1672/69 | 27.5 | 1440/579 | 3.7 | 10 | 87% | 5/54 |
| highland | myr | 3649 | 9142 | 2175 | 14.7 | 9.7/3.9 | 2.0 | 1031/464 | 18.7 | 1227/179 | 3.8 | 10 | 86% | 6/50 |
| river | wild | 3555 | 8065 | 2748 | 15.9 | 9.2/6.3 | 1.9 | 1494/82 | 12.7 | 683/274 | 3.5 | 14 | 69% | 16/67 |
| river | myr | 3767 | 9306 | 2252 | 16.0 | 8.9/6.0 | 1.8 | 1337/512 | 28.4 | 1829/245 | 3.5 | 14 | 91% | 3/53 |
| vales | wild | 4331 | 8394 | 3120 | 16.4 | 11.0/5.3 | 2.2 | 811/155 | 34.4 | 1768/731 | 4.6 | 31 | 78% | 13/60 |
| vales | myr | 4320 | 8698 | 2515 | 11.0 | 8.4/1.9 | 1.8 | 358/697 | 19.6 | 1243/189 | 4.6 | 28 | 68% | 16/59 |

