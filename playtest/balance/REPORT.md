# Balance report

Status: **work in progress.** Every requested identity element now has a mechanic with a measured
effect (sections 8-10). Open: Crown vs Myrclan is 65% (53-75) in AI play; Bark Shield and
Rootbind show no measurable effect in a withdrawal; long games are barely sampled.
See section 6 for what the evidence does and does not support.

All numbers come from the tools in this folder (see README.md) and the committed results:

| run | tested commit | what changed |
|---|---|---|
| `results/base-533e318/` | `533e318` | identity pass + own-half expansion fix (the starting point here) |
| `results/ai-096d24b/` | `096d24b` | + AI economy fixes (staffing, gold-capped expansion); no unit or faction numbers changed |
| `results/bg16-75eef8d/` | `75eef8d` | + Boar Guard damage 14 -> 16 (only Myrclan matchups rerun; Crown vs Thornwild has no Boar Guards and is deterministic, so its `ai-096d24b` results stand) |
| `results/burst-c10f97f/` | `c10f97f` | + Warcry redesigned as a short frenzy with a winded price; Gnoll damage 15 -> 17 (Myrclan matchups rerun) |
| `results/briar-0eb6dd2/` | `0eb6dd2` | + Briar Slingers lay a Briar Patch instead of on-hit thorns (Thornwild matchups rerun) |
| `results/briar-cafe802/` | `cafe802` | + the computer lays one patch per spot (Thornwild matchups rerun) |
| `results/rhythm-074f781/` | `074f781` | + shields blunt the Gore, Wild Howl redesigned, ramping regrowth, group pace follows speed effects (current; all three matchups) |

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
| Crown vs Myrclan | bg16 | 72 | 44-28-0 | 61% (50-72) | 15-9 | 15-9 | 14-10 | 21-15 / 23-13 |
| Thornwild vs Myrclan | bg16 | 72 | 33-37-2 | 47% (36-59) | 12-10-2 | 7-17 | 14-10 | 15-20-1 / 18-17-1 |
| Crown vs Myrclan | burst | 72 | 43-29-0 | 60% (48-70) | 13-11 | 18-6 | 12-12 | 25-11 / 18-18 |
| Thornwild vs Myrclan | burst | 72 | 32-39-1 | 45% (34-57) | 11-12-1 | 8-16 | 13-11 | 16-19-1 / 16-20 |
| Crown vs Thornwild | briar (cafe802) | 72 | 33-39-0 | 46% (35-57) | 5-19 | 17-7 | 11-13 | 20-16 / 13-23 |
| Thornwild vs Myrclan | briar (cafe802) | 72 | 36-36-0 | 50% (39-61) | 12-12 | 9-15 | 15-9 | 17-19 / 19-17 |
| Crown vs Myrclan | rhythm (074f781) | 72 | 46-25-1 | 65% (53-75) | 15-8-1 | 19-5 | 12-12 | 25-10-1 / 21-15 |
| Crown vs Thornwild | rhythm (074f781) | 72 | 30-42-0 | 42% (31-53) | 7-17 | 13-11 | 10-14 | 17-19 / 13-23 |
| Thornwild vs Myrclan | rhythm (074f781) | 72 | 40-32-0 | 56% (44-66) | 14-10 | 8-16 | 18-6 | 19-17 / 21-15 |

Game lengths (ai run, median 15.2-15.4 min): Crown beats Myrclan 19-1 in games under 14 minutes
and 27-17 between 14 and 20; few games reach 20 minutes (16 of 216), so long-game results are
weak evidence.

What this supports:

- The extreme map split (Thornwild 2-22 on Vales against Myrclan, Crown 3-21 on Highland against
  Thornwild) was mostly the AI's economy, not the factions: with the same unit numbers and only
  AI economy fixes, every map in those two matchups is now within its 95% interval of even.
- In the ai run Myrclan was the weakest faction (30% against Crown, 44% against Thornwild) and lost
  the short games against Crown almost without exception (1-19 under 14 minutes). The scenarios
  traced this to the Boar Guard (section 6); after the change Myrclan wins 39% against Crown
  (6-20 under 14 minutes, still poor) and 53% against Thornwild.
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

