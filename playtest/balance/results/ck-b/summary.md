# Balance run `ck-b`

- Tested commit: `38569e9` (2026-12-06T21:52:30Z)
- AI: difficulty `hard` for both sides, styles `balanced,raider,expander,warden`, no income bonuses
- Maps `vales,river,highland`, seeds `6,7,8`, seats: both (every game is played twice, factions swapped between the two starts)
- Timeout after 35 minutes (counted as a draw)
- **Experiment patches**: CONFIG `{"units":{"thornguard":{"hp":370},"slinger":{"cost":{"wood":35}},"tender":{"chopSeconds":0.95}},"skills":{"shieldwall":{"speed":0.85},"lancecharge":{"damage":55},"rescue":{"heal":140}}}`, maps `None`

## Overview

| matchup | n | first-named wins | second-named wins | timeouts | first-named share | median min |
|---|---|---|---|---|---|---|
| crown vs myr | 72 | 23 | 49 | 0 | 32% (22-43) | 14.7 |
| crown vs wild | 72 | 25 | 46 | 1 | 35% (25-47) | 15.0 |

## crown vs myr

Columns: games, crown wins, myr wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | myr | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 23 | 49 | 0 | 32% (22-43) | 14.7 |
| map highland | 24 | 11 | 13 | 0 | 46% (28-65) | 15.3 |
| map river | 24 | 7 | 17 | 0 | 29% (15-49) | 14.7 |
| map vales | 24 | 5 | 19 | 0 | 21% (9-40) | 13.6 |
| style balanced | 18 | 4 | 14 | 0 | 22% (9-45) | 15.1 |
| style expander | 18 | 2 | 16 | 0 | 11% (3-33) | 14.6 |
| style raider | 18 | 7 | 11 | 0 | 39% (20-61) | 14.5 |
| style warden | 18 | 10 | 8 | 0 | 56% (34-75) | 14.4 |
| crown in seat 0 | 36 | 13 | 23 | 0 | 36% (22-52) | 14.5 |
| crown in seat 1 | 36 | 10 | 26 | 0 | 28% (16-44) | 14.8 |
| < 14 min | 27 | 8 | 19 | 0 | 30% (16-48) | 12.5 |
| 14-20 min | 42 | 15 | 27 | 0 | 36% (23-51) | 15.7 |
| >= 20 min | 3 | 0 | 3 | 0 | 0% (0-56) | 21.7 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3639 | 8812 | 2417 | 14.4 | 9.4/3.6 | 1.9 | 263/459 | 22.5 | 1422/224 | 4.0 | 14 | 82% | 10/57 |
| highland | myr | 3659 | 8936 | 2426 | 15.9 | 9.5/5.4 | 1.9 | 556/358 | 30.8 | 1925/337 | 3.8 | 16 | 87% | 6/47 |
| river | crown | 3770 | 9244 | 2421 | 15.1 | 8.0/5.9 | 1.6 | 402/405 | 26.6 | 1668/268 | 3.6 | 14 | 81% | 9/54 |
| river | myr | 3754 | 9350 | 2541 | 16.0 | 8.4/6.7 | 1.8 | 786/407 | 25.8 | 1591/260 | 3.6 | 14 | 91% | 1/47 |
| vales | crown | 4515 | 9026 | 2555 | 12.1 | 8.1/3.2 | 1.6 | 268/587 | 18.1 | 1144/183 | 4.1 | 26 | 63% | 21/63 |
| vales | myr | 4616 | 9992 | 2622 | 16.4 | 11.8/4.1 | 2.2 | 715/467 | 38.4 | 2368/392 | 3.9 | 25 | 90% | 2/49 |

## crown vs wild

Columns: games, crown wins, wild wins, timeouts, crown share of decided games (95% interval), median minutes.

| split | n | crown | wild | timeouts | crown share | median min |
|---|---|---|---|---|---|---|
| all | 72 | 25 | 46 | 1 | 35% (25-47) | 15.0 |
| map highland | 24 | 5 | 19 | 0 | 21% (9-40) | 16.3 |
| map river | 24 | 11 | 13 | 0 | 46% (28-65) | 14.0 |
| map vales | 24 | 9 | 14 | 1 | 39% (22-59) | 13.8 |
| style balanced | 18 | 7 | 11 | 0 | 39% (20-61) | 14.8 |
| style expander | 18 | 4 | 13 | 1 | 24% (10-47) | 15.2 |
| style raider | 18 | 5 | 13 | 0 | 28% (12-51) | 13.8 |
| style warden | 18 | 9 | 9 | 0 | 50% (29-71) | 16.8 |
| crown in seat 0 | 36 | 16 | 19 | 1 | 46% (30-62) | 14.8 |
| crown in seat 1 | 36 | 9 | 27 | 0 | 25% (14-41) | 15.2 |
| < 14 min | 30 | 13 | 17 | 0 | 43% (27-61) | 13.3 |
| 14-20 min | 34 | 10 | 24 | 0 | 29% (17-46) | 16.3 |
| >= 20 min | 8 | 2 | 5 | 1 | 29% (8-64) | 21.3 |

Economy and armies by map (means; army cost split into gold and wood).

| map | faction | gold@6 | gold@10 | wood@10 | workers@10 | gold/wood workers@10 | mines worked@10 | bank g/w @10 | supply@10 | army gold/wood @10 | 1st Keep min | 1st Keep dist | Keeps finished | lost unfinished |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| highland | crown | 3636 | 8609 | 2396 | 15.5 | 9.3/5.2 | 1.9 | 172/465 | 21.8 | 1362/213 | 4.3 | 16 | 85% | 9/62 |
| highland | wild | 3586 | 7840 | 2677 | 16.4 | 10.2/6.0 | 2.1 | 924/106 | 38.6 | 1990/688 | 4.0 | 18 | 87% | 3/55 |
| river | crown | 3828 | 8969 | 2582 | 15.0 | 7.9/5.8 | 1.7 | 351/528 | 26.8 | 1678/270 | 3.5 | 14 | 80% | 12/65 |
| river | wild | 3618 | 8174 | 2829 | 16.3 | 9.8/6.5 | 2.1 | 783/72 | 24.0 | 1234/425 | 3.4 | 14 | 93% | 4/56 |
| vales | crown | 4320 | 9108 | 2603 | 13.1 | 9.5/2.7 | 2.0 | 303/564 | 23.5 | 1475/228 | 4.7 | 26 | 76% | 11/54 |
| vales | wild | 4345 | 8643 | 3012 | 16.2 | 10.8/5.3 | 2.2 | 662/131 | 34.8 | 1778/621 | 4.1 | 29 | 78% | 10/54 |

