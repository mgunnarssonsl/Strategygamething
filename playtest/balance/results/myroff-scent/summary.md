# Balance run `myroff-scent`

- Tested commit: `f6033f9` (2026-12-06T22:01:38Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5,6`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"scent":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 96 | 39 | 56 | 1 | 41% (32-51) | 14.7 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 96 | 39 | 56 | 1 | 41% (32-51) | 14.7 |
| map highland | 32 | 11 | 20 | 1 | 35% (21-53) | 15.2 |
| map river | 32 | 16 | 16 | 0 | 50% (34-66) | 14.9 |
| map vales | 32 | 12 | 20 | 0 | 38% (23-55) | 13.6 |
| style balanced | 24 | 5 | 19 | 0 | 21% (9-40) | 15.0 |
| style expander | 24 | 9 | 15 | 0 | 38% (21-57) | 15.3 |
| style raider | 24 | 6 | 18 | 0 | 25% (12-45) | 13.6 |
| style warden | 24 | 19 | 4 | 1 | 83% (63-93) | 13.5 |
| crown in seat 0 | 48 | 19 | 29 | 0 | 40% (27-54) | 14.3 |
| crown in seat 1 | 48 | 20 | 27 | 1 | 43% (30-57) | 14.9 |
| < 14 min | 41 | 16 | 25 | 0 | 39% (26-54) | 12.9 |
| 14-20 min | 50 | 20 | 30 | 0 | 40% (28-54) | 15.8 |
| >= 20 min | 5 | 3 | 1 | 1 | 75% (30-95) | 24.2 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3655 | 9037 | 2395 | 15.3 | 10.0/4.5 | 2.1 | 257/443 | 25.2 | 1578/249 | 3.9 | 10 | 89% | 6/64 |
| highland | myr | 3662 | 9199 | 2511 | 16.1 | 9.8/5.5 | 2.0 | 599/388 | 31.1 | 1906/338 | 3.8 | 10 | 94% | 3/64 |
| river | crown | 3819 | 9282 | 2457 | 15.9 | 7.5/7.1 | 1.6 | 463/432 | 26.1 | 1650/272 | 3.5 | 14 | 87% | 9/78 |
| river | myr | 3771 | 9349 | 2487 | 16.0 | 8.4/6.5 | 1.7 | 707/337 | 25.4 | 1556/264 | 3.6 | 14 | 94% | 4/68 |
| vales | crown | 4598 | 9562 | 2517 | 14.2 | 9.4/4.3 | 1.9 | 317/510 | 25.3 | 1585/252 | 4.1 | 27 | 80% | 11/71 |
| vales | myr | 4652 | 9784 | 2604 | 15.5 | 11.0/3.8 | 2.1 | 759/409 | 29.5 | 1819/329 | 3.9 | 26 | 79% | 12/72 |

