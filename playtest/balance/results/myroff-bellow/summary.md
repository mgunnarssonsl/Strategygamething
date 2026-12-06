# Balance run `myroff-bellow`

- Tested commit: `f6033f9` (2026-12-06T22:01:38Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5,6`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"bellow":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 96 | 41 | 51 | 4 | 45% (35-55) | 14.8 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 96 | 41 | 51 | 4 | 45% (35-55) | 14.8 |
| map highland | 32 | 10 | 20 | 2 | 33% (19-51) | 14.6 |
| map river | 32 | 16 | 16 | 0 | 50% (34-66) | 15.0 |
| map vales | 32 | 15 | 15 | 2 | 50% (33-67) | 13.8 |
| style balanced | 24 | 9 | 14 | 1 | 39% (22-59) | 15.5 |
| style expander | 24 | 10 | 13 | 1 | 43% (26-63) | 16.2 |
| style raider | 24 | 7 | 17 | 0 | 29% (15-49) | 13.9 |
| style warden | 24 | 15 | 7 | 2 | 68% (47-84) | 13.3 |
| crown in seat 0 | 48 | 25 | 20 | 3 | 56% (41-69) | 14.8 |
| crown in seat 1 | 48 | 16 | 31 | 1 | 34% (22-48) | 14.8 |
| < 14 min | 41 | 18 | 23 | 0 | 44% (30-59) | 12.7 |
| 14-20 min | 47 | 22 | 25 | 0 | 47% (33-61) | 16.2 |
| >= 20 min | 8 | 1 | 3 | 4 | 25% (5-70) | 29.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3655 | 9025 | 2397 | 15.0 | 9.8/4.5 | 2.0 | 236/432 | 24.7 | 1552/246 | 3.9 | 10 | 83% | 10/64 |
| highland | myr | 3662 | 9190 | 2483 | 16.0 | 9.8/5.2 | 2.0 | 515/352 | 33.4 | 2032/355 | 3.8 | 10 | 97% | 2/62 |
| river | crown | 3821 | 9282 | 2435 | 15.7 | 7.2/7.4 | 1.5 | 436/408 | 27.8 | 1768/291 | 3.5 | 14 | 93% | 4/68 |
| river | myr | 3771 | 9352 | 2481 | 16.0 | 8.4/6.5 | 1.7 | 679/334 | 25.2 | 1553/260 | 3.6 | 14 | 96% | 3/69 |
| vales | crown | 4598 | 9467 | 2523 | 14.4 | 9.4/4.3 | 1.8 | 259/512 | 27.9 | 1743/276 | 4.1 | 27 | 79% | 13/75 |
| vales | myr | 4652 | 9862 | 2590 | 16.0 | 10.7/4.6 | 2.1 | 780/392 | 27.8 | 1708/312 | 3.9 | 26 | 82% | 11/74 |

