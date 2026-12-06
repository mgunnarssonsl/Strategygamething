# Balance run `off-crown-cm`

- Tested commit: `191d079` (2026-12-06T21:47:21Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units": {"thornguard": {"hp": 370}, "slinger": {"cost": {"wood": 35}}, "tender": {"chopSeconds": 0.95}}, "skills": {"shieldwall": {"cooldown": 1000000}, "longshot": {"cooldown": 1000000}, "lancecharge": {"cooldown": 1000000}, "rescue": {"cooldown": 1000000}, "deploy": {"cooldown": 1000000}, "spyglass": {"cooldown": 1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 29 | 43 | 0 | 40% (30-52) | 15.3 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 29 | 43 | 0 | 40% (30-52) | 15.3 |
| map highland | 24 | 8 | 16 | 0 | 33% (18-53) | 15.7 |
| map river | 24 | 12 | 12 | 0 | 50% (31-69) | 15.8 |
| map vales | 24 | 9 | 15 | 0 | 38% (21-57) | 14.0 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 15.7 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 17.0 |
| style raider | 18 | 6 | 12 | 0 | 33% (16-56) | 13.5 |
| style warden | 18 | 11 | 7 | 0 | 61% (39-80) | 15.4 |
| crown in seat 0 | 36 | 16 | 20 | 0 | 44% (30-60) | 16.5 |
| crown in seat 1 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.6 |
| < 14 min | 24 | 12 | 12 | 0 | 50% (31-69) | 13.0 |
| 14-20 min | 40 | 16 | 24 | 0 | 40% (26-55) | 16.4 |
| >= 20 min | 8 | 1 | 7 | 0 | 12% (2-47) | 20.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3644 | 9024 | 2412 | 15.3 | 10.0/4.1 | 2.1 | 235/465 | 23.7 | 1501/237 | 3.9 | 10 | 98% | 1/46 |
| highland | myr | 3662 | 9214 | 2494 | 15.9 | 9.8/5.3 | 2.0 | 587/387 | 27.8 | 1708/298 | 3.8 | 10 | 93% | 3/46 |
| river | crown | 3827 | 9319 | 2486 | 16.4 | 8.0/7.3 | 1.7 | 442/448 | 27.4 | 1736/280 | 3.5 | 14 | 90% | 4/58 |
| river | myr | 3775 | 9373 | 2478 | 16.2 | 8.3/6.7 | 1.7 | 829/384 | 22.8 | 1388/247 | 3.6 | 14 | 88% | 5/52 |
| vales | crown | 4650 | 9763 | 2485 | 14.9 | 10.0/4.3 | 1.9 | 322/505 | 28.3 | 1770/282 | 4.0 | 27 | 80% | 7/54 |
| vales | myr | 4643 | 9625 | 2580 | 15.7 | 11.7/3.4 | 2.1 | 817/455 | 28.2 | 1750/311 | 3.9 | 26 | 93% | 4/56 |

