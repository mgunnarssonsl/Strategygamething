# Balance report

Status: **work in progress.** The faction-identity task is not complete; see
"Combat identities" for what is and is not supported by evidence.

All numbers come from the tools in this folder (see README.md) and the committed results:

| run | tested commit | what changed |
|---|---|---|
| `results/base-533e318/` | `533e318` | identity pass + own-half expansion fix (the starting point here) |
| `results/ai-096d24b/` | `096d24b` | + AI economy fixes (staffing, gold-capped expansion); no unit or faction numbers changed |

Settings for both tournaments: all three matchups; maps Twin Vales, Rivercross, Highland Crown;
AI styles balanced, raider, expander, warden; seeds 3, 4, 5; every game played twice with the
factions swapped between the two starts (72 games per matchup); hard difficulty for both sides;
no income bonuses; a game still running at 35 minutes is a timeout (draw).

## 1. Tournament results

Share = first-named faction's share of decided games, with 95% interval.

| matchup | run | n | W-L-timeout | share | Vales | Rivercross | Highland | first-named in seat 0 / seat 1 |
|---|---|---|---|---|---|---|---|---|
| Crown vs Myrclan | base | 72 | 44-28-0 | 61% (50-72) | 19-5 | 10-14 | 15-9 | 25-11 / 19-17 |
| Crown vs Myrclan | ai | 72 | 50-21-1 | 70% (59-80) | 19-4-1 | 16-8 | 15-9 | 27-9 / 23-12-1 |
| Crown vs Thornwild | base | 72 | 30-42-0 | 42% (31-53) | 21-3 | 6-18 | 3-21 | 17-19 / 13-23 |
| Crown vs Thornwild | ai | 72 | 37-35-0 | 51% (40-63) | 11-13 | 15-9 | 11-13 | 17-19 / 20-16 |
| Thornwild vs Myrclan | base | 72 | 37-34-1 | 52% (41-63) | 2-22 | 17-7 | 18-5-1 | 18-18 / 19-16-1 |
| Thornwild vs Myrclan | ai | 72 | 40-32-0 | 56% (44-66) | 15-9 | 9-15 | 16-8 | 19-17 / 21-15 |

Game lengths (ai run, median 15.2-15.4 min): Crown beats Myrclan 19-1 in games under 14 minutes
and 27-17 between 14 and 20; few games reach 20 minutes (16 of 216), so long-game results are
weak evidence.

What this supports:

- The extreme map split (Thornwild 2-22 on Vales against Myrclan, Crown 3-21 on Highland against
  Thornwild) was mostly the AI's economy, not the factions: with the same unit numbers and only
  AI economy fixes, every map in those two matchups is now within its 95% interval of even.
- Myrclan is the weakest faction in AI play (30% against Crown, 44% against Thornwild), and it
  loses the short games against Crown almost without exception.
- No clear starting-seat effect: the seat splits overlap widely.

## 2. Worker allocation (point 2)

`staffing.ts` traces showed allocation mattered, through three AI flaws (all fixed in `096d24b`):

1. The worker target counted only each Keep's nearest mine. Twin Vales' small mine beside the base
   was worked only by spare workers: the Crown, whose wood crew drops to 2 once wood piles up, had
   one; Thornwild, always short of wood, kept 5 on wood and left that mine untouched until minute 7.
   That is the "ignored mine": an allocation failure, not a lack of workers.
2. Woodcutters were never moved back to gold: on Rivercross the Crown kept 5-6 woodcutters beside
   1000+ unspent wood while its new Keep's mine had 1-2 miners.
