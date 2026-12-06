# Balance run `off-crown-cw`

- Tested commit: `191d079` (2026-12-06T21:47:21Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units": {"thornguard": {"hp": 370}, "slinger": {"cost": {"wood": 35}}, "tender": {"chopSeconds": 0.95}}, "skills": {"shieldwall": {"cooldown": 1000000}, "longshot": {"cooldown": 1000000}, "lancecharge": {"cooldown": 1000000}, "rescue": {"cooldown": 1000000}, "deploy": {"cooldown": 1000000}, "spyglass": {"cooldown": 1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 24 | 46 | 2 | 34% (24-46) | 14.1 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 24 | 46 | 2 | 34% (24-46) | 14.1 |
| map highland | 24 | 6 | 17 | 1 | 26% (13-46) | 15.8 |
| map river | 24 | 8 | 16 | 0 | 33% (18-53) | 14.0 |
| map vales | 24 | 10 | 13 | 1 | 43% (26-63) | 12.9 |
| style balanced | 18 | 4 | 13 | 1 | 24% (10-47) | 13.9 |
| style expander | 18 | 3 | 14 | 1 | 18% (6-41) | 15.5 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 13.5 |
| style warden | 18 | 12 | 6 | 0 | 67% (44-84) | 14.1 |
| crown in seat 0 | 36 | 12 | 22 | 2 | 35% (21-52) | 14.3 |
| crown in seat 1 | 36 | 12 | 24 | 0 | 33% (20-50) | 13.5 |
| < 14 min | 36 | 13 | 23 | 0 | 36% (22-52) | 12.8 |
| 14-20 min | 33 | 11 | 22 | 0 | 33% (20-50) | 16.1 |
| >= 20 min | 3 | 0 | 1 | 2 | 0% (0-79) | 35.0 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3653 | 8460 | 2323 | 15.3 | 9.4/4.7 | 2.0 | 235/472 | 18.4 | 1165/184 | 4.3 | 15 | 89% | 5/53 |
| highland | wild | 3570 | 7574 | 2667 | 16.0 | 9.7/6.2 | 2.0 | 611/67 | 34.2 | 1743/605 | 4.1 | 20 | 89% | 3/44 |
| river | crown | 3875 | 8984 | 2520 | 15.2 | 6.9/7.1 | 1.4 | 401/556 | 22.5 | 1432/235 | 3.4 | 14 | 82% | 8/61 |
| river | wild | 3582 | 8107 | 2821 | 16.5 | 9.6/6.5 | 2.0 | 815/71 | 30.4 | 1557/540 | 3.5 | 14 | 92% | 3/50 |
| vales | crown | 4320 | 8528 | 2714 | 12.9 | 8.7/3.5 | 1.9 | 286/811 | 25.2 | 1562/236 | 4.7 | 28 | 72% | 13/60 |
| vales | wild | 4332 | 8515 | 3065 | 17.1 | 11.5/5.6 | 2.5 | 392/164 | 30.6 | 1579/546 | 4.6 | 27 | 91% | 4/45 |