Controlled scenarios for the current commit: `results/bg16-75eef8d/scenarios.md` (6 seeds each,
sides mirrored where it matters, ablations where a mechanic is claimed to cause an effect;
`results/ai-096d24b/scenarios.md` is the same suite before the Boar Guard change).

Balance change made in this round, and why:

| unit | before | after | evidence |
|---|---|---|---|
| Boar Guard | damage 14 | damage 16 | It was a strictly weaker Guard: about 14% less effective health for the same damage per second and a higher price, so equal-cost Guard lines won 12/12 (keeping 23% of their value) and Crown won 19 of 20 short AI games against Myrclan. After: equal-cost lines end in near mutual destruction (Crown 4/12, 4% vs 7% left); the Guard is still the sturdier unit. Tried first and reverted: a one-blow "Tusk Rush" opener for Boar Guards (no measurable effect). |

| identity requirement | status | evidence (current commit) |
|---|---|---|
| Crown: strong, armored frontline | implemented | Guard line beats equal-cost Thornguards 12/12 and trades evenly with Boar Guards (Crown 4/12, both nearly wiped out) |
| Crown: rewards protecting ranged units | implemented | 3 Boar Riders kill all 4 exposed Archers; with 3 Guards in front all 4 survive and the riders die |
| Crown: reliable sustained damage, less explosive | implemented | even damage profile: 19% of 30 s damage in the first 6 s (even = 20%) |
| Crown: vulnerable to flanking, exposed support, repositioning | partly | exposed Archers die; flanking itself is not measured, and Crown still wins most equal-cost head-on fights (all against Thornwild; against Myrclan the ranged and melee mixes, but not cavalry or elite) |
| Myrclan: violent attacks, short decisive bursts | implemented (burst round, `c10f97f`) | see section 8: in the early clash Myrclan's damage peak is 2.76 with the Warcry and 1.99 without, and using it at contact turns a 12/12 Crown win into 8/12; in AI play Myrclan wins 19 of 26 short games against Thornwild, and its short-game record against Crown improved from 6-20 to 8-15 (still behind) |
| Myrclan: committed attacks with punishable recovery | implemented | countering riders while winded leaves them 27-29% of their value, against 37% if the counter waits out the window, 56-61% if the Crown only holds (16 s horizon) |
| Myrclan: shields as readable counterplay to the charge | implemented (section 10) | a Gore into a raised shield lands as an ordinary blow: braced Sentinels holding against a charge keep 82% of their value against 70% unbraced; riders are not hurt more (braced Sentinels strike slower) |
| Myrclan: roles kept (Boar Guard frontline and cavalry counter, fragile Gnolls, slow unarmored Ogres) | implemented | unit stats; Myrclan wins all equal-cost cavalry fights against Crown (5-6/6) |
| Myrclan: playable after a failed attack | not shown | needs human play; the AI does not choose when to commit |
| Thornwild: regeneration rewards disengaging and returning | implemented (section 10) | with full kits, breaking off and returning leaves the enemy 30-33% of its value, against 46-55% when Thornwild stands and fights and 55-58% with regrowth switched off; it does not win the 4-round scenario outright (it did, 4/6 against Crown, with a stronger ramp that made Thornwild win 68% of AI games) |
| Thornwild: punished before it recovers | implemented | chased withdrawal: 0/6 against both |
| Thornwild: regeneration does not trivialize active combat | implemented | regrowth waits 8 s after being hurt or attacking (unit tests) |
| Thornwild: control enabling retreats and positioning | implemented (sections 9, 10) | covering a withdrawal (value lost vs Crown / Myrclan): none 12% / 15%, Entangle 9% / 13%, Wild Howl 7% / 4%, Briar Patch 6% / 10%, all 4% / 1%. Bark Shield + Rootbind (specialists): 12% / 13%, no measurable effect |
| Thornwild: lower immediate durability, less explosive | implemented, by design | loses every equal-cost stand-up fight against both factions (with full kits too); Thornguard health 320-400 and Slinger damage 13-16 were tested and do not change that, so its stats are unchanged: Thornwild wins through rhythm, control and economy (42-56% in AI play) |

