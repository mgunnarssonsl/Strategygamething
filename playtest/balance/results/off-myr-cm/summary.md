# Balance run `off-myr-cm`

- Tested commit: `191d079` (2026-12-06T21:47:21Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units": {"thornguard": {"hp": 370}, "slinger": {"cost": {"wood": 35}}, "tender": {"chopSeconds": 0.95}}, "skills": {"bellow": {"cooldown": 1000000}, "javelin": {"cooldown": 1000000}, "tonic": {"cooldown": 1000000}, "hurl": {"cooldown": 1000000}, "scent": {"cooldown": 1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 33 | 36 | 3 | 48% (36-59) | 14.4 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 33 | 36 | 3 | 48% (36-59) | 14.4 |
| map highland | 24 | 9 | 14 | 1 | 39% (22-59) | 14.9 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 15.1 |
| map vales | 24 | 12 | 10 | 2 | 55% (35-73) | 14.0 |
| style balanced | 18 | 10 | 7 | 1 | 59% (36-78) | 15.4 |
| style expander | 18 | 5 | 11 | 2 | 31% (14-56) | 16.4 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 13.9 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 13.9 |
| crown in seat 0 | 36 | 17 | 16 | 3 | 52% (35-67) | 14.7 |
| crown in seat 1 | 36 | 16 | 20 | 0 | 44% (30-60) | 14.3 |
| < 14 min | 29 | 14 | 15 | 0 | 48% (31-66) | 13.2 |
| 14-20 min | 35 | 17 | 18 | 0 | 49% (33-64) | 15.6 |
| >= 20 min | 8 | 2 | 3 | 3 | 40% (12-77) | 24.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3652 | 8989 | 2381 | 14.9 | 10.0/4.1 | 2.0 | 263/421 | 27.2 | 1705/266 | 3.9 | 10 | 89% | 4/45 |
| highland | myr | 3665 | 9199 | 2472 | 15.9 | 9.7/5.5 | 2.0 | 609/355 | 30.0 | 1847/328 | 3.8 | 10 | 96% | 2/48 |
| river | crown | 3826 | 9285 | 2470 | 16.0 | 7.8/7.2 | 1.7 | 501/445 | 26.6 | 1682/277 | 3.5 | 14 | 89% | 6/53 |
| river | myr | 3777 | 9375 | 2474 | 16.2 | 8.2/6.8 | 1.7 | 748/370 | 27.1 | 1658/282 | 3.6 | 14 | 94% | 3/50 |
| vales | crown | 4650 | 9775 | 2512 | 16.0 | 10.9/4.4 | 2.0 | 352/486 | 29.6 | 1866/300 | 4.0 | 27 | 78% | 11/64 |
| vales | myr | 4651 | 9811 | 2637 | 16.0 | 11.3/4.3 | 2.2 | 815/480 | 23.7 | 1467/267 | 3.9 | 27 | 81% | 8/52 |

