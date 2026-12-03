# Balance run `ablB-ff97aa1`

- Tested commit: `ff97aa1` (2026-12-03T09:04:03Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"wild":{"howlRegenDelay":8}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 23 | 48 | 1 | 32% (23-44) | 15.4 |
| wild vs myr | 72 | 46 | 26 | 0 | 64% (52-74) | 15.3 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 23 | 48 | 1 | 32% (23-44) | 15.4 |
| map highland | 24 | 4 | 20 | 0 | 17% (7-36) | 16.4 |
| map river | 24 | 13 | 11 | 0 | 54% (35-72) | 15.2 |
| map vales | 24 | 6 | 17 | 1 | 26% (13-46) | 13.6 |
| style balanced | 18 | 3 | 15 | 0 | 17% (6-39) | 15.2 |
| style expander | 18 | 6 | 11 | 1 | 35% (17-59) | 17.8 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 14.0 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 14.9 |
| crown in seat 0 | 36 | 12 | 23 | 1 | 34% (21-51) | 14.9 |
| crown in seat 1 | 36 | 11 | 25 | 0 | 31% (18-47) | 15.6 |
| < 14 min | 26 | 11 | 15 | 0 | 42% (26-61) | 12.3 |
| 14-20 min | 38 | 11 | 27 | 0 | 29% (17-45) | 16.4 |
| >= 20 min | 8 | 1 | 6 | 1 | 14% (3-51) | 23.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3666 | 9048 | 1994 | 13.2 | 9.3/2.9 | 2.0 | 579/523 | 17.1 | 1179/86 | 3.9 | 10 | 94% | 3/48 |
| highland | wild | 3564 | 8110 | 2710 | 16.1 | 10.1/6.0 | 2.1 | 1504/63 | 29.7 | 1554/635 | 3.8 | 11 | 92% | 3/53 |
| river | crown | 3830 | 9260 | 2089 | 15.0 | 8.3/5.3 | 1.6 | 600/528 | 25.8 | 1769/130 | 3.5 | 14 | 88% | 7/58 |
| river | wild | 3553 | 8201 | 2701 | 16.6 | 10.4/6.0 | 2.2 | 1691/57 | 19.7 | 1033/402 | 3.5 | 14 | 95% | 3/57 |
| vales | crown | 4320 | 8752 | 2465 | 11.5 | 8.8/2.0 | 1.8 | 176/1017 | 17.6 | 1202/89 | 4.7 | 27 | 80% | 10/50 |
| vales | wild | 4322 | 8376 | 3167 | 17.2 | 12.6/4.6 | 2.4 | 716/141 | 39.0 | 2007/830 | 5.1 | 28 | 79% | 8/58 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 46 | 26 | 0 | 64% (52-74) | 15.3 |
| map highland | 24 | 21 | 3 | 0 | 88% (69-96) | 16.5 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 15.3 |
| map vales | 24 | 13 | 11 | 0 | 54% (35-72) | 12.9 |
| style balanced | 18 | 11 | 7 | 0 | 61% (39-80) | 15.8 |
| style expander | 18 | 15 | 3 | 0 | 83% (61-94) | 15.9 |
| style raider | 18 | 13 | 5 | 0 | 72% (49-88) | 14.4 |
| style warden | 18 | 7 | 11 | 0 | 39% (20-61) | 15.2 |
| wild in seat 0 | 36 | 22 | 14 | 0 | 61% (45-75) | 15.5 |
| wild in seat 1 | 36 | 24 | 12 | 0 | 67% (50-80) | 14.5 |
| < 14 min | 20 | 11 | 9 | 0 | 55% (34-74) | 12.1 |
| 14-20 min | 45 | 31 | 14 | 0 | 69% (54-80) | 15.8 |
| >= 20 min | 7 | 4 | 3 | 0 | 57% (25-84) | 23.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3587 | 8221 | 2737 | 16.8 | 10.8/5.9 | 2.2 | 1573/91 | 27.2 | 1424/575 | 3.7 | 10 | 98% | 0/48 |
| highland | myr | 3632 | 9115 | 2165 | 15.0 | 10.0/3.8 | 2.0 | 992/456 | 17.8 | 1182/168 | 3.9 | 10 | 89% | 5/47 |
| river | wild | 3554 | 8125 | 2738 | 16.7 | 9.9/6.6 | 2.1 | 1608/84 | 19.0 | 1015/400 | 3.5 | 14 | 92% | 4/59 |
| river | myr | 3768 | 9198 | 2250 | 14.9 | 8.7/4.9 | 1.7 | 1138/440 | 21.8 | 1409/219 | 3.5 | 14 | 88% | 7/59 |
| vales | wild | 4331 | 8319 | 3094 | 15.5 | 10.6/4.8 | 2.1 | 788/150 | 31.4 | 1611/672 | 4.6 | 30 | 72% | 13/54 |
| vales | myr | 4320 | 8855 | 2511 | 11.1 | 8.1/2.3 | 1.6 | 415/642 | 23.2 | 1492/200 | 4.6 | 28 | 72% | 14/58 |

