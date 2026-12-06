# Balance run `off-wild-cw`

- Tested commit: `191d079` (2026-12-06T21:47:21Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units": {"thornguard": {"hp": 370}, "slinger": {"cost": {"wood": 35}}, "tender": {"chopSeconds": 0.95}}, "skills": {"takeroot": {"cooldown": 1000000}, "volley": {"cooldown": 1000000}, "antlercharge": {"cooldown": 1000000}, "lifelink": {"cooldown": 1000000}, "graspingroots": {"cooldown": 1000000}, "prowl": {"cooldown": 1000000}, "huntmark": {"cooldown": 1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 26 | 43 | 3 | 38% (27-49) | 14.5 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 26 | 43 | 3 | 38% (27-49) | 14.5 |
| map highland | 24 | 6 | 15 | 3 | 29% (14-50) | 16.3 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.5 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.1 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 14.5 |
| style expander | 18 | 4 | 14 | 0 | 22% (9-45) | 15.6 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 13.3 |
| style warden | 18 | 9 | 6 | 3 | 60% (36-80) | 15.7 |
| crown in seat 0 | 36 | 13 | 21 | 2 | 38% (24-55) | 14.3 |
| crown in seat 1 | 36 | 13 | 22 | 1 | 37% (23-54) | 14.9 |
| < 14 min | 29 | 9 | 20 | 0 | 31% (17-49) | 12.1 |
| 14-20 min | 37 | 16 | 21 | 0 | 43% (29-59) | 16.1 |
| >= 20 min | 6 | 1 | 2 | 3 | 33% (6-79) | 30.5 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3637 | 8509 | 2336 | 14.6 | 9.6/4.3 | 2.0 | 217/452 | 21.7 | 1376/220 | 4.4 | 15 | 84% | 8/51 |
| highland | wild | 3558 | 7686 | 2666 | 16.3 | 10.2/6.0 | 2.2 | 625/57 | 33.9 | 1734/600 | 4.1 | 19 | 89% | 4/44 |
| river | crown | 3874 | 8979 | 2540 | 14.6 | 6.2/7.0 | 1.2 | 382/515 | 22.7 | 1446/238 | 3.4 | 14 | 70% | 17/63 |
| river | wild | 3580 | 8165 | 2778 | 16.8 | 10.3/6.3 | 2.2 | 865/48 | 28.7 | 1487/518 | 3.5 | 14 | 94% | 3/50 |
| vales | crown | 4320 | 8822 | 2507 | 11.8 | 8.1/3.0 | 1.6 | 368/633 | 25.5 | 1595/243 | 4.7 | 29 | 78% | 8/46 |
| vales | wild | 4365 | 8485 | 3046 | 15.0 | 9.8/5.1 | 2.1 | 609/181 | 37.0 | 1905/669 | 4.1 | 27 | 75% | 12/56 |