3. Every computer stopped at 10 workers from minute 2 to 6 (one mine's crew plus 5 on wood).

The earlier wood-crew experiment changed only how many woodcutters a short-of-wood faction keeps,
which touches none of these, so it could not rule allocation out. With the fixes, every faction
works the small mines and fills new Keeps' mines (regression tests in `tests/maps.test.ts`).

## 3. Army value (point 3)

Earlier reports summed gold + wood ("army value 2100 vs 1150"). That treats the two as equal,
which the data contradicts. In the base run, at minute 10 the Crown banked 750-1700 unspent wood
against 175-650 gold, and Thornwild 640-1350 unspent gold against 160-400 wood: each faction was
bound by a different resource, so a point of wood was worth little to the Crown and much to
Thornwild. (With the AI economy fixes the banks are smaller and more mixed, but the costs still
differ: about 10% of a Crown army's cost is wood, about 30% of Thornwild's.) Adding them at par overstates Thornwild armies (about a third of their cost is wood).
Example, Rivercross at minute 10 (base run): Thornwild 1556 gold + 621 wood, 29 supply; Crown
1061 gold + 69 wood, 16 supply. So the gap is 1.5x in gold and 1.8x in supply, not the 1.9x the
summed figure suggested.

The harness now reports army supply and gold and wood cost separately and never adds them. Combat
scenarios compare each side by the share of its own starting cost still standing (no exchange
rate needed); equal-cost fights, which need one, are shown at wood = 0.5 and 1.0 gold.

## 4. AI responses to resource bottlenecks (point 4)

In `096d24b` (economy only; no stockpile-burning):

- Worker reassignment: every home mine counts and gets filled, woodcutters return to open mine
  places while 150+ wood is in hand, extra workers wait for a wanted Keep's price.
- Viable expansion: a computer whose home mines all have full crews counts as gold-capped and
  expands (from minute 4); the low-gold trigger adds up all home mines, not just the first Keep's;
  a wanted expansion comes before an extra Barracks; expecting an early attack holds expansion for
  at least 90 s, after which a gold-capped computer with an army at home expands anyway (both
  sides scouting two Barracks used to freeze both economies until minute 8). Expansion goes to the
  own half first, clearing a guarded mine's camp before settling it (`533e318`).
- Scouting and camp clearing: checked, not changed. `keeploss.ts` found every unfinished Keep lost
  on Vales was destroyed by the enemy, none by a neutral camp, so unscouted camps are not what
  loses expansions; they are lost at contested sites (the rich mines near the centre).

## 5. Economy viability per map (point 5)

`economy.ts` (one AI building up undisturbed; 12 runs per faction and map; `results/*/economy.md`):
with `096d24b`, every faction takes a second Keep at 3.4-4.3 minutes and reaches the population
cap by minute 15 on every map. Gold by minute 10: Crown and Myrclan 9100-10700, Thornwild 8100-8700
(it needs less gold; its supply at minute 10 is equal or higher). Rivercross and Highland run out
of unguarded mines around minute 12-15 for every faction (about one mine worked at minute 15 against
two on Vales), so later expansions there depend on clearing camps. No mine layout change is
indicated by this evidence; map layouts are unchanged.

## 6. Combat identities

Controlled scenarios: `results/ai-096d24b/scenarios.md` (6 seeds each, sides mirrored where it
matters, ablations where a mechanic is claimed to cause an effect).

| identity requirement | status | evidence |
|---|---|---|
| Crown: strong frontline infantry with good armor | implemented, **overtuned** | Guard line beats equal-cost Boar Guard and Thornguard lines 12/12, keeping 23-52% of its value; Crown wins most equal-investment army fights against both factions at either wood price |
| Crown: rewards protecting ranged units | implemented | 3 Boar Riders kill all 4 exposed Archers; with 3 Guards in front, 4/4 Archers survive and the riders die |
| Crown: vulnerable to flanking / exposed support | partly | exposed Archers die; but Crown also wins nearly everything head-on, so flanking is rarely needed to beat it |
| Crown: reliable sustained damage, less explosive | implemented | even damage profile (19% of 30 s damage in the first 6 s; even = 20%) |
| Myrclan: violent attacks, short bursts | **weak** | Myrclan army front-loads only slightly (22%; 19% with Gore switched off); its frontline loses head-on to Crown 12/12 |
| Myrclan: committed attacks with punishable recovery | implemented | counterattacking riders while winded leaves them 27-29% of their value, against 37% if the counter waits out the window (16 s horizon) |
| Myrclan: raised shields counter the charge | **no measurable effect** | braced vs unbraced Sentinels: rider value left 61% vs 56% when holding, 27% vs 29% when countering |
| Myrclan: playable after a failed attack; not glass cannons | not shown | AI matches: Myrclan loses 19 of 20 short games to Crown |
| Thornwild: regeneration rewards disengaging and returning | implemented | disengaging and returning against Myrclan: 4/6 wins with regrowth, 2/6 without |
| Thornwild: punished before it recovers | implemented | chased withdrawal: 0/6 wins against both enemies |
| Thornwild: regeneration does not trivialise active combat | implemented | regrowth waits 8 s after being hurt or attacking (unit tests) |
| Thornwild: control (slows/roots) enabling retreat and positioning | **not delivered by Briar thorns** | kiting Slingers keep 22% of their value without thorns, 25% with; even a 45% slow only gives 27%; Rootbind, Bark Shield and hero roots exist but are untested here |
| Thornwild: lower immediate durability than Crown | implemented | loses head-on to Crown in every composition |

## 7. Limitations

- AI-vs-AI only; the AI does not form lines, flank deliberately (except Boar Rider dives), time
  retreats like a player, or use every ability. Faction strength here is "as this AI plays it".
- 24 games per map and matchup: differences under about 20 points are not significant.
- Few long games (16 of 216 over 20 minutes): long-game balance is essentially unmeasured.
- Scenarios are small and scripted; they show whether a mechanic has an effect, not its value in
  real play.