## 8. Round: Myrclan burst (`c10f97f`)

Diagnosis (`armymix.ts`, 24 games): until minute 8, when most short games are decided, Myrclan
fields only Boar Guards, Gnolls and the Chieftain; Boar Riders (Gore) and Minotaurs arrive from
minute 10. So the burst identity existed only at tier II. The Chieftain's Warcry, the one
offensive tool every early army had, was an exact copy of the Crown's Battle Cry (and of
Thornwild's Wild Howl): +15/25/35% damage for 12 s.

| change | before | after | why |
|---|---|---|---|
| Warcry | +15/25/35% damage, 12 s, no cost after | +50/65/80% damage, 5 s, then every affected unit is winded for 3 s (slower, -2 armor, slower attacks) | a commit button: a short violent surge with a punishable recovery; Battle Cry stays the steady Crown version |
| AI Warcry timing | on sight of enemies (like every rally) | once three of its soldiers are in melee contact | a 5 s surge spent before contact is wasted |
| Gnoll | 15 damage (9.4/s), 220 health | 17 damage (10.6/s), 220 health | a "fragile damage dealer" that dealt less than an Archer (10/s, 300 health); 18 overshot (Myrclan won the early clash 10/12), 16 left Crown at 11/12 |

Early clash (`scenarios.ts`, 12 runs: 5 line infantry, 4 ranged and the level-2 frontline hero per
side, equal cost, heroes cry once three soldiers are in contact). Peak = best 5 s of damage over
the average 5 s.

| setup | Crown wins | value left Crown / Myrclan | damage peak Crown / Myrclan |
|---|---|---|---|
| before (Battle Cry clone, Gnoll 15) | 12/12 | 28% / 0% | (not measured with peak) |
| after, both cry at contact | 8/12 | 7% / 5% | 2.55 / 2.76 |
| after, Myrclan never cries | 12/12 | 19% / 0% | 2.19 / 1.99 |
| after, Crown saves its cry for the winded window | 6/12 | 6% / 4% | 2.39 / 2.68 |

The AI uses the Warcry in 21 of 24 games, first at about minute 6 (`casts-crown-myr.txt`).

What it supports: Myrclan now has a front-loaded commit that decides close fights, and using it
well matters (12/12 -> 8/12). Not supported: that the winded window is a useful target for the
Crown to time its own cry against (saving the cry did slightly worse than casting at contact);
the recovery is felt as lost damage and armor during the scrum, not as a separate punish moment.
AI matches: Crown vs Myrclan 60% (48-70), essentially unchanged overall; short games better for
Myrclan (8-15, was 6-20); Thornwild vs Myrclan 45% (Myrclan 19-7 in short games, Thornwild ahead
in the few long ones). Visual: `playtest/tmp/shots/warcry.png` (not committed) shows the cast,
the frenzy rings and the winded rings.

## 9. Round: Thornwild control (`0eb6dd2`, `cafe802`)

The on-hit Briar thorns (15% movement slow for 1.5 s on each Slinger hit) had no measurable
effect: kiting Slingers kept 22% of their value without them and 25% with them; a withdrawal
under pursuit lost the same with thorns off, as they were, or at 30% for 4 s. A slow that lands
only while Slingers shoot cannot cover a retreat, when they are not shooting.

| change | before | after | why |
|---|---|---|---|
| Briar Slinger | on-hit thorns, 15% slow for 1.5 s | Briar Patch skill: a 2.2-tile thicket at a point within 6 tiles, enemies inside slowed 45% (moving and striking) for 7 s; 20 s cooldown | control placed on purpose: across a chase, a choke or a push into the back line; reuses the Bog Field's ground zones; counterplay is to go around, wait, or shoot from range |
| AI | - | Slingers lay a patch on two or more melee enemies within 4 tiles; one patch per spot | uses it in 24/24 games (22 per game against Crown: still in most melee fights, not only retreats) |
| Display | ground zones were not drawn at all | zones show a ring at their edge and drifting motes | the patch must be visible to be avoided; the Bog Field, Healing Mist, spirits and visible traps gain the same |

Withdrawal under pursuit (`scenarios.ts`, 6 runs; fight 8 s, then withdraw 15 s while chased):

