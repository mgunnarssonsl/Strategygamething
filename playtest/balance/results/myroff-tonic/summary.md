# Balance run `myroff-tonic`

- Tested commit: `f6033f9` (2026-12-06T22:01:38Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5,6`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"tonic":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 96 | 41 | 54 | 1 | 43% (34-53) | 14.8 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 96 | 41 | 54 | 1 | 43% (34-53) | 14.8 |
| map highland | 32 | 12 | 20 | 0 | 38% (23-55) | 15.2 |
| map river | 32 | 15 | 17 | 0 | 47% (31-64) | 15.0 |
| map vales | 32 | 14 | 17 | 1 | 45% (29-62) | 14.0 |
| style balanced | 24 | 5 | 18 | 1 | 22% (10-42) | 15.5 |
| style expander | 24 | 10 | 14 | 0 | 42% (24-61) | 15.2 |
| style raider | 24 | 7 | 17 | 0 | 29% (15-49) | 13.8 |
| style warden | 24 | 19 | 5 | 0 | 79% (60-91) | 13.9 |
| crown in seat 0 | 48 | 22 | 25 | 1 | 47% (33-61) | 15.1 |
| crown in seat 1 | 48 | 19 | 29 | 0 | 40% (27-54) | 14.7 |
| < 14 min | 38 | 16 | 22 | 0 | 42% (28-58) | 12.9 |
| 14-20 min | 50 | 20 | 30 | 0 | 40% (28-54) | 15.8 |
| >= 20 min | 8 | 5 | 2 | 1 | 71% (36-92) | 21.2 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3655 | 9038 | 2396 | 15.2 | 9.9/4.5 | 2.1 | 229/442 | 25.8 | 1616/254 | 3.9 | 10 | 91% | 5/64 |
| highland | myr | 3662 | 9204 | 2507 | 16.1 | 9.8/5.5 | 2.0 | 580/381 | 32.2 | 1966/347 | 3.8 | 10 | 97% | 2/62 |
| river | crown | 3819 | 9282 | 2457 | 15.9 | 7.5/7.1 | 1.6 | 463/432 | 26.1 | 1650/272 | 3.5 | 14 | 85% | 8/78 |
| river | myr | 3771 | 9349 | 2487 | 16.0 | 8.4/6.5 | 1.7 | 707/337 | 25.4 | 1556/264 | 3.6 | 14 | 91% | 6/67 |
| vales | crown | 4598 | 9479 | 2550 | 14.2 | 9.3/4.3 | 1.8 | 295/559 | 24.9 | 1557/247 | 4.1 | 27 | 80% | 12/74 |
| vales | myr | 4652 | 9908 | 2578 | 16.0 | 11.3/4.2 | 2.1 | 814/392 | 30.2 | 1859/335 | 3.9 | 26 | 84% | 8/70 |

