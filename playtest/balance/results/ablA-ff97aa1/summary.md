# Balance run `ablA-ff97aa1`

- Tested commit: `ff97aa1` (2026-12-03T09:04:03Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"wild":{"unitRegenRamp":0}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 31 | 41 | 0 | 43% (32-55) | 15.2 |
| wild vs myr | 72 | 31 | 41 | 0 | 43% (32-55) | 14.4 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 31 | 41 | 0 | 43% (32-55) | 15.2 |
| map highland | 24 | 10 | 14 | 0 | 42% (24-61) | 15.8 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 15.8 |
| map vales | 24 | 7 | 17 | 0 | 29% (15-49) | 13.8 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 15.3 |
| style expander | 18 | 8 | 10 | 0 | 44% (25-66) | 15.1 |
| style raider | 18 | 3 | 15 | 0 | 17% (6-39) | 15.0 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 15.1 |
| crown in seat 0 | 36 | 17 | 19 | 0 | 47% (32-63) | 15.3 |
| crown in seat 1 | 36 | 14 | 22 | 0 | 39% (25-55) | 14.2 |
| < 14 min | 21 | 9 | 12 | 0 | 43% (24-63) | 12.4 |
| 14-20 min | 47 | 19 | 28 | 0 | 40% (28-55) | 15.7 |
| >= 20 min | 4 | 3 | 1 | 0 | 75% (30-95) | 21.9 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3664 | 9073 | 2048 | 14.0 | 9.3/3.6 | 1.9 | 644/531 | 22.2 | 1522/120 | 3.9 | 10 | 89% | 5/53 |
| highland | wild | 3566 | 8160 | 2733 | 16.3 | 10.2/6.0 | 2.1 | 1544/83 | 23.3 | 1239/495 | 3.8 | 11 | 90% | 2/50 |
| river | crown | 3830 | 9270 | 2089 | 15.4 | 8.5/5.7 | 1.7 | 598/531 | 27.1 | 1860/139 | 3.5 | 14 | 85% | 9/59 |
| river | wild | 3553 | 8152 | 2695 | 15.7 | 9.5/6.0 | 2.0 | 1653/53 | 16.2 | 871/334 | 3.5 | 14 | 90% | 5/61 |
| vales | crown | 4320 | 8686 | 2509 | 11.6 | 8.3/2.3 | 1.7 | 149/1018 | 17.8 | 1215/91 | 4.7 | 27 | 77% | 10/53 |
| vales | wild | 4320 | 8394 | 3164 | 17.0 | 12.5/4.5 | 2.5 | 692/136 | 39.0 | 2012/827 | 5.1 | 28 | 76% | 10/55 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 31 | 41 | 0 | 43% (32-55) | 14.4 |
| map highland | 24 | 14 | 10 | 0 | 58% (39-76) | 16.1 |
| map river | 24 | 7 | 17 | 0 | 29% (15-49) | 13.8 |
| map vales | 24 | 10 | 14 | 0 | 42% (24-61) | 13.2 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 14.6 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 14.4 |
| style raider | 18 | 12 | 6 | 0 | 67% (44-84) | 14.6 |
| style warden | 18 | 5 | 13 | 0 | 28% (12-51) | 13.9 |
| wild in seat 0 | 36 | 12 | 24 | 0 | 33% (20-50) | 14.7 |
| wild in seat 1 | 36 | 19 | 17 | 0 | 53% (37-68) | 14.1 |
| < 14 min | 31 | 12 | 19 | 0 | 39% (24-56) | 12.5 |
| 14-20 min | 34 | 15 | 19 | 0 | 44% (29-61) | 15.3 |
| >= 20 min | 7 | 4 | 3 | 0 | 57% (25-84) | 21.0 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3588 | 8235 | 2715 | 16.7 | 10.7/5.9 | 2.2 | 1617/65 | 27.8 | 1459/589 | 3.7 | 10 | 94% | 3/52 |
| highland | myr | 3649 | 9137 | 2188 | 14.5 | 9.8/3.8 | 2.0 | 1081/496 | 17.5 | 1150/166 | 3.8 | 10 | 94% | 3/50 |
| river | wild | 3555 | 8073 | 2734 | 15.9 | 9.3/6.3 | 1.9 | 1646/104 | 12.8 | 682/264 | 3.5 | 14 | 81% | 10/63 |
| river | myr | 3767 | 9283 | 2248 | 15.6 | 8.1/6.2 | 1.6 | 1294/492 | 30.2 | 1929/278 | 3.5 | 14 | 88% | 7/58 |
| vales | wild | 4331 | 8228 | 3124 | 15.3 | 10.0/5.2 | 2.0 | 748/172 | 30.5 | 1564/636 | 4.6 | 31 | 69% | 15/62 |
| vales | myr | 4320 | 8813 | 2525 | 11.5 | 8.7/1.9 | 1.8 | 478/688 | 22.9 | 1464/222 | 4.6 | 28 | 69% | 17/59 |