| enemy | patches | value lost withdrawing | units lost |
|---|---|---|---|
| Crown | none | 14% | 0.7 |
| Crown | laid | 8% | 0.3 |
| Myrclan | none | 23% | 1.5 |
| Myrclan | laid | 6% | 0.5 |

Against the Crown the benefit is smaller, as it should be: its Archers keep shooting over the
patch. AI matches (72 each): Crown vs Thornwild 46% (35-57), Thornwild vs Myrclan 50% (39-61).
Crown vs Thornwild splits by map (Vales 5-19, Rivercross 17-7); with 24 games per map that is not
clearly real, but it is the largest split left and worth a second look.

## 10. Round: shields, Wild Howl, regrowth ramp, group pace (`fb2b078` to `074f781`)

| change | before | after | evidence |
|---|---|---|---|
| Gore into a raised shield | full 4x damage, then the rider is staggered | an ordinary blow, rider staggered | braced Sentinels holding keep 82% of their value (70% unbraced; before: 75% vs 70%) |
| Wild Howl | a third copy of Battle Cry (+15/25/35% damage, 12 s) | allies run 30/35/40% faster for 8 s; while it lasts regrowth waits 2 s instead of 8 (never while hurt or fighting); no damage; the AI howls when its army is called home or 3+ nearby allies are badly hurt | howled withdrawal loses 7% / 4% of Thornwild's value (vs Crown / Myrclan) instead of 12% / 15% |
| Regrowth | flat 1 hp/s + 0.3% of health a second after 8 s | + 0.015% more for every further second out of the fight, up to 1% (a real break heals, a step back does not) | see below |
| Group pace | units ordered together kept a pace fixed at order time, so speed effects given later did nothing (a Howl before a retreat order) and slowed members kept up for free | the pace scales with each unit's own effects | bug fix; it also makes slows and the winded state bite inside group orders |

Tuning the regrowth ramp (72 games per matchup unless noted):

| ramp per second, cap | breaking off and returning (kits scenario) | Thornwild in AI play vs Crown / vs Myrclan |
|---|---|---|
| none | enemy keeps 55-58% (regrowth off) | - |
| +0.05%, 2% | wins 4/6 vs Crown, 2/6 vs Myrclan | 69% / 58% (`rhythm-fb2b078`) |
| +0.03%, 1.5% | wins 2/6, 1/6 | 68% / 65% (`rhythm-ff97aa1`); ramp off in the same build: 57% / 43%; Howl's shorter wait off: no change |
| +0.015%, 1% (current) | wins 0/6, enemy keeps 30-33% | 58% / 56% (`rhythm-074f781`, with the pace fix) |

Unit stats were also tested for Thornwild's stand-up fights (Thornguard health 320/360/400, Slinger
damage 13/15/16): with full kits Thornwild loses every equal-cost early clash at all of them, so
they stay unchanged; the head-on weakness is the faction's design, paid back by rhythm and economy.

Crown vs Myrclan moved from 60% to 65% (53-75) in this round, most likely through the group-pace
fix (slows and the winded state now apply inside group orders, which hurts Myrclan's recovery
window). It is the largest remaining imbalance.

Scenario fixes in this round: the early clash now gives every side its kit (each hero's first
ability whenever ready; Slingers lay patches); retreat orders issued in the same step had been
replacing casts and skills in the withdrawal scenarios.

## 7. Limitations

- AI-vs-AI only; the AI does not form lines, flank deliberately (except Boar Rider dives), time
  retreats like a player, or use every ability. Faction strength here is "as this AI plays it".
- 24 games per map and matchup: differences under about 20 points are not significant.
- Few long games (16 of 216 over 20 minutes): long-game balance is essentially unmeasured.
- Scenarios are small and scripted; they show whether a mechanic has an effect, not its value in
  real play.

## Troop abilities round (Dec 2026)

AI-vs-AI tournaments (hard, 4 styles × 3 maps × 3 seeds × both seats = 72 games per matchup).
Share = first-named faction's share of decided games, 95% interval. These are automated
evidence about the computer players, not human playtesting.

