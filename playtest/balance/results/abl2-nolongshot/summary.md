# Balance run `abl2-nolongshot`

- Tested commit: `e457624` (2026-12-06T18:55:13Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"longshot":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 37 | 35 | 0 | 51% (40-63) | 14.8 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 37 | 35 | 0 | 51% (40-63) | 14.8 |
| map highland | 24 | 9 | 15 | 0 | 38% (21-57) | 15.1 |
| map river | 24 | 14 | 10 | 0 | 58% (39-76) | 15.1 |
| map vales | 24 | 14 | 10 | 0 | 58% (39-76) | 14.1 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 14.8 |
| style expander | 18 | 10 | 8 | 0 | 56% (34-75) | 15.5 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 14.4 |
| style warden | 18 | 13 | 5 | 0 | 72% (49-88) | 14.7 |
| crown in seat 0 | 36 | 20 | 16 | 0 | 56% (40-70) | 14.9 |
| crown in seat 1 | 36 | 17 | 19 | 0 | 47% (32-63) | 14.7 |
| < 14 min | 24 | 15 | 9 | 0 | 62% (43-79) | 13.1 |
| 14-20 min | 48 | 22 | 26 | 0 | 46% (33-60) | 15.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3674 | 8626 | 2389 | 15.9 | 9.8/5.1 | 2.0 | 230/498 | 21.1 | 1328/204 | 4.3 | 15 | 82% | 10/55 |
| highland | wild | 3548 | 7562 | 2774 | 16.5 | 10.0/6.3 | 2.0 | 762/55 | 31.1 | 1611/648 | 4.1 | 20 | 91% | 4/47 |
| river | crown | 3875 | 8885 | 2593 | 14.8 | 6.8/6.7 | 1.4 | 323/580 | 29.4 | 1845/296 | 3.4 | 14 | 78% | 14/67 |
| river | wild | 3537 | 8016 | 2843 | 16.0 | 9.7/6.1 | 2.1 | 1112/59 | 20.9 | 1087/440 | 3.6 | 14 | 90% | 5/58 |
| vales | crown | 4320 | 8736 | 2648 | 14.1 | 9.9/3.4 | 2.0 | 312/749 | 26.1 | 1625/249 | 4.6 | 28 | 87% | 5/52 |
| vales | wild | 4326 | 8242 | 3198 | 15.8 | 10.0/5.7 | 2.1 | 494/169 | 26.1 | 1350/549 | 4.8 | 27 | 85% | 6/53 |

