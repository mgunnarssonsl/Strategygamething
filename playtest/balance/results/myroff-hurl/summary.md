# Balance run `myroff-hurl`

- Tested commit: `f6033f9` (2026-12-06T22:01:38Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5,6`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"hurl":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 96 | 41 | 53 | 2 | 44% (34-54) | 14.8 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 96 | 41 | 53 | 2 | 44% (34-54) | 14.8 |
| map highland | 32 | 11 | 20 | 1 | 35% (21-53) | 15.1 |
| map river | 32 | 16 | 16 | 0 | 50% (34-66) | 14.9 |
| map vales | 32 | 14 | 17 | 1 | 45% (29-62) | 14.1 |
| style balanced | 24 | 5 | 18 | 1 | 22% (10-42) | 15.5 |
| style expander | 24 | 10 | 14 | 0 | 42% (24-61) | 15.2 |
| style raider | 24 | 7 | 17 | 0 | 29% (15-49) | 13.8 |
| style warden | 24 | 19 | 4 | 1 | 83% (63-93) | 13.5 |
| crown in seat 0 | 48 | 22 | 25 | 1 | 47% (33-61) | 14.9 |
| crown in seat 1 | 48 | 19 | 28 | 1 | 40% (28-55) | 14.8 |
| < 14 min | 38 | 15 | 23 | 0 | 39% (26-55) | 12.9 |
| 14-20 min | 52 | 23 | 29 | 0 | 44% (32-58) | 15.9 |
| >= 20 min | 6 | 3 | 1 | 2 | 75% (30-95) | 23.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3655 | 9038 | 2396 | 15.2 | 9.9/4.5 | 2.1 | 229/442 | 25.8 | 1616/254 | 3.9 | 10 | 90% | 5/63 |
| highland | myr | 3662 | 9204 | 2507 | 16.1 | 9.8/5.5 | 2.0 | 580/381 | 32.2 | 1966/347 | 3.8 | 10 | 94% | 3/63 |
| river | crown | 3819 | 9282 | 2457 | 15.9 | 7.5/7.1 | 1.6 | 463/432 | 26.1 | 1650/272 | 3.5 | 14 | 87% | 9/76 |
| river | myr | 3771 | 9349 | 2487 | 16.0 | 8.4/6.5 | 1.7 | 707/337 | 25.4 | 1556/264 | 3.6 | 14 | 91% | 6/68 |
| vales | crown | 4598 | 9479 | 2550 | 14.2 | 9.3/4.3 | 1.8 | 291/559 | 24.7 | 1542/245 | 4.1 | 27 | 81% | 11/74 |
| vales | myr | 4652 | 9908 | 2579 | 16.0 | 11.3/4.2 | 2.1 | 814/393 | 30.2 | 1863/335 | 3.9 | 26 | 81% | 11/72 |

