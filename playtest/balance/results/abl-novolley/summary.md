# Balance run `abl-novolley`

- Tested commit: `8b89cc6` (2026-12-06T18:44:27Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"skills":{"volley":{"cooldown":1000000}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| wild vs myr | 72 | 19 | 53 | 0 | 26% (18-38) | 14.9 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 19 | 53 | 0 | 26% (18-38) | 14.9 |
| map highland | 24 | 12 | 12 | 0 | 50% (31-69) | 16.5 |
| map river | 24 | 3 | 21 | 0 | 12% (4-31) | 13.7 |
| map vales | 24 | 4 | 20 | 0 | 17% (7-36) | 13.6 |
| style balanced | 18 | 6 | 12 | 0 | 33% (16-56) | 14.6 |
| style expander | 18 | 5 | 13 | 0 | 28% (12-51) | 15.4 |
| style raider | 18 | 2 | 16 | 0 | 11% (3-33) | 12.2 |
| style warden | 18 | 6 | 12 | 0 | 33% (16-56) | 17.2 |
| wild in seat 0 | 36 | 8 | 28 | 0 | 22% (12-38) | 14.4 |
| wild in seat 1 | 36 | 11 | 25 | 0 | 31% (18-47) | 15.2 |
| < 14 min | 31 | 1 | 30 | 0 | 3% (1-16) | 12.0 |
| 14-20 min | 34 | 13 | 21 | 0 | 38% (24-55) | 16.8 |
| >= 20 min | 7 | 5 | 2 | 0 | 71% (36-92) | 21.4 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3571 | 7506 | 2759 | 15.3 | 9.6/5.7 | 2.0 | 712/72 | 21.8 | 1141/463 | 4.1 | 20 | 87% | 7/54 |
| highland | myr | 3656 | 8768 | 2407 | 15.7 | 9.4/5.5 | 1.9 | 550/385 | 26.2 | 1622/291 | 4.1 | 14 | 88% | 5/51 |
| river | wild | 3549 | 7962 | 2804 | 14.3 | 9.1/5.0 | 1.9 | 1033/80 | 12.6 | 667/263 | 3.5 | 14 | 70% | 16/60 |
| river | myr | 3782 | 9341 | 2452 | 15.8 | 7.7/6.9 | 1.7 | 766/313 | 34.6 | 2106/374 | 3.5 | 14 | 90% | 4/50 |
| vales | wild | 4344 | 7953 | 3071 | 12.3 | 8.0/4.2 | 1.7 | 449/165 | 17.3 | 893/370 | 4.6 | 30 | 66% | 18/62 |
| vales | myr | 4320 | 9202 | 2602 | 16.2 | 11.7/4.0 | 2.2 | 469/470 | 37.1 | 2271/401 | 4.8 | 27 | 83% | 7/47 |

