# Balance run `mix-a`

- Tested commit: `d7dfd24` (2026-12-06T22:09:13Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `3,4,5`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":350},"slinger":{"cost":{"wood":40}},"tender":{"chopSeconds":0.95}},"skills":{"bellow":{"cooldown":26,"taunt":2},"javelin":{"damage":15,"cooldown":16},"tonic":{"heal":50,"cooldown":22},"hurl":{"damage":40,"stun":0.5},"scent":{"cooldown":35}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 28 | 41 | 3 | 41% (30-52) | 14.4 |
| crown vs wild | 72 | 26 | 45 | 1 | 37% (26-48) | 14.7 |
| wild vs myr | 72 | 30 | 42 | 0 | 42% (31-53) | 14.9 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 28 | 41 | 3 | 41% (30-52) | 14.4 |
| map highland | 24 | 8 | 14 | 2 | 36% (20-57) | 16.4 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.7 |
| map vales | 24 | 11 | 12 | 1 | 48% (29-67) | 13.8 |
| style balanced | 18 | 5 | 13 | 0 | 28% (12-51) | 15.4 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 16.3 |
| style raider | 18 | 4 | 14 | 0 | 22% (9-45) | 13.7 |
| style warden | 18 | 13 | 2 | 3 | 87% (62-96) | 13.8 |
| crown in seat 0 | 36 | 15 | 21 | 0 | 42% (27-58) | 14.1 |
| crown in seat 1 | 36 | 13 | 20 | 3 | 39% (25-56) | 16.1 |
| < 14 min | 29 | 11 | 18 | 0 | 38% (23-56) | 12.8 |
| 14-20 min | 36 | 15 | 21 | 0 | 42% (27-58) | 16.3 |
| >= 20 min | 7 | 2 | 2 | 3 | 50% (15-85) | 23.6 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3652 | 9007 | 2403 | 14.8 | 9.6/4.2 | 2.0 | 283/469 | 20.8 | 1316/208 | 3.9 | 10 | 85% | 7/48 |
| highland | myr | 3666 | 9216 | 2497 | 16.0 | 9.7/5.5 | 2.0 | 629/386 | 31.5 | 1951/356 | 3.8 | 10 | 86% | 6/49 |
| river | crown | 3825 | 9319 | 2462 | 16.1 | 7.7/7.3 | 1.7 | 575/452 | 23.3 | 1496/250 | 3.5 | 14 | 93% | 4/55 |
| river | myr | 3777 | 9354 | 2463 | 15.8 | 8.2/6.4 | 1.7 | 841/348 | 26.9 | 1671/278 | 3.6 | 14 | 90% | 4/50 |
| vales | crown | 4650 | 9634 | 2525 | 13.9 | 9.5/3.8 | 1.9 | 326/494 | 24.6 | 1556/251 | 4.0 | 27 | 75% | 11/57 |
| vales | myr | 4651 | 9739 | 2640 | 15.6 | 11.0/4.0 | 2.1 | 792/482 | 29.0 | 1800/314 | 3.9 | 27 | 83% | 6/52 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 26 | 45 | 1 | 37% (26-48) | 14.7 |
| map highland | 24 | 6 | 17 | 1 | 26% (13-46) | 15.7 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 14.6 |
| map vales | 24 | 11 | 13 | 0 | 46% (28-65) | 13.8 |
| style balanced | 18 | 4 | 14 | 0 | 22% (9-45) | 14.6 |
| style expander | 18 | 6 | 12 | 0 | 33% (16-56) | 15.7 |
| style raider | 18 | 9 | 9 | 0 | 50% (29-71) | 14.1 |
| style warden | 18 | 7 | 10 | 1 | 41% (22-64) | 14.5 |
| crown in seat 0 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.9 |
| crown in seat 1 | 36 | 13 | 22 | 1 | 37% (23-54) | 14.6 |
| < 14 min | 27 | 12 | 15 | 0 | 44% (28-63) | 12.5 |
| 14-20 min | 38 | 11 | 27 | 0 | 29% (17-45) | 15.6 |
| >= 20 min | 7 | 3 | 3 | 1 | 50% (19-81) | 21.8 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3626 | 8487 | 2346 | 15.7 | 9.9/4.7 | 2.0 | 352/462 | 22.1 | 1392/220 | 4.5 | 16 | 80% | 13/65 |
| highland | wild | 3552 | 7462 | 2704 | 15.2 | 9.7/5.5 | 2.0 | 638/81 | 33.1 | 1698/623 | 4.1 | 21 | 88% | 4/49 |
| river | crown | 3875 | 8716 | 2650 | 14.5 | 6.3/6.8 | 1.3 | 378/685 | 24.5 | 1557/255 | 3.4 | 14 | 80% | 12/61 |
| river | wild | 3562 | 8068 | 2837 | 16.3 | 9.5/6.7 | 2.0 | 880/68 | 27.2 | 1394/511 | 3.5 | 14 | 93% | 2/54 |
| vales | crown | 4320 | 8748 | 2564 | 12.5 | 8.3/3.2 | 1.8 | 266/659 | 25.3 | 1617/243 | 4.6 | 28 | 76% | 9/50 |
| vales | wild | 4332 | 8217 | 3120 | 16.5 | 11.5/5.0 | 2.4 | 373/244 | 30.2 | 1547/571 | 4.7 | 28 | 91% | 2/54 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 30 | 42 | 0 | 42% (31-53) | 14.9 |
| map highland | 24 | 13 | 11 | 0 | 54% (35-72) | 15.3 |
| map river | 24 | 9 | 15 | 0 | 38% (21-57) | 15.2 |
| map vales | 24 | 8 | 16 | 0 | 33% (18-53) | 14.1 |
| style balanced | 18 | 8 | 10 | 0 | 44% (25-66) | 15.5 |
| style expander | 18 | 9 | 9 | 0 | 50% (29-71) | 14.4 |
| style raider | 18 | 4 | 14 | 0 | 22% (9-45) | 14.0 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 15.3 |
| wild in seat 0 | 36 | 15 | 21 | 0 | 42% (27-58) | 14.8 |
| wild in seat 1 | 36 | 15 | 21 | 0 | 42% (27-58) | 15.2 |
| < 14 min | 23 | 3 | 20 | 0 | 13% (5-32) | 12.0 |
| 14-20 min | 45 | 25 | 20 | 0 | 56% (41-69) | 15.6 |
| >= 20 min | 4 | 2 | 2 | 0 | 50% (15-85) | 21.2 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3577 | 7429 | 2630 | 14.0 | 8.5/5.5 | 1.9 | 612/59 | 28.3 | 1453/532 | 4.2 | 20 | 93% | 2/46 |
| highland | myr | 3671 | 8985 | 2439 | 17.2 | 10.0/6.6 | 2.0 | 559/393 | 28.6 | 1775/327 | 4.2 | 13 | 94% | 3/49 |
| river | wild | 3569 | 8035 | 2757 | 15.5 | 9.4/6.0 | 2.0 | 925/74 | 21.2 | 1092/400 | 3.5 | 14 | 88% | 7/58 |
| river | myr | 3778 | 9272 | 2476 | 15.1 | 7.7/6.5 | 1.7 | 776/359 | 28.2 | 1734/300 | 3.5 | 14 | 86% | 6/58 |
| vales | wild | 4349 | 8328 | 3112 | 14.7 | 8.7/5.9 | 1.9 | 507/198 | 28.4 | 1444/533 | 4.3 | 28 | 81% | 9/58 |
| vales | myr | 4320 | 9161 | 2550 | 14.7 | 11.2/3.0 | 2.2 | 373/511 | 32.6 | 1982/317 | 4.8 | 28 | 88% | 3/43 |

