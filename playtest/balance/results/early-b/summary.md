# Balance run `early-b`

- Tested commit: `effef35` (2026-12-06T21:26:13Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":380,"armor":2},"slinger":{"hp":270,"cost":{"wood":35}},"tender":{"chopSeconds":0.95}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs wild | 72 | 16 | 55 | 1 | 23% (14-34) | 14.2 |
| wild vs myr | 72 | 41 | 31 | 0 | 57% (45-68) | 13.8 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 16 | 55 | 1 | 23% (14-34) | 14.2 |
| map highland | 24 | 2 | 22 | 0 | 8% (2-26) | 15.1 |
| map river | 24 | 6 | 18 | 0 | 25% (12-45) | 13.9 |
| map vales | 24 | 8 | 15 | 1 | 35% (19-55) | 13.6 |
| style balanced | 18 | 2 | 15 | 1 | 12% (3-34) | 14.5 |
| style expander | 18 | 2 | 16 | 0 | 11% (3-33) | 14.0 |
| style raider | 18 | 4 | 14 | 0 | 22% (9-45) | 14.3 |
| style warden | 18 | 8 | 10 | 0 | 44% (25-66) | 14.1 |
| crown in seat 0 | 36 | 7 | 28 | 1 | 20% (10-36) | 14.2 |
| crown in seat 1 | 36 | 9 | 27 | 0 | 25% (14-41) | 14.2 |
| < 14 min | 32 | 6 | 26 | 0 | 19% (9-35) | 13.1 |
| 14-20 min | 35 | 9 | 26 | 0 | 26% (14-42) | 15.2 |
| >= 20 min | 5 | 1 | 3 | 1 | 25% (5-70) | 24.1 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3637 | 8498 | 2363 | 15.6 | 10.3/4.5 | 2.1 | 286/487 | 17.5 | 1109/175 | 4.4 | 18 | 84% | 10/61 |
| highland | wild | 3582 | 7817 | 2672 | 16.0 | 9.8/6.1 | 2.0 | 812/78 | 36.9 | 1886/652 | 4.0 | 18 | 93% | 2/54 |
| river | crown | 3826 | 8915 | 2546 | 14.3 | 6.8/6.1 | 1.4 | 296/511 | 24.1 | 1513/245 | 3.5 | 14 | 78% | 13/63 |
| river | wild | 3615 | 8310 | 2790 | 16.9 | 10.2/6.6 | 2.2 | 904/28 | 30.6 | 1568/542 | 3.4 | 14 | 94% | 1/49 |
| vales | crown | 4320 | 8934 | 2642 | 12.5 | 8.3/3.2 | 1.6 | 268/687 | 20.9 | 1308/201 | 4.7 | 26 | 73% | 12/56 |
| vales | wild | 4345 | 8660 | 3028 | 16.9 | 11.5/5.4 | 2.2 | 608/120 | 37.2 | 1919/668 | 4.0 | 29 | 75% | 9/51 |

## wild vs myr

Columns: games, wild wins, myr wins, timeouts, wild share of decided games (95% interval), median minutes.

| split | n | wild | myr | timeouts | wild share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 41 | 31 | 0 | 57% (45-68) | 13.8 |
| map highland | 24 | 16 | 8 | 0 | 67% (47-82) | 14.8 |
| map river | 24 | 15 | 9 | 0 | 62% (43-79) | 15.2 |
| map vales | 24 | 10 | 14 | 0 | 42% (24-61) | 12.6 |
| style balanced | 18 | 11 | 7 | 0 | 61% (39-80) | 13.0 |
| style expander | 18 | 11 | 7 | 0 | 61% (39-80) | 13.6 |
| style raider | 18 | 10 | 8 | 0 | 56% (34-75) | 15.5 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 13.9 |
| wild in seat 0 | 36 | 23 | 13 | 0 | 64% (48-78) | 14.3 |
| wild in seat 1 | 36 | 18 | 18 | 0 | 50% (34-66) | 13.5 |
| < 14 min | 36 | 17 | 19 | 0 | 47% (32-63) | 12.6 |
| 14-20 min | 32 | 20 | 12 | 0 | 62% (45-77) | 16.0 |
| >= 20 min | 4 | 4 | 0 | 0 | 100% (51-100) | 23.0 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | wild | 3563 | 7790 | 2666 | 15.9 | 9.6/6.2 | 2.0 | 849/87 | 28.7 | 1487/511 | 4.1 | 17 | 89% | 2/53 |
| highland | myr | 3633 | 8793 | 2380 | 16.3 | 9.6/5.7 | 2.0 | 604/394 | 20.7 | 1275/230 | 4.2 | 16 | 91% | 5/53 |
| river | wild | 3598 | 8285 | 2761 | 16.0 | 10.0/5.9 | 2.1 | 1040/47 | 26.9 | 1387/478 | 3.4 | 14 | 90% | 3/51 |
| river | myr | 3745 | 9226 | 2552 | 14.9 | 8.5/5.3 | 1.8 | 541/417 | 22.4 | 1365/260 | 3.6 | 14 | 81% | 9/57 |
| vales | wild | 4341 | 8422 | 3061 | 15.6 | 10.7/4.8 | 2.1 | 469/192 | 22.6 | 1171/401 | 4.0 | 29 | 82% | 8/51 |
| vales | myr | 4324 | 8803 | 2721 | 12.5 | 9.0/2.7 | 1.9 | 364/575 | 28.8 | 1778/313 | 4.7 | 26 | 70% | 7/44 |