| run | what changed | crown v myr | crown v wild | wild v myr |
|---|---|---|---|---|
| bgwood-8a2bfff | baseline before abilities | 54% (43-65) | 47% (36-59) | 58% (46-69) |
| abilities-812f325 | all troop abilities | 34% (24-45) | 47% (36-59) | 38% (28-50) |
| abilities-adb45ca | Javelin 30→20 dmg, slow 40→25%; Longshot attack slow 35→15% | 47% (36-59) | 58% (47-69) | 36% (26-48) |
| abilities-5f04738 | Bellow taunt lasts 3 s (was: until re-ordered) | 49% (37-60) | 58% (47-69) | 43% (32-55) |
| chop080 (patch) | Tender chop 0.95 → 0.8 s | – | 30% (20-41) | 56% (44-66) |
| chop0875 (patch) | Tender chop 0.95 → 0.875 s (adopted) | – | 42% (31-53) | 35% (25-47) |

Ablations of Wild v Myr at 5f04738's predecessor: without Take Root 35%, without Bellow 46%,
without Thorn Volley 26% (Volley is Thornwild's most valuable new tool). Crown v Wild without
Shield Wall 57%, without Longshot 51%; Wild v Myr without Javelin 39% — none of those single
abilities explains Thornwild's drop.

Economy at 10 minutes (abilities-5f04738): Thornwild gathers *more* wood than the others
(2.7–3.1k vs 2.3–2.6k) but banks only 50–170 wood against 550–1100 unspent gold, and fields
an army ~35% smaller. It was wood-starved; the Tender harvest (0.95 s per wood vs 0.6 for
other workers) was the binding limit, so it was eased to 0.875 s. Tenders remain the slowest
gatherers (trees they work are never used up).

Settled (wm-combined, commit edebd73): 360 Wild v Myr games (seeds 3–17, 4 styles, 3 maps,
both seats) give Thornwild **36% (31–41%)** of decided games. Myrclan is favoured on every
map (31–40%) and against every style (30–40%); the gap is widest in games decided before
14 minutes (25%, 18–33%) and narrows later (43–44%). The 3-seed runs above were noise around
this value. Scripted equal-cost line fights (4 melee + ranged, no economy) agreed: a
Thornguard/Slinger line lost to a Boar Guard/Gnoll line by roughly half its value, with or
without abilities — the gap is in early army strength, not in the new abilities.

## Early units and the three-way fix (Dec 2026)

Equal-cost fights (8 seeds, no abilities): Thornguard lost to Boar Guard by 35% and to Guard
by 38% of value; Slinger lost to Gnoll by 31% and to Archer by 35%. Re-running the pre-ability
baseline (8a2bfff) on 144 more games confirmed Crown had been even (≈51% v Myr, ≈55% v Wild)
and fell to ≈38% against both after the troop abilities. Ablating each side's whole kit showed
the Myrclan kit was worth ≈10 points (no single ability: each 3–6), Crown's own kit ≈0, and
Thornwild's ≈2 against Crown. Cheaper Crown units and stronger Crown abilities did not move the
results; unit health/damage did.

Adopted (d73a8c2, b33eaf7):
- Myrclan kit trimmed: Bellow taunt 2 s / cooldown 26 s; Javelin 15 dmg / 16 s; Tonic 50 heal /
  22 s; Hurl 40 dmg / 0.5 s knockdown; Scent cooldown 35 s. Boar Guard 430 → 410 hp.
- Thornwild: Thornguard 320 → 350 hp; Slinger wood 50 → 40; Tender harvest back to 0.95 s.
- Crown: Guard 450 → 470 hp (480 broke "Archers beat Guards"); Archer 15 → 16 damage.

Confirmation on fresh seeds 9–14 (final-b33eaf7, 144 games per matchup):

| matchup | first-named share | by map |
|---|---|---|
| crown v myr | 53% (45-61) | 48–58% |
| crown v wild | 48% (40-56) | 46–51% |
| wild v myr | 55% (47-63) | 50–62% |

All three intervals contain 50%. Remaining tilts to watch: Thornwild v Myrclan on Highland (62%),
and Thornwild still loses slightly more of the fast games against Myrclan (45% under 14 min).
Computer players only; human games may differ.
