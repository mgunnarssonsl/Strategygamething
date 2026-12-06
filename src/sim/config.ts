// Central balance and tuning values. Gameplay code reads numbers from here
// rather than hard-coding them, so tuning never requires touching logic.

export const TICK_RATE = 20; // simulation ticks per second
export const TICK_SECONDS = 1 / TICK_RATE;

/** Convert seconds of game time to whole simulation ticks (at least 1). */
export function secondsToTicks(seconds: number): number {
  return Math.max(1, Math.round(seconds * TICK_RATE));
}

/** How an attack deals damage; see CONFIG.combat.typeTable. */
export type AttackType = 'normal' | 'pierce' | 'siege' | 'magic' | 'hero' | 'shot';
/** What a unit or building is protected by. */
export type ArmorType = 'light' | 'medium' | 'heavy' | 'fortified' | 'hero';

/** Relative weights of the soldier types a computer player aims to field. */
/** What an ability does (several abilities can share an effect with their own numbers). */
export type AbilityEffect = 'bolt' | 'rally' | 'heal' | 'area' | 'burn' | 'mark' | 'slow' | 'ward' | 'reveal' | 'dash' | 'endure' | 'pierce' | 'trap' | 'mist' | 'bog' | 'spirits' | 'frenzy' | 'howl';
export type ArmyMix = { guard: number; archer: number; lancer: number; cleric: number; mangonel: number };
/** How a strategic style shifts a difficulty profile (timings multiply, counts add). */
export type StyleAdjust = {
  attackTiming?: number;
  expandTiming?: number;
  castleTiming?: number;
  waveSize?: number;
  waveGrowth?: number;
  towers?: number;
  workerTarget?: number;
  maxKeeps?: number;
  creepParty?: number;
  mix?: ArmyMix;
  /** Sends small raiding parties at enemy Laborers between waves. */
  raids?: boolean;
  /** Builds its Hall of Valor before the Barracks and raises heroes first. */
  heroesEarly?: boolean;
};

export const CONFIG = {
  match: {
    /** How often (seconds) the match summary samples each player. */
    historySeconds: 30,
    startGold: 500,
    startWood: 150,
    startWorkers: 5,
    /** Hard ceiling on population capacity, however many Farms exist. */
    maxPop: 100,
  },

  units: {
    worker: {
      name: 'Laborer',
      hp: 220,
      speed: 3.0, // tiles per second
      radius: 0.3, // tiles
      /** Vision radius in tiles. */
      sight: 8,
      pop: 1,
      carryGold: 10,
      carryWood: 10,
      /** Seconds spent inside a mine to extract one load. */
      mineSeconds: 2.0,
      /** Seconds per swing at a tree; each swing yields woodPerChop. */
      chopSeconds: 0.6,
      woodPerChop: 1,
      cost: { gold: 75, wood: 0 },
      trainSeconds: 15,
      trainedAt: 'hq',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: 'Q',
      armor: 0,
      armorType: 'medium' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 15,
      bounty: 0,
      // Laborers fight only when ordered to (acquire 0: no auto-targeting).
      attack: { type: 'normal' as AttackType, damage: 6, range: 0.4, cooldown: 1.6, windup: 0.45, acquire: 0, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    guard: {
      name: 'Guard',
      hp: 470,
      speed: 2.7,
      radius: 0.35,
      /** Vision radius in tiles. */
      sight: 8,
      pop: 2,
      cost: { gold: 120, wood: 15 },
      trainSeconds: 20,
      trainedAt: 'barracks',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: 'Q',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 35,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 14, range: 0.45, cooldown: 1.3, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    archer: {
      name: 'Archer',
      hp: 300,
      speed: 2.9,
      radius: 0.3,
      /** Vision radius in tiles. */
      sight: 9,
      pop: 2,
      cost: { gold: 120, wood: 20 },
      trainSeconds: 18,
      trainedAt: 'barracks',
      /** Needs a completed Lumber Mill (bows need seasoned wood). */
      requires: 'lumbermill',
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: 'W',
      armor: 0,
      armorType: 'light' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 35,
      bounty: 0,
      attack: { type: 'pierce' as AttackType, damage: 16, range: 5.5, cooldown: 1.5, windup: 0.45, acquire: 7, projectileSpeed: 12, minRange: 0, splash: 0 },
    },
    // A scout: fast, sharp-eyed, cheap; it does not pick fights.
    outrider: {
      name: 'Outrider',
      hp: 180,
      speed: 4.3,
      radius: 0.38,
      /** Vision radius in tiles. */
      sight: 12,
      pop: 1,
      cost: { gold: 70, wood: 0 },
      trainSeconds: 14,
      trainedAt: 'barracks',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: 'R',
      armor: 0,
      armorType: 'light' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 15,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 5, range: 0.4, cooldown: 1.5, windup: 0.3, acquire: 0, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // ---- tier II (requires Fortify to Castle) ----
    lancer: {
      name: 'Lancer',
      hp: 560,
      speed: 3.6,
      radius: 0.45,
      /** Vision radius in tiles. */
      sight: 9,
      pop: 3,
      cost: { gold: 195, wood: 40 },
      trainSeconds: 28,
      trainedAt: 'barracks',
      /** Horses need shoeing: a completed Blacksmith. */
      requires: 'smithy',
      /** Research that must be complete (a tier), or null. */
      tech: 'castle' as string | null,
      hotkey: 'E',
      armor: 2,
      armorType: 'medium' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 55,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 17, range: 0.5, cooldown: 1.5, windup: 0.35, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    cleric: {
      name: 'Cleric',
      hp: 280,
      speed: 2.7,
      radius: 0.3,
      /** Vision radius in tiles. */
      sight: 9,
      pop: 2,
      cost: { gold: 140, wood: 30 },
      trainSeconds: 24,
      trainedAt: 'chapel',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: 'castle' as string | null,
      hotkey: 'Q',
      armor: 0,
      armorType: 'light' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 45,
      bounty: 0,
      attack: { type: 'magic' as AttackType, damage: 8, range: 4.5, cooldown: 1.8, windup: 0.4, acquire: 7, projectileSpeed: 10, minRange: 0, splash: 0 },
    },
    mangonel: {
      name: 'Mangonel',
      hp: 420,
      speed: 2.3,
      /** Under half a tile, like every unit: any free tile fits it, and paths through one-tile gaps work. */
      radius: 0.45,
      /** Vision radius in tiles. */
      sight: 9,
      pop: 2,
      cost: { gold: 180, wood: 90 },
      trainSeconds: 35,
      trainedAt: 'workshop',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: 'castle' as string | null,
      hotkey: 'Q',
      armor: 1,
      armorType: 'medium' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 55,
      bounty: 0,
      // A boulder lands where the target stood at launch: moving units can
      // dodge it. Damage splashes (full at the centre, half at the edge) and
      // nothing closer than minRange can be hit.
      attack: { type: 'siege' as AttackType, damage: 45, range: 8, cooldown: 4.0, windup: 0.6, acquire: 8, projectileSpeed: 8, minRange: 2, splash: 1.2 },
    },
    // ---- Thornwild (the second faction): cheaper, lighter, regenerating ----
    // Tenders plant buildings that grow on their own, and never fell a tree.
    tender: {
      name: 'Tender',
      hp: 200,
      speed: 3.0,
      radius: 0.3,
      sight: 8,
      pop: 1,
      carryGold: 10,
      carryWood: 10,
      mineSeconds: 2.0,
      /** Tenders coax wood from living trees: slower, but the tree is never used up. */
      chopSeconds: 0.95,
      woodPerChop: 1,
      cost: { gold: 70, wood: 0 },
      trainSeconds: 15,
      trainedAt: 'heartwood',
      requires: null,
      tech: null as string | null,
      hotkey: 'Q',
      armor: 0,
      armorType: 'medium' as ArmorType,
      xp: 15,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 5, range: 0.4, cooldown: 1.6, windup: 0.45, acquire: 0, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    thornguard: {
      name: 'Thornguard',
      hp: 350,
      speed: 2.8,
      radius: 0.35,
      sight: 8,
      pop: 2,
      cost: { gold: 100, wood: 35 },
      trainSeconds: 18,
      trainedAt: 'den',
      requires: null,
      tech: null as string | null,
      hotkey: 'Q',
      armor: 1,
      armorType: 'heavy' as ArmorType,
      xp: 30,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 13, range: 0.45, cooldown: 1.3, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    slinger: {
      name: 'Briar Slinger',
      hp: 250,
      speed: 2.9,
      radius: 0.3,
      sight: 9,
      pop: 2,
      cost: { gold: 95, wood: 40 },
      trainSeconds: 17,
      trainedAt: 'den',
      requires: 'saplodge',
      tech: null as string | null,
      hotkey: 'W',
      armor: 0,
      armorType: 'light' as ArmorType,
      xp: 30,
      bounty: 0,
      attack: { type: 'pierce' as AttackType, damage: 13, range: 6, cooldown: 1.5, windup: 0.45, acquire: 7, projectileSpeed: 12, minRange: 0, splash: 0 },
    },
    fox: {
      name: 'Fox Scout',
      hp: 160,
      speed: 4.6,
      radius: 0.32,
      sight: 12,
      pop: 1,
      cost: { gold: 60, wood: 0 },
      trainSeconds: 12,
      trainedAt: 'den',
      requires: null,
      tech: null as string | null,
      hotkey: 'R',
      armor: 0,
      armorType: 'light' as ArmorType,
      xp: 12,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 4, range: 0.4, cooldown: 1.4, windup: 0.3, acquire: 0, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    stagrider: {
      name: 'Stag Rider',
      hp: 520,
      speed: 3.8,
      radius: 0.45,
      sight: 9,
      pop: 3,
      cost: { gold: 150, wood: 85 },
      trainSeconds: 26,
      trainedAt: 'den',
      requires: 'barkweaver',
      tech: 'deepwood' as string | null,
      hotkey: 'E',
      armor: 1,
      armorType: 'medium' as ArmorType,
      xp: 50,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 15, range: 0.5, cooldown: 1.4, windup: 0.35, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    mender: {
      name: 'Mender',
      hp: 260,
      speed: 2.8,
      radius: 0.3,
      sight: 9,
      pop: 2,
      cost: { gold: 110, wood: 55 },
      trainSeconds: 22,
      trainedAt: 'moonwell',
      requires: null,
      tech: 'deepwood' as string | null,
      hotkey: 'Q',
      armor: 0,
      armorType: 'light' as ArmorType,
      xp: 40,
      bounty: 0,
      attack: { type: 'magic' as AttackType, damage: 7, range: 4.5, cooldown: 1.8, windup: 0.4, acquire: 7, projectileSpeed: 10, minRange: 0, splash: 0 },
    },
    // A walking treant: crushes buildings up close, slow enough to kite.
    rootcrusher: {
      name: 'Rootcrusher',
      hp: 700,
      speed: 1.8,
      radius: 0.45,
      sight: 8,
      pop: 3,
      cost: { gold: 150, wood: 150 },
      trainSeconds: 34,
      trainedAt: 'rootpit',
      requires: null,
      tech: 'deepwood' as string | null,
      hotkey: 'Q',
      armor: 2,
      armorType: 'medium' as ArmorType,
      xp: 55,
      bounty: 0,
      attack: { type: 'siege' as AttackType, damage: 40, range: 0.6, cooldown: 2.6, windup: 0.6, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // ---- Elite units (see sim/elite.ts and CONFIG.veterancy / skills / mounts) ----
    // Crown signature: slow, armor-piercing flintlock shots; fires only standing still.
    musketeer: {
      name: 'Musketeer',
      hp: 300,
      speed: 2.6,
      radius: 0.3,
      sight: 9,
      pop: 2,
      cost: { gold: 170, wood: 40 },
      trainSeconds: 24,
      trainedAt: 'barracks',
      requires: 'smithy',
      tech: 'castle' as string | null,
      hotkey: 'T',
      armor: 1,
      armorType: 'light' as ArmorType,
      xp: 45,
      bounty: 0,
      attack: { type: 'shot' as AttackType, damage: 52, range: 7, cooldown: 4.5, windup: 0.7, acquire: 8, projectileSpeed: 28, minRange: 0, splash: 0 },
    },
    // Crown animal: fights on its own; a Bearwarden can ride it.
    warbear: {
      name: 'War Bear',
      hp: 760,
      speed: 3.0,
      radius: 0.46,
      sight: 8,
      pop: 3,
      cost: { gold: 170, wood: 70 },
      trainSeconds: 28,
      trainedAt: 'barracks',
      requires: 'smithy',
      tech: 'castle' as string | null,
      hotkey: 'D',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      xp: 55,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 22, range: 0.5, cooldown: 1.6, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Specialists: veteran soldiers who chose a role (not trainable; see CONFIG.specialize).
    sentinel: {
      name: 'Sentinel',
      hp: 500,
      speed: 2.7,
      radius: 0.36,
      sight: 8,
      pop: 2,
      cost: { gold: 235, wood: 25 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      xp: 50,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 15, range: 0.45, cooldown: 1.3, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    bearwarden: {
      name: 'Bearwarden',
      hp: 460,
      speed: 2.8,
      radius: 0.36,
      sight: 8,
      pop: 2,
      cost: { gold: 235, wood: 25 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 2,
      armorType: 'heavy' as ArmorType,
      xp: 50,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 17, range: 0.5, cooldown: 1.4, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Mounted: rider and animal as one unit (population, health and cost are the sums).
    bearrider: {
      name: 'Bear Rider',
      hp: 1220,
      speed: 3.3,
      radius: 0.48,
      sight: 9,
      pop: 5,
      cost: { gold: 405, wood: 95 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      xp: 110,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 30, range: 0.55, cooldown: 1.6, windup: 0.4, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Thornwild animal: fights on its own; a Wolfkeeper can ride it.
    naturewolf: {
      name: 'Nature Wolf',
      hp: 460,
      speed: 4.0,
      radius: 0.42,
      sight: 10,
      pop: 3,
      cost: { gold: 150, wood: 75 },
      trainSeconds: 24,
      trainedAt: 'den',
      requires: 'barkweaver',
      tech: 'deepwood' as string | null,
      hotkey: 'D',
      armor: 1,
      armorType: 'medium' as ArmorType,
      xp: 50,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 16, range: 0.45, cooldown: 1.1, windup: 0.3, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    barksentinel: {
      name: 'Bark Sentinel',
      hp: 420,
      speed: 2.8,
      radius: 0.36,
      sight: 8,
      pop: 2,
      cost: { gold: 185, wood: 75 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 2,
      armorType: 'heavy' as ArmorType,
      xp: 45,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 14, range: 0.45, cooldown: 1.3, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    wolfkeeper: {
      name: 'Wolfkeeper',
      hp: 380,
      speed: 3.0,
      radius: 0.35,
      sight: 9,
      pop: 2,
      cost: { gold: 185, wood: 75 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 1,
      armorType: 'heavy' as ArmorType,
      xp: 45,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 15, range: 0.55, cooldown: 1.3, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    wolfrider: {
      name: 'Wolf Rider',
      hp: 840,
      speed: 4.2,
      radius: 0.46,
      sight: 10,
      pop: 5,
      cost: { gold: 335, wood: 150 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 2,
      armorType: 'medium' as ArmorType,
      xp: 90,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 22, range: 0.5, cooldown: 1.2, windup: 0.3, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Thornwild signature: one unit, two forms (warrior / panther) sharing health.
    shifter: {
      name: 'Shapeshifter',
      hp: 440,
      speed: 2.9,
      radius: 0.34,
      sight: 9,
      pop: 2,
      cost: { gold: 160, wood: 55 },
      trainSeconds: 24,
      trainedAt: 'den',
      requires: 'barkweaver',
      tech: 'deepwood' as string | null,
      hotkey: 'T',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      xp: 45,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 15, range: 0.6, cooldown: 1.4, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    panther: {
      name: 'Shapeshifter (Panther)',
      hp: 440,
      speed: 4.3,
      radius: 0.38,
      sight: 10,
      pop: 2,
      cost: { gold: 160, wood: 55 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 0,
      armorType: 'light' as ArmorType,
      xp: 45,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 17, range: 0.45, cooldown: 1.0, windup: 0.25, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // ---- Myrclan (the third faction): swamp clans of beast-folk. Heavy bodies, little
    //      armour, plunder from every kill (see sim/factions.ts) ----
    // A rat-folk gatherer and builder with an oversized scrap basket.
    scavenger: {
      name: 'Scrap Scavenger',
      hp: 200,
      speed: 3.1,
      radius: 0.3,
      sight: 8,
      pop: 1,
      carryGold: 10,
      carryWood: 10,
      mineSeconds: 2.0,
      chopSeconds: 0.6,
      woodPerChop: 1,
      cost: { gold: 70, wood: 0 },
      trainSeconds: 15,
      trainedAt: 'clanhall',
      requires: null,
      tech: null as string | null,
      hotkey: 'Q',
      armor: 0,
      armorType: 'medium' as ArmorType,
      xp: 15,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 5, range: 0.4, cooldown: 1.6, windup: 0.45, acquire: 0, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Holds the line: a spear that bites deep into riders and beasts (see VS_MOUNTED).
    boarguard: {
      name: 'Boar Guard',
      hp: 410,
      speed: 2.6,
      radius: 0.37,
      sight: 8,
      pop: 2,
      cost: { gold: 125, wood: 15 },
      trainSeconds: 20,
      trainedAt: 'warcamp',
      requires: null,
      tech: null as string | null,
      hotkey: 'Q',
      armor: 1,
      armorType: 'heavy' as ArmorType,
      xp: 35,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 16, range: 0.5, cooldown: 1.35, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Lean hyena-folk javelin thrower.
    gnoll: {
      name: 'Gnoll Hunter',
      hp: 220,
      speed: 3.0,
      radius: 0.3,
      sight: 9,
      pop: 2,
      cost: { gold: 110, wood: 20 },
      trainSeconds: 17,
      trainedAt: 'warcamp',
      requires: 'timberyard',
      tech: null as string | null,
      hotkey: 'W',
      armor: 0,
      armorType: 'light' as ArmorType,
      xp: 30,
      bounty: 0,
      attack: { type: 'pierce' as AttackType, damage: 17, range: 5.5, cooldown: 1.6, windup: 0.45, acquire: 7, projectileSpeed: 13, minRange: 0, splash: 0 },
    },
    // A swift swamp lizard that scouts; it does not pick fights.
    marshscout: {
      name: 'Marsh Scout',
      hp: 170,
      speed: 4.5,
      radius: 0.32,
      sight: 12,
      pop: 1,
      cost: { gold: 60, wood: 0 },
      trainSeconds: 12,
      trainedAt: 'warcamp',
      requires: null,
      tech: null as string | null,
      hotkey: 'R',
      armor: 0,
      armorType: 'light' as ArmorType,
      xp: 12,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 5, range: 0.4, cooldown: 1.4, windup: 0.3, acquire: 0, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Standard cavalry, trained already mounted.
    boarrider: {
      name: 'Boar Rider',
      hp: 560,
      speed: 3.6,
      radius: 0.45,
      sight: 9,
      pop: 3,
      cost: { gold: 165, wood: 80 },
      trainSeconds: 26,
      trainedAt: 'warcamp',
      requires: 'scrapforge',
      tech: 'warlodge' as string | null,
      hotkey: 'E',
      armor: 1,
      armorType: 'medium' as ArmorType,
      xp: 50,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 18, range: 0.5, cooldown: 1.6, windup: 0.35, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Heals nearby wounded allies with its brews.
    toadshaman: {
      name: 'Toad Shaman',
      hp: 280,
      speed: 2.6,
      radius: 0.34,
      sight: 9,
      pop: 2,
      cost: { gold: 130, wood: 35 },
      trainSeconds: 22,
      trainedAt: 'brewhut',
      requires: null,
      tech: 'warlodge' as string | null,
      hotkey: 'Q',
      armor: 0,
      armorType: 'light' as ArmorType,
      xp: 40,
      bounty: 0,
      attack: { type: 'magic' as AttackType, damage: 7, range: 4.5, cooldown: 1.8, windup: 0.4, acquire: 7, projectileSpeed: 10, minRange: 0, splash: 0 },
    },
    // Heavy siege that hurls boulders: shorter reach than a Mangonel, but it can take a beating.
    ogre: {
      name: 'Boulder Ogre',
      hp: 720,
      speed: 1.9,
      radius: 0.45,
      sight: 8,
      pop: 3,
      cost: { gold: 170, wood: 100 },
      trainSeconds: 34,
      trainedAt: 'ogrepit',
      requires: null,
      tech: 'warlodge' as string | null,
      hotkey: 'Q',
      armor: 0,
      armorType: 'medium' as ArmorType,
      xp: 55,
      bounty: 0,
      attack: { type: 'siege' as AttackType, damage: 48, range: 6.5, cooldown: 3.6, windup: 0.9, acquire: 7, projectileSpeed: 9, minRange: 1.5, splash: 1.3 },
    },
    // Signature line-breaker: its axe cleaves the enemies around its target (splash). Slow and big: kite it.
    minotaur: {
      name: 'Minotaur',
      hp: 820,
      speed: 2.7,
      radius: 0.42,
      sight: 8,
      pop: 4,
      cost: { gold: 280, wood: 110 },
      trainSeconds: 30,
      trainedAt: 'warcamp',
      requires: 'scrapforge',
      tech: 'warlodge' as string | null,
      hotkey: 'T',
      armor: 2,
      armorType: 'medium' as ArmorType,
      xp: 60,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 36, range: 0.55, cooldown: 2.3, windup: 0.85, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 1.2 },
    },
    // Myrclan animal: overlapping plates; fights on its own and a Lizard Keeper can ride it.
    armoredlizard: {
      name: 'Armored Lizard',
      hp: 820,
      speed: 2.7,
      radius: 0.47,
      sight: 8,
      pop: 3,
      cost: { gold: 170, wood: 70 },
      trainSeconds: 28,
      trainedAt: 'warcamp',
      requires: 'scrapforge',
      tech: 'warlodge' as string | null,
      hotkey: 'D',
      armor: 4,
      armorType: 'heavy' as ArmorType,
      xp: 55,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 18, range: 0.5, cooldown: 1.7, windup: 0.45, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Specialists (not trainable; see CONFIG.specialize).
    tusksentinel: {
      name: 'Tusk Sentinel',
      hp: 520,
      speed: 2.6,
      radius: 0.38,
      sight: 8,
      pop: 2,
      cost: { gold: 230, wood: 35 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      xp: 50,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 14, range: 0.5, cooldown: 1.35, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    lizardkeeper: {
      name: 'Lizard Keeper',
      hp: 470,
      speed: 2.7,
      radius: 0.37,
      sight: 8,
      pop: 2,
      cost: { gold: 230, wood: 35 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 2,
      armorType: 'heavy' as ArmorType,
      xp: 50,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 16, range: 0.55, cooldown: 1.4, windup: 0.4, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Mounted: Lizard Keeper and Armored Lizard as one unit.
    lizardrider: {
      name: 'Lizard Rider',
      hp: 1290,
      speed: 2.9,
      radius: 0.48,
      sight: 9,
      pop: 5,
      cost: { gold: 400, wood: 105 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      tech: null as string | null,
      hotkey: '',
      armor: 4,
      armorType: 'heavy' as ArmorType,
      xp: 110,
      bounty: 0,
      attack: { type: 'normal' as AttackType, damage: 28, range: 0.55, cooldown: 1.6, windup: 0.45, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    // Hostile neutrals that guard expansions. Not trainable by anyone.
    brigand: {
      name: 'Brigand',
      hp: 300,
      speed: 2.6,
      radius: 0.35,
      /** Vision radius in tiles. */
      sight: 7,
      pop: 0,
      cost: { gold: 0, wood: 0 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: '',
      armor: 1,
      armorType: 'medium' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 40,
      bounty: 25,
      attack: { type: 'normal' as AttackType, damage: 11, range: 0.45, cooldown: 1.4, windup: 0.4, acquire: 5, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    poacher: {
      name: 'Poacher',
      hp: 200,
      speed: 2.6,
      radius: 0.3,
      /** Vision radius in tiles. */
      sight: 8,
      pop: 0,
      cost: { gold: 0, wood: 0 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: '',
      armor: 0,
      armorType: 'light' as ArmorType,
      /** Experience granted to the killer's nearby hero, and gold bounty to the killer. */
      xp: 30,
      bounty: 20,
      attack: { type: 'pierce' as AttackType, damage: 10, range: 5, cooldown: 1.7, windup: 0.5, acquire: 6, projectileSpeed: 11, minRange: 0, splash: 0 },
    },
    chief: {
      name: 'Brigand Chief',
      hp: 650,
      speed: 2.6,
      radius: 0.45,
      sight: 8,
      pop: 0,
      cost: { gold: 0, wood: 0 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: '',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      xp: 90,
      bounty: 60,
      attack: { type: 'normal' as AttackType, damage: 20, range: 0.5, cooldown: 1.6, windup: 0.45, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    hero: {
      name: 'Marshal',
      hp: 650,
      speed: 3.0,
      radius: 0.4,
      sight: 10,
      pop: 3,
      cost: { gold: 250, wood: 50 },
      trainSeconds: 30,
      trainedAt: 'altar',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: 'Q',
      armor: 3,
      armorType: 'hero' as ArmorType,
      xp: 0, // a slain hero is worth CONFIG.hero.killXpPerLevel x level
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 22, range: 0.5, cooldown: 1.5, windup: 0.4, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    ranger: {
      name: 'Pathfinder',
      hp: 540,
      speed: 3.1,
      radius: 0.4,
      sight: 11,
      pop: 3,
      cost: { gold: 250, wood: 50 },
      trainSeconds: 30,
      trainedAt: 'altar',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: 'W',
      armor: 1,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 19, range: 6, cooldown: 1.4, windup: 0.4, acquire: 8, projectileSpeed: 13, minRange: 0, splash: 0 },
    },
    sage: {
      name: 'Sage',
      hp: 580,
      speed: 2.9,
      radius: 0.4,
      sight: 10,
      pop: 3,
      cost: { gold: 250, wood: 50 },
      trainSeconds: 30,
      trainedAt: 'altar',
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: 'E',
      armor: 2,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 19, range: 5.5, cooldown: 1.6, windup: 0.4, acquire: 7, projectileSpeed: 11, minRange: 0, splash: 0 },
    },
    // Thornwild heroes (Elder Circle).
    warden: {
      name: 'Thorn Warden',
      hp: 700,
      speed: 2.9,
      radius: 0.4,
      sight: 10,
      pop: 3,
      cost: { gold: 240, wood: 60 },
      trainSeconds: 30,
      trainedAt: 'circle',
      requires: null,
      tech: null as string | null,
      hotkey: 'Q',
      armor: 4,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 20, range: 0.5, cooldown: 1.5, windup: 0.4, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    huntress: {
      name: 'Huntress',
      hp: 520,
      speed: 3.3,
      radius: 0.4,
      sight: 11,
      pop: 3,
      cost: { gold: 240, wood: 60 },
      trainSeconds: 30,
      trainedAt: 'circle',
      requires: null,
      tech: null as string | null,
      hotkey: 'W',
      armor: 1,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 18, range: 6.5, cooldown: 1.35, windup: 0.4, acquire: 8, projectileSpeed: 13, minRange: 0, splash: 0 },
    },
    speaker: {
      name: 'Grove Speaker',
      hp: 560,
      speed: 2.9,
      radius: 0.4,
      sight: 10,
      pop: 3,
      cost: { gold: 240, wood: 60 },
      trainSeconds: 30,
      trainedAt: 'circle',
      requires: null,
      tech: null as string | null,
      hotkey: 'E',
      armor: 1,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 17, range: 5.5, cooldown: 1.6, windup: 0.4, acquire: 7, projectileSpeed: 11, minRange: 0, splash: 0 },
    },
    // Neutral creeps (camp guards). Not trainable by anyone.
    // Myrclan heroes (Ancestor Shrine).
    chieftain: {
      name: 'Boar Chieftain',
      hp: 700,
      speed: 2.9,
      radius: 0.42,
      sight: 10,
      pop: 3,
      cost: { gold: 250, wood: 50 },
      trainSeconds: 30,
      trainedAt: 'shrine',
      requires: null,
      tech: null as string | null,
      hotkey: 'Q',
      armor: 3,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 23, range: 0.5, cooldown: 1.55, windup: 0.45, acquire: 7, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    huntmaster: {
      name: 'Gnoll Huntmaster',
      hp: 530,
      speed: 3.2,
      radius: 0.4,
      sight: 11,
      pop: 3,
      cost: { gold: 250, wood: 50 },
      trainSeconds: 30,
      trainedAt: 'shrine',
      requires: null,
      tech: null as string | null,
      hotkey: 'W',
      armor: 1,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 19, range: 6, cooldown: 1.4, windup: 0.4, acquire: 8, projectileSpeed: 14, minRange: 0, splash: 0 },
    },
    oracle: {
      name: 'Marsh Oracle',
      hp: 600,
      speed: 2.7,
      radius: 0.42,
      sight: 10,
      pop: 3,
      cost: { gold: 250, wood: 50 },
      trainSeconds: 30,
      trainedAt: 'shrine',
      requires: null,
      tech: null as string | null,
      hotkey: 'E',
      armor: 2,
      armorType: 'hero' as ArmorType,
      xp: 0,
      bounty: 0,
      attack: { type: 'hero' as AttackType, damage: 18, range: 5.5, cooldown: 1.6, windup: 0.4, acquire: 7, projectileSpeed: 10, minRange: 0, splash: 0 },
    },
    wolf: {
      name: 'Timber Wolf',
      hp: 220,
      speed: 3.4,
      radius: 0.35,
      sight: 8,
      pop: 0,
      cost: { gold: 0, wood: 0 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: '',
      armor: 0,
      armorType: 'medium' as ArmorType,
      xp: 25,
      bounty: 12,
      attack: { type: 'normal' as AttackType, damage: 9, range: 0.4, cooldown: 1.2, windup: 0.3, acquire: 5, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
    brute: {
      name: 'Bog Brute',
      hp: 1100,
      speed: 2.4,
      radius: 0.48,
      sight: 8,
      pop: 0,
      cost: { gold: 0, wood: 0 },
      trainSeconds: 0,
      trainedAt: null,
      requires: null,
      /** Research that must be complete (a tier), or null. */
      tech: null as string | null,
      hotkey: '',
      armor: 3,
      armorType: 'heavy' as ArmorType,
      xp: 140,
      bounty: 90,
      attack: { type: 'normal' as AttackType, damage: 30, range: 0.55, cooldown: 1.9, windup: 0.5, acquire: 6, projectileSpeed: 0, minRange: 0, splash: 0 },
    },
  },

  /**
   * The hero. One per player (alive, training or awaiting revival). Gains
   * experience when its owner kills enemies within xpRadius of it, levels up
   * to maxLevel, and grows stronger per level. A fallen hero keeps its level
   * and can be revived at an Altar for a level-scaled cost and time.
   */
  /**
   * Heroes. Rules shared by every hero type; per-type numbers are in
   * CONFIG.heroTypes. A player may have 1 hero, 2 once fortified to a Castle,
   * each of a different type. A hero gains experience when its owner kills
   * enemies within xpRadius of it (shared among heroes there), levels up to
   * maxLevel, and grows stronger per level. Neutral kills give less
   * experience to higher-level heroes (creepXpFactor), so creeping alone
   * cannot max a hero. A fallen hero keeps its level, experience and items,
   * and can be revived at the Hall of Valor for a level-scaled cost and time.
   */
  hero: {
    maxLevel: 5,
    /** Total experience needed for each level (index 0 = level 1). */
    xpForLevel: [0, 200, 500, 900, 1400],
    xpRadius: 12,
    killXpPerLevel: 60,
    /** Share of neutral-kill experience by hero level (index 0 = level 1). */
    creepXpFactor: [1, 0.8, 0.65, 0.5, 0.4],
    /** Heroes allowed: one, plus one more with Fortify to Castle. */
    maxHeroes: 1,
    maxHeroesCastle: 2,
    inventorySize: 3,
    /** Snare (Gnoll Huntmaster): traps a hero may have set at once, the distance at which an
     *  enemy unit spots one, and how long the slow lasts after the hold. */
    trapCap: 3,
    trapSpot: 1.5,
    trapSlowSeconds: 4,
    revive: { goldBase: 100, goldPerLevel: 50, secondsBase: 20, secondsPerLevel: 5 },
    /**
     * Every ability lists the same fields. Per-rank arrays: rank 1 at levels
     * 1-2, 2 at 3-4, 3 at 5. target: 'enemy' / 'ally' (a unit), 'point'
     * (ground) or 'none' (around the hero).
     */
    abilities: {
      hammer: {
        effect: 'bolt' as AbilityEffect,
        name: 'Stormhammer', hero: 'hero', hotkey: 'Q', learnLevel: 1, target: 'enemy', range: 6, radius: 0, mana: 75, cooldown: 10,
        damage: [90, 140, 190], stun: [1.5, 2, 2.5], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 14,
        desc: 'Hurls a hammer that damages and stuns an enemy unit.',
      },
      cry: {
        effect: 'rally' as AbilityEffect,
        name: 'Battle Cry', hero: 'hero', hotkey: 'W', learnLevel: 2, target: 'none', range: 0, radius: 8, mana: 60, cooldown: 30,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [12, 12, 12], bonus: [0.15, 0.25, 0.35], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Nearby allies deal more damage for a while.',
      },
      mend: {
        effect: 'heal' as AbilityEffect,
        name: 'Mend', hero: 'hero', hotkey: 'E', learnLevel: 3, target: 'ally', range: 6, radius: 0, mana: 50, cooldown: 8,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [150, 225, 300], projectileSpeed: 0,
        desc: 'Heals one of your units.',
      },
      volley: {
        effect: 'area' as AbilityEffect,
        name: 'Volley', hero: 'ranger', hotkey: 'Q', learnLevel: 1, target: 'point', range: 8, radius: 2.5, mana: 70, cooldown: 12,
        damage: [70, 105, 140], stun: [0, 0, 0], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'A rain of arrows damages every enemy unit in an area.',
      },
      mark: {
        effect: 'mark' as AbilityEffect,
        name: "Hunter's Mark", hero: 'ranger', hotkey: 'W', learnLevel: 2, target: 'enemy', range: 8, radius: 0, mana: 40, cooldown: 14,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [10, 12, 14], bonus: [0.2, 0.3, 0.4], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'The marked enemy takes extra damage from every source.',
      },
      farsight: {
        effect: 'reveal' as AbilityEffect,
        name: 'Far Sight', hero: 'ranger', hotkey: 'E', learnLevel: 3, target: 'point', range: 999, radius: 9, mana: 50, cooldown: 30,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [10, 14, 18], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Reveals any spot on the map for a while.',
      },
      flame: {
        effect: 'burn' as AbilityEffect,
        name: 'Flame Burst', hero: 'sage', hotkey: 'Q', learnLevel: 1, target: 'point', range: 7, radius: 2.5, mana: 80, cooldown: 8,
        damage: [95, 145, 195], stun: [0, 0, 0], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Fire erupts at a spot, burning enemy units and buildings there.',
      },
      slow: {
        effect: 'slow' as AbilityEffect,
        name: 'Slow', hero: 'sage', hotkey: 'W', learnLevel: 2, target: 'enemy', range: 7, radius: 0, mana: 35, cooldown: 9,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [6, 8, 10], bonus: [0.4, 0.5, 0.6], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'An enemy unit moves and attacks much more slowly.',
      },
      ward: {
        effect: 'ward' as AbilityEffect,
        name: 'Arcane Ward', hero: 'sage', hotkey: 'E', learnLevel: 3, target: 'ally', range: 6, radius: 0, mana: 55, cooldown: 12,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [15, 15, 15], bonus: [5, 8, 11], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Shields one of your units with extra armor.',
      },
      entangle: {
        effect: 'bolt' as AbilityEffect,
        name: 'Entangle', hero: 'warden', hotkey: 'Q', learnLevel: 1, target: 'enemy', range: 5, radius: 0, mana: 70, cooldown: 11,
        damage: [60, 100, 140], stun: [1.75, 2.25, 2.75], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Roots burst from the ground: an enemy unit is held fast and hurt.',
      },
      barkskin: {
        effect: 'ward' as AbilityEffect,
        name: 'Barkskin', hero: 'warden', hotkey: 'W', learnLevel: 2, target: 'ally', range: 6, radius: 0, mana: 50, cooldown: 12,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [15, 15, 15], bonus: [4, 6, 8], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Covers one of your units in bark: extra armor for a while.',
      },
      // Wild Howl (Thornwild's rhythm): nearby allies move bonus[] faster for duration[], and
      // while it lasts their regrowth needs only CONFIG.wild.howlRegenDelay quiet seconds
      // (still never while hurt or fighting). For breaking off, and for coming back.
      howl: {
        effect: 'howl' as AbilityEffect,
        name: 'Wild Howl', hero: 'warden', hotkey: 'E', learnLevel: 3, target: 'none', range: 0, radius: 8, mana: 65, cooldown: 30,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [8, 8, 8], bonus: [0.3, 0.35, 0.4], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Nearby allies run faster for 8 seconds, and start regrowing as soon as they are out of the fight.',
      },
      thornrain: {
        effect: 'area' as AbilityEffect,
        name: 'Thorn Rain', hero: 'huntress', hotkey: 'Q', learnLevel: 1, target: 'point', range: 8, radius: 2.5, mana: 70, cooldown: 12,
        damage: [65, 100, 135], stun: [0, 0, 0], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'A shower of thorns damages every enemy unit in an area.',
      },
      snare: {
        effect: 'slow' as AbilityEffect,
        name: 'Snare', hero: 'huntress', hotkey: 'W', learnLevel: 2, target: 'enemy', range: 8, radius: 0, mana: 35, cooldown: 10,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [6, 8, 10], bonus: [0.35, 0.45, 0.55], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'A snared enemy moves and attacks more slowly.',
      },
      owl: {
        effect: 'reveal' as AbilityEffect,
        name: 'Owl Eyes', hero: 'huntress', hotkey: 'E', learnLevel: 3, target: 'point', range: 999, radius: 9, mana: 50, cooldown: 30,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [10, 14, 18], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'An owl reveals any spot on the map for a while.',
      },
      swarm: {
        effect: 'burn' as AbilityEffect,
        name: 'Swarm', hero: 'speaker', hotkey: 'Q', learnLevel: 1, target: 'point', range: 7, radius: 2.5, mana: 80, cooldown: 8,
        damage: [90, 140, 190], stun: [0, 0, 0], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Stinging insects swarm a spot, hurting enemy units and buildings there.',
      },
      wither: {
        effect: 'mark' as AbilityEffect,
        name: 'Wither', hero: 'speaker', hotkey: 'W', learnLevel: 2, target: 'enemy', range: 8, radius: 0, mana: 40, cooldown: 14,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [10, 12, 14], bonus: [0.2, 0.3, 0.4], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'The withered enemy takes extra damage from every source.',
      },
      regrowth: {
        effect: 'heal' as AbilityEffect,
        name: 'Regrowth', hero: 'speaker', hotkey: 'E', learnLevel: 3, target: 'ally', range: 6, radius: 0, mana: 50, cooldown: 8,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [0, 0, 0], bonus: [0, 0, 0], heal: [150, 225, 300], projectileSpeed: 0,
        desc: 'Heals one of your units.',
      },
      // ---- Myrclan heroes (provisional numbers; see sim/myrclan.ts for the effects) ----
      // Charge: a straight dash over open ground (walls, water and buildings stop it); on
      // arrival up to bonus[] enemies within radius are hurt and dazed for stun[] seconds.
      gorecharge: {
        effect: 'dash' as AbilityEffect,
        name: 'Charge', hero: 'chieftain', hotkey: 'Q', learnLevel: 1, target: 'point', range: 6, radius: 1.4, mana: 70, cooldown: 12,
        damage: [60, 95, 130], stun: [0.75, 1, 1.25], duration: [0, 0, 0], bonus: [3, 3, 4], heal: [0, 0, 0], projectileSpeed: 11,
        desc: 'Charges along open ground and slams into the enemies where it stops: up to 3 (4 at rank 3) are hurt and briefly dazed.',
      },
      // Warcry (Myrclan's commit): a short, violent surge, bonus[] more damage for duration[],
      // after which everyone it touched is winded for CONFIG.myr.frenzyWinded seconds. The
      // Crown's Battle Cry is the steady version (less, for longer, no price).
      warcry: {
        effect: 'frenzy' as AbilityEffect,
        name: 'Warcry', hero: 'chieftain', hotkey: 'W', learnLevel: 2, target: 'none', range: 0, radius: 8, mana: 60, cooldown: 30,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [5, 5, 5], bonus: [0.5, 0.65, 0.8], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'A bellow on the war horn: nearby allies strike far harder for 5 seconds, then are winded for a few seconds.',
      },
      // Endurance: the Chieftain takes bonus[] less damage (never all of it) for duration[].
      endurance: {
        effect: 'endure' as AbilityEffect,
        name: 'Endurance', hero: 'chieftain', hotkey: 'E', learnLevel: 3, target: 'none', range: 0, radius: 0, mana: 50, cooldown: 25,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [6, 8, 10], bonus: [0.25, 0.35, 0.45], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Sets his hooves and grits his tusks: takes 25% (35%, 45%) less damage for a few seconds.',
      },
      markedprey: {
        effect: 'mark' as AbilityEffect,
        name: 'Marked Prey', hero: 'huntmaster', hotkey: 'Q', learnLevel: 1, target: 'enemy', range: 8, radius: 0, mana: 40, cooldown: 14,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [10, 12, 14], bonus: [0.2, 0.3, 0.4], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Marks one enemy for the pack: it takes extra damage from every source while the mark lasts.',
      },
      // Piercing Javelin: a line `range` long and radius wide; hits the first bonus[] enemies along it.
      javelin: {
        effect: 'pierce' as AbilityEffect,
        name: 'Piercing Javelin', hero: 'huntmaster', hotkey: 'W', learnLevel: 2, target: 'point', range: 8, radius: 0.6, mana: 65, cooldown: 10,
        damage: [80, 120, 160], stun: [0, 0, 0], duration: [0, 0, 0], bonus: [3, 4, 5], heal: [0, 0, 0], projectileSpeed: 18,
        desc: 'Hurls a barbed javelin in a straight line: it passes through up to 3 (4, 5) enemies.',
      },
      // Snare: a trap at the spot for duration[] seconds (at most hero.trapCap at once). Hidden from
      // enemies until one comes within hero.trapSpot tiles; the first enemy to step in is held for
      // stun[] seconds, then slowed by bonus[] for hero.trapSlowSeconds.
      snare2: {
        effect: 'trap' as AbilityEffect,
        name: 'Snare', hero: 'huntmaster', hotkey: 'E', learnLevel: 3, target: 'point', range: 6, radius: 0.9, mana: 40, cooldown: 12,
        damage: [20, 30, 40], stun: [1.5, 2, 2.5], duration: [30, 40, 50], bonus: [0.4, 0.5, 0.6], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Sets a hidden jaw trap (up to 3 at once). The first enemy to step in is held fast, then slowed. Enemies close by can spot it.',
      },
      // Healing Mist: allied units in the area regain heal[] health per second for duration[].
      mist: {
        effect: 'mist' as AbilityEffect,
        name: 'Healing Mist', hero: 'oracle', hotkey: 'Q', learnLevel: 1, target: 'point', range: 6, radius: 3, mana: 75, cooldown: 14,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [5, 5, 5], bonus: [0, 0, 0], heal: [18, 26, 34], projectileSpeed: 0,
        desc: 'A healing mist rises from the ritual bowl: your units in it regain health for 5 seconds.',
      },
      // Bog Field: enemies inside move and attack bonus[] slower while there (not permanent terrain).
      bog: {
        effect: 'bog' as AbilityEffect,
        name: 'Bog Field', hero: 'oracle', hotkey: 'W', learnLevel: 2, target: 'point', range: 7, radius: 3, mana: 60, cooldown: 16,
        damage: [0, 0, 0], stun: [0, 0, 0], duration: [6, 8, 10], bonus: [0.35, 0.45, 0.55], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'The ground turns to sucking bog for a while: enemies in it move and attack more slowly.',
      },
      // Spirit Invocation: each second for duration[], toad spirits strike up to bonus[] enemies in the area.
      spirits: {
        effect: 'spirits' as AbilityEffect,
        name: 'Spirit Invocation', hero: 'oracle', hotkey: 'E', learnLevel: 3, target: 'point', range: 7, radius: 3, mana: 90, cooldown: 25,
        damage: [25, 35, 45], stun: [0, 0, 0], duration: [6, 6, 6], bonus: [2, 3, 4], heal: [0, 0, 0], projectileSpeed: 0,
        desc: 'Calls ancestor spirits for 6 seconds: each second they strike up to 2 (3, 4) enemy units in the area.',
      },
    },
  },

  /**
   * Veterancy (sim/elite.ts). Ordinary troops earn experience for the match
   * from what they do in real fights: damage dealt to enemies, damage taken
   * from them, and healing allies who are under attack. Nothing is earned
   * from friendly fire, from healing out of combat, or beyond neutralCap from
   * neutral camps. Ranks: Recruit, Veteran (veteranXp), then eligible to
   * specialize (eligibleXp). Experience is lost with the unit and never
   * carries over to another match.
   */
  veterancy: {
    veteranXp: 120,
    eligibleXp: 300,
    /** Experience per point of damage dealt to enemy units / buildings. */
    perDamage: 0.25,
    perBuildingDamage: 0.05,
    /** Experience per point of damage taken from enemies (after armor and shields). */
    perDamageTaken: 0.12,
    /** Experience per point healed, if the patient was hurt within combatSeconds. */
    perHeal: 0.2,
    combatSeconds: 5,
    /** Share of a victim's xp value given to the unit that lands the killing blow. */
    killShare: 0.5,
    /** Most experience a unit can earn from neutral camps in a whole match. */
    neutralCap: 60,
    /** Veteran rank and up: modest bonuses. */
    damageBonus: 0.08,
    armorBonus: 1,
  },

  /**
   * Specialization: an eligible veteran walks to the building and, on
   * arrival, pays and becomes the specialist for the rest of its life.
   * Both factions need the same experience and pay a similar price.
   */
  specialize: {
    sentinel: { role: 'Defender · Shield Stance', from: 'guard', at: 'smithy', cost: { gold: 100, wood: 25 }, hotkey: 'Z', desc: 'A heavier shield and Shield Stance: braced, it shrugs off arrows and blows but moves and strikes slowly.' },
    bearwarden: { role: 'Rider · mounts a War Bear', from: 'guard', at: 'smithy', cost: { gold: 100, wood: 25 }, hotkey: 'X', desc: 'A bear handler with a war hammer. Can ride a War Bear, becoming a Bear Rider.' },
    barksentinel: { role: 'Defender · Bark Shield', from: 'thornguard', at: 'barkweaver', cost: { gold: 85, wood: 40 }, hotkey: 'Z', desc: 'A rooted bark warrior. Bark Shield covers an ally (or itself) in bark that soaks up damage.' },
    wolfkeeper: { role: 'Rider · mounts a Nature Wolf', from: 'thornguard', at: 'barkweaver', cost: { gold: 85, wood: 40 }, hotkey: 'X', desc: 'A wolf tracker with a hunting spear. Can ride a Nature Wolf, becoming a Wolf Rider.' },
    tusksentinel: { role: 'Defender · Brace', from: 'boarguard', at: 'scrapforge', cost: { gold: 100, wood: 25 }, hotkey: 'Z', desc: 'A great hide-and-bone tusk shield and Brace: braced, it shrugs off blows from the front, but is slow and open to flanking.' },
    lizardkeeper: { role: 'Rider · mounts an Armored Lizard', from: 'boarguard', at: 'scrapforge', cost: { gold: 100, wood: 25 }, hotkey: 'X', desc: 'A lizard handler with a hook spear. Can ride an Armored Lizard, becoming a Lizard Rider.' },
  },

  /**
   * Mounted pairs. Mounting: the rider walks to the animal, then both hold
   * still for mountSeconds (interrupted by damage or a new order). Health and
   * population are the sums; cooldowns and experience stay with the rider.
   * Dismounting needs calmSeconds without damage and splits the health in
   * proportion, so neither ever heals by it. If the mount dies, both die.
   */
  mounts: {
    bearrider: { rider: 'bearwarden', animal: 'warbear' },
    wolfrider: { rider: 'wolfkeeper', animal: 'naturewolf' },
    lizardrider: { rider: 'lizardkeeper', animal: 'armoredlizard' },
  },
  mounting: { mountSeconds: 2, reach: 0.6, calmSeconds: 5 },

  /**
   * Unit skills (not hero abilities: no mana, just cooldowns). target:
   * 'none', 'enemy' (a unit), 'ally' (a unit) or 'point'.
   */
  skills: {
    stance: { name: 'Shield Stance', units: ['sentinel'], hotkey: 'Q', target: 'none', range: 0, cooldown: 2, armor: 4, rangedTaken: 0.5, speed: 0.55, attackSlow: 0.25, desc: 'Toggle: brace the tower shield. +4 armor and half damage from arrows, shots and bolts, but slower to move and strike.' },
    barkshield: { name: 'Bark Shield', units: ['barksentinel'], hotkey: 'Q', target: 'ally', range: 5, cooldown: 20, absorb: 150, seconds: 12, desc: 'Covers an ally (or itself) in bark that absorbs 150 damage for 12 seconds.' },
    charge: { name: 'Charge', units: ['bearrider'], hotkey: 'Q', target: 'point', range: 6, cooldown: 16, speed: 9, damage: 40, push: 1.5, stun: 0.6, desc: 'Bowls forward in a straight line: enemies in the way are hurt, knocked aside and briefly dazed. Stops at walls, water and buildings.' },
    leap: { name: 'Leap', units: ['wolfrider'], hotkey: 'Q', target: 'point', range: 6, cooldown: 12, speed: 12, damage: 30, radius: 1.2, desc: 'Bounds to a spot it can stand on (not over water or cliffs) and savages enemies where it lands.' },
    aim: { name: 'Take Aim', units: ['musketeer'], hotkey: 'Q', target: 'enemy', range: 9, cooldown: 20, prepare: 2, damage: 140, desc: 'Kneels and aims for 2 seconds, then fires a heavy shot. Moving or a new order spoils the aim.' },
    root: { name: 'Rootbind', units: ['shifter'], hotkey: 'Q', target: 'enemy', range: 4.5, cooldown: 14, damage: 15, seconds: 2.5, desc: 'Roots burst up around one enemy: it cannot move for 2.5 seconds (it can still fight).' },
    pounce: { name: 'Pounce', units: ['panther'], hotkey: 'Q', target: 'enemy', range: 5, cooldown: 10, speed: 11, damage: 35, desc: 'Springs at an enemy along open ground and mauls it.' },
    brace: { name: 'Brace', units: ['tusksentinel'], hotkey: 'Q', target: 'none', range: 0, cooldown: 2, frontTaken: 0.35, arc: 1.2, speed: 0.35, attackSlow: 0.2, desc: 'Toggle: plant the tusk shield. Blows and missiles from the front (the lit arc) do 35% damage, but it moves and strikes slowly and is open from the flanks and rear.' },
    tailsweep: { name: 'Tail Sweep', units: ['lizardrider'], hotkey: 'Q', target: 'none', range: 0, cooldown: 14, damage: 35, radius: 1.7, push: 1, desc: 'The lizard whips its armored tail around: every enemy close by is hurt and knocked back.' },
    // ---- Core abilities of ordinary troops: one per unit type. Keys follow the role, so a mixed
    // army never has two on one key: melee Q, ranged W, cavalry E, support R, siege T, scout F.
    // Toggles ("modes") have setup and pack-up times; a Move or Attack-move order packs up
    // first. Thornwild: control, damage spread over groups, regrowth, coordination.
    takeroot: { name: 'Take Root', units: ['thornguard'], hotkey: 'Q', target: 'none', range: 0, cooldown: 3, setup: 0.5, pack: 0.5, armor: 3, regen: 4, desc: 'Toggle: roots into the ground. It cannot move, but gains +3 armor, regrows 4 health a second even while fighting, and cannot be shoved aside. Moving uproots it (half a second).' },
    volley: { name: 'Thorn Volley', units: ['slinger'], hotkey: 'W', target: 'none', range: 0, cooldown: 20, shots: 3, extra: 2, share: 0.5, radius: 2.5, seconds: 10, slow: 0.25, slowSeconds: 2, desc: 'Its next 3 attacks also strike up to 2 other enemies near the target for half damage (never the same enemy twice in a throw). Every thorn of the volley slows by 25% for 2 seconds.' },
    antlercharge: { name: 'Antler Charge', units: ['stagrider'], hotkey: 'E', target: 'point', range: 5, cooldown: 16, speed: 10, damage: 20, push: 1.4, stun: 0.3, desc: 'Charges in a straight line: enemies in the way are hurt, shoved aside and briefly dazed, opening a path to the archers and healers behind. Stops at walls, water and buildings.' },
    lifelink: { name: 'Life Link', units: ['mender'], hotkey: 'R', target: 'none', range: 5, cooldown: 24, links: 3, budget: 180, seconds: 6, leash: 8, desc: 'Links the 3 most wounded allies within 5 tiles for 6 seconds and shares 180 health among them (30 a second, to whoever is hurt; never more than 180 in all). A link breaks past 8 tiles.' },
    graspingroots: { name: 'Grasping Roots', units: ['rootcrusher'], hotkey: 'T', target: 'point', range: 6, cooldown: 18, radius: 1.8, seconds: 2.5, heroSeconds: 1.25, desc: 'Roots burst up in an area: enemy units there cannot move for 2.5 seconds (heroes 1.25), and charges stop. Rooted enemies can still attack. Follow it with a Thorn Volley.' },
    prowl: { name: 'Prowl', units: ['fox'], hotkey: 'F', target: 'none', range: 0, cooldown: 4, setup: 0, pack: 0, speed: 0.6, detect: 3, desc: 'Toggle: creeps low at 60% speed. Enemies see a prowling Fox only within 3 tiles of one of their units or buildings, and only where they could see anyway. Attacking or being hurt ends it.' },
    huntmark: { name: 'Hunt Mark', units: ['naturewolf'], hotkey: 'E', target: 'enemy', range: 0.6, cooldown: 12, damage: 12, seconds: 8, speed: 0.3, pack: 8, desc: 'Bites an enemy and marks it for 8 seconds: this wolf and your other wolves within 8 tiles run 30% faster while they chase it. A new mark replaces the old one; marks never stack.' },
    // Ironvale Crown: holds the line and protects what stands behind it.
    shieldwall: { name: 'Shield Wall', units: ['guard'], hotkey: 'Q', target: 'none', range: 0, cooldown: 2, setup: 0, pack: 0, speed: 0.6, selfRanged: 0.7, cover: 1.8, coverRanged: 0.85, desc: 'Toggle: shields locked. Takes 30% less damage from arrows, shots, bolts and towers, and allies within 1.8 tiles take 15% less; walks at 60% speed.' },
    longshot: { name: 'Longshot', units: ['archer'], hotkey: 'W', target: 'none', range: 0, cooldown: 3, setup: 1, pack: 0.5, bonus: 1.5, attackSlow: 0.15, desc: 'Toggle: plants its feet (1 second). +1.5 range, but shoots 15% slower and cannot move. A Move or Attack-move order packs up first (half a second).' },
    spyglass: { name: 'Spyglass', units: ['outrider'], hotkey: 'F', target: 'point', range: 12, cooldown: 30, radius: 5, seconds: 8, desc: 'Scans a spot up to 12 tiles away: it is revealed (radius 5) for 8 seconds.' },
    lancecharge: { name: 'Lance Charge', units: ['lancer'], hotkey: 'E', target: 'enemy', range: 6, cooldown: 18, speed: 11, damage: 40, stun: 0.5, desc: 'Lowers the lance and rides at one enemy along open ground: a heavy blow that dazes it for half a second.' },
    rescue: { name: 'Rescue Prayer', units: ['cleric'], hotkey: 'R', target: 'ally', range: 5, cooldown: 20, heal: 100, ward: 3, seconds: 5, desc: 'An urgent prayer for one ally: heals 100 at once and gives +3 armor for 5 seconds. (Prayers still heal on their own.)' },
    deploy: { name: 'Brace Frame', units: ['mangonel'], hotkey: 'T', target: 'none', range: 0, cooldown: 3, setup: 2, pack: 1.5, bonus: 2.5, desc: 'Toggle: stakes the frame down (2 seconds): +2.5 range, but it cannot move. A Move or Attack-move order packs it up first (1.5 seconds).' },
    // Myrclan: breaks the line.
    bellow: { name: 'Bellow', units: ['boarguard'], hotkey: 'Q', target: 'none', range: 0, cooldown: 26, radius: 2.5, armor: 2, seconds: 4, taunt: 2, desc: 'A furious bellow: enemy soldiers within 2.5 tiles turn to fight this Boar Guard for 2 seconds (heroes are not fooled), and it gains +2 armor for 4 seconds. They can be ordered away sooner.' },
    javelin: { name: 'Barbed Javelin', units: ['gnoll'], hotkey: 'W', target: 'enemy', range: 6, cooldown: 16, damage: 15, slow: 0.25, slowSeconds: 3, desc: 'Hurls a barbed javelin at an enemy: 15 damage and slowed by 25% for 3 seconds. Runners do not get away.' },
    scent: { name: 'Scent Trail', units: ['marshscout'], hotkey: 'F', target: 'enemy', range: 8, cooldown: 35, seconds: 20, desc: 'Marks an enemy unit with a reek: you see it wherever it goes, fog or not, for 20 seconds (not inside a mine).' },
    tonic: { name: 'Bitter Tonic', units: ['toadshaman'], hotkey: 'R', target: 'ally', range: 5, cooldown: 22, heal: 50, desc: 'Forces a foul tonic down an ally: heals 50 and purges roots, slows, stuns, marks and exhaustion.' },
    hurl: { name: 'Hurl Boulder', units: ['ogre'], hotkey: 'T', target: 'point', range: 9, cooldown: 22, damage: 40, splash: 1.8, stun: 0.5, speed: 8, desc: 'Heaves a huge boulder at a spot: it lands a moment later, crushing everything within 1.8 tiles (40 damage) and knocking them down for half a second.' },
    shift: { name: 'Shift Form', units: ['shifter', 'panther'], hotkey: 'V', target: 'none', range: 0, cooldown: 10, seconds: 1.5, desc: 'Takes 1.5 seconds to change between bark-armored warrior and swift panther. Health and cooldowns carry over.' },
  },

  /**
   * Items. Heroes carry up to CONFIG.hero.inventorySize, keep them through
   * death and revival, and can drop them for another hero. Permanent items
   * work while carried; consumables are used up. Tier decides where they
   * come from: camp drops (by camp level) and the neutral Trading Posts.
   */
  items: {
    blade: { name: 'Keen Blade', tier: 1, price: 160, hotkey: 'Q', consumable: false, damage: 4, armor: 0, hp: 0, mana: 0, speed: 0, heal: 0, restore: 0, desc: '+4 attack damage.' },
    mail: { name: 'Ringmail Vest', tier: 1, price: 160, hotkey: 'W', consumable: false, damage: 0, armor: 3, hp: 0, mana: 0, speed: 0, heal: 0, restore: 0, desc: '+3 armor.' },
    charm: { name: 'Charm of Vigor', tier: 1, price: 160, hotkey: 'E', consumable: false, damage: 0, armor: 0, hp: 150, mana: 0, speed: 0, heal: 0, restore: 0, desc: '+150 maximum health.' },
    draught: { name: 'Healing Draught', tier: 1, price: 75, hotkey: 'R', consumable: true, damage: 0, armor: 0, hp: 0, mana: 0, speed: 0, heal: 300, restore: 0, desc: 'Use: the hero regains 300 health.' },
    tonic: { name: 'Mana Tonic', tier: 1, price: 60, hotkey: 'T', consumable: true, damage: 0, armor: 0, hp: 0, mana: 0, speed: 0, heal: 0, restore: 150, desc: 'Use: the hero regains 150 mana.' },
    scroll: { name: 'Scroll of Return', tier: 1, price: 100, hotkey: 'Y', consumable: true, damage: 0, armor: 0, hp: 0, mana: 0, speed: 0, heal: 0, restore: 0, desc: 'Use: the hero returns at once to your nearest Keep.' },
    salve: { name: 'Mending Salve', tier: 1, price: 125, hotkey: 'D', consumable: true, damage: 0, armor: 0, hp: 0, mana: 0, speed: 0, heal: 150, restore: 0, desc: 'Use: your units within 6 tiles regain 150 health.' },
    // Tier 2: only from the hardest camps.
    boots: { name: 'Swift Boots', tier: 2, price: 0, hotkey: '', consumable: false, damage: 0, armor: 0, hp: 0, mana: 0, speed: 0.6, heal: 0, restore: 0, desc: '+0.6 movement speed.' },
    gauntlets: { name: 'Gauntlets of Might', tier: 2, price: 0, hotkey: '', consumable: false, damage: 9, armor: 0, hp: 0, mana: 0, speed: 0, heal: 0, restore: 0, desc: '+9 attack damage.' },
    circlet: { name: "Seer's Circlet", tier: 2, price: 0, hotkey: '', consumable: false, damage: 0, armor: 0, hp: 0, mana: 120, speed: 0, heal: 0, restore: 0, desc: '+120 maximum mana.' },
  },

  /**
   * Neutral camps guard mines (and lairs guard treasure). Level sets their
   * strength and what the last guard drops when the camp is wiped out:
   * level 1 a consumable, level 2 a tier-1 item, level 3 a tier-2 item.
   * Mirrored camps drop the same item.
   */
  /** Guards by camp level. Maps decide where camps of each level stand. */
  campLevels: {
    1: ['brigand', 'wolf'],
    2: ['chief', 'brigand', 'poacher'],
    3: ['brute', 'chief', 'poacher'],
  },
  /** Treasure lairs (camps with no mine) drop one tier better than their level. */
  lairGuards: {
    2: ['chief', 'wolf', 'wolf', 'poacher'],
    3: ['brute', 'brute', 'poacher'],
  },
  campDrops: {
    1: ['draught', 'tonic', 'salve', 'scroll'],
    2: ['blade', 'mail', 'charm'],
    3: ['boots', 'gauntlets', 'circlet'],
  },

  /** Neutral Trading Posts: a hero within `range` can buy their stock. */
  shop: {
    range: 4,
    stock: ['blade', 'mail', 'charm', 'draught', 'tonic', 'scroll', 'salve'],
  },

  /**
   * Signal Flare: any finished Keep can light up a spot anywhere on the map
   * for a few seconds. Costs gold; one flare per player per cooldown.
   */
  flare: {
    gold: 25,
    radius: 8,
    seconds: 8,
    cooldown: 40,
  },

  /** Healing Fountains heal every unit near them, any owner. */
  fountain: {
    radius: 5,
    hpPerSecond: 15,
    manaPerSecond: 3,
  },

  /** Per hero type: growth per level and mana. Base stats are in CONFIG.units. */
  heroTypes: {
    hero: { role: 'Frontline: stuns, rallies and heals.', hpPerLevel: 60, damagePerLevel: 3, armorPerLevel: 0.5, mana: 200, manaPerLevel: 30, manaRegen: 0.6 },
    ranger: { role: 'Ranged: area damage, marks targets, scouts the map.', hpPerLevel: 45, damagePerLevel: 3, armorPerLevel: 0.4, mana: 220, manaPerLevel: 35, manaRegen: 0.7 },
    sage: { role: 'Caster: burns groups, slows threats, wards allies.', hpPerLevel: 55, damagePerLevel: 3, armorPerLevel: 0.3, mana: 260, manaPerLevel: 45, manaRegen: 1.3 },
    warden: { role: 'Frontline: roots enemies in place, barks allies, howls.', hpPerLevel: 65, damagePerLevel: 3, armorPerLevel: 0.6, mana: 200, manaPerLevel: 30, manaRegen: 0.6 },
    huntress: { role: 'Ranged: thorn rain, snares, owl scouting.', hpPerLevel: 45, damagePerLevel: 3, armorPerLevel: 0.4, mana: 220, manaPerLevel: 35, manaRegen: 0.7 },
    speaker: { role: 'Caster: swarms groups and buildings, withers threats, regrows allies.', hpPerLevel: 55, damagePerLevel: 3, armorPerLevel: 0.3, mana: 260, manaPerLevel: 45, manaRegen: 1.3 },
    chieftain: { role: 'Frontline: charges in, rallies the clan with a warcry, endures punishment.', hpPerLevel: 70, damagePerLevel: 3, armorPerLevel: 0.6, mana: 200, manaPerLevel: 30, manaRegen: 0.6 },
    huntmaster: { role: 'Ranged hunter: marks prey, javelins through lines, sets snares.', hpPerLevel: 45, damagePerLevel: 3, armorPerLevel: 0.4, mana: 220, manaPerLevel: 35, manaRegen: 0.7 },
    oracle: { role: 'Caster and support: healing mist, bog fields, ancestor spirits.', hpPerLevel: 55, damagePerLevel: 3, armorPerLevel: 0.3, mana: 260, manaPerLevel: 45, manaRegen: 1.3 },
  },

  vision: {
    /** Ticks between visibility updates. 1 keeps save/load exact: a loaded game
     *  rebuilds visibility from the same positions the original used. */
    updateTicks: 1,
    /** Unfinished buildings see only this far. */
    foundationSight: 4,
  },

  /** Myrclan faction mechanics (see sim/myrclan.ts). Provisional until playtested. */
  myr: {
    /** Share of a slain enemy unit's gold cost plundered by a Myrclan killer. */
    plunder: 0.08,
    /** Boar Guard and Tusk Sentinel spears against riders and beasts. */
    spearVsMounted: 1.35,
    /** Minotaur cleave: other enemies struck around the target, and their share of the damage. */
    cleaveCap: 3,
    cleaveShare: 0.5,
    /**
     * Gore (Boar Rider): after a run-up of `runUp` tiles without striking, its next blow
     * lands for `damage` times normal and dazes the target for `stun` seconds (half on
     * heroes). The rider is then winded for `windedSeconds`: slower to move and strike
     * and easier to hurt. Standing still bleeds the run-up away at `decay` tiles a second.
     * A Gore into a raised shield (Shield Stance, a Brace facing it) lands as an ordinary
     * blow and staggers the rider for `blockedStun` seconds instead of its target.
     */
    /** Seconds a Warcry's frenzy leaves its warriors winded once it ends. */
    frenzyWinded: 3,
    gore: { units: ['boarrider'] as string[], runUp: 4, cap: 6, decay: 3, damage: 4, stun: 0.6, windedSeconds: 4.5, windedSpeed: 0.6, windedAttackSlow: 0.6, windedArmor: -2, blockedStun: 1.2 },
  },

  /** Thornwild faction mechanics (see sim/factions.ts). */
  wild: {
    /** Health per second a unit regrows once it has neither been hurt nor fought for regenDelay seconds... */
    unitRegen: 1.0,
    /** ...plus this share of its maximum health per second, rising by unitRegenRamp for every
     *  further second it stays out of the fight, up to unitRegenShareMax: a real break heals,
     *  a step back does not. */
    unitRegenShare: 0.003,
    unitRegenRamp: 0.00015,
    unitRegenShareMax: 0.01,
    /** The same for buildings (also while growing). */
    buildingRegen: 2,
    regenDelay: 8,
    /** Under a Wild Howl, regrowth waits only this long after being hurt or fighting. */
    howlRegenDelay: 2,
    /** Deep Roots research multiplies regrowth by this. */
    deepRootsFactor: 1.5,
    /** Planted buildings take this much longer than their listed build time... */
    growFactor: 1.0,
    /** ...and Swift Growth shortens it by this share. */
    swiftGrowth: 0.35,
  },

  combat: {
    /** Damage multiplier is 1 / (1 + armor * armorFactor). */
    armorFactor: 0.06,
    /** Units that auto-engaged give up past this distance from where they started. */
    leash: 8,
    /** Neutral camp guards return home sooner. */
    campLeash: 6,
    /** Ticks between auto-acquire scans for idle units (staggered by id). */
    scanTicks: 5,
    /** Extra reach allowed when a swing lands, so a step back doesn't whiff. */
    swingSlack: 0.5,
    buildingArmor: 1,
    /**
     * Damage multiplier by attack type (rows) against armor type (columns).
     * The roles it creates: Pierce (Archers) shreds light units but barely
     * scratches buildings; Normal (Guards, Lancers) is best against medium
     * armor (Lancers, siege); Magic (Clerics) burns heavy armor; Siege
     * demolishes buildings and is poor against medium armor.
     */
    typeTable: {
      normal: { light: 1, medium: 1.5, heavy: 1, fortified: 0.8, hero: 1 },
      pierce: { light: 1.5, medium: 0.6, heavy: 1.8, fortified: 0.4, hero: 0.75 },
      siege: { light: 1, medium: 0.5, heavy: 1, fortified: 2, hero: 0.5 },
      magic: { light: 1.25, medium: 0.75, heavy: 1.5, fortified: 0.35, hero: 0.5 },
      hero: { light: 1, medium: 1, heavy: 1, fortified: 0.7, hero: 1 },
      // Musket balls: best against medium and heavy armor, poor against walls.
      shot: { light: 1, medium: 1.25, heavy: 1.5, fortified: 0.5, hero: 0.85 },
    } satisfies Record<AttackType, Record<ArmorType, number>>,
  },

  production: {
    /**
     * Rules, applied identically to every player:
     * - Cost is paid when an item is queued; queuing fails if unaffordable.
     * - Population is reserved when an item starts training (reaches the
     *   front of the queue). If capacity is short, it waits at 0% until
     *   capacity frees up; nothing is lost.
     * - Cancelling any queued or in-progress item refunds cancelRefund.
     * - If a production building is destroyed, its whole queue is refunded
     *   at destroyedRefund.
     * - If capacity drops below usage (a Farm is lost), existing units stay;
     *   new training simply cannot start until usage is under capacity.
     */
    queueSize: 5,
    cancelRefund: 1,
    destroyedRefund: 1,
  },

  buildings: {
    hq: {
      name: 'Keep',
      hp: 1500,
      size: 4,
      sight: 10,
      popProvided: 10,
      accepts: ['gold', 'wood'] as const,
      cost: { gold: 385, wood: 205 },
      buildSeconds: 110,
      hotkey: 'K',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    farm: {
      name: 'Farm',
      hp: 400,
      size: 2,
      sight: 6,
      popProvided: 6,
      accepts: [] as const,
      cost: { gold: 80, wood: 20 },
      buildSeconds: 20,
      hotkey: 'F',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    barracks: {
      name: 'Barracks',
      hp: 1000,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 160, wood: 60 },
      buildSeconds: 45,
      hotkey: 'B',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    lumbermill: {
      name: 'Lumber Mill',
      hp: 600,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: ['wood'] as const,
      cost: { gold: 120, wood: 0 },
      buildSeconds: 30,
      hotkey: 'L',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    tower: {
      name: 'Watch Tower',
      hp: 500,
      size: 2,
      sight: 11,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 110, wood: 80 },
      buildSeconds: 35,
      hotkey: 'T',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: { type: 'pierce' as AttackType, damage: 16, range: 7, cooldown: 1.2, windup: 0, acquire: 7, projectileSpeed: 14 },
    },
    altar: {
      name: 'Hall of Valor',
      hp: 800,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 180, wood: 50 },
      buildSeconds: 40,
      hotkey: 'V',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    smithy: {
      name: 'Blacksmith',
      hp: 700,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 140, wood: 60 },
      buildSeconds: 40,
      hotkey: 'N',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    chapel: {
      name: 'Chapel',
      hp: 700,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 150, wood: 100 },
      buildSeconds: 45,
      hotkey: 'C',
      /** Research needed before it can be built (a tier), or null. */
      requires: 'castle' as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    workshop: {
      name: 'Siege Works',
      hp: 800,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 160, wood: 140 },
      buildSeconds: 50,
      hotkey: 'W',
      /** Research needed before it can be built (a tier), or null. */
      requires: 'castle' as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    // ---- Thornwild: buildings are planted and grow on their own (slower), and regrow damage ----
    heartwood: {
      name: 'Heartwood',
      hp: 1400,
      size: 4,
      sight: 10,
      popProvided: 10,
      accepts: ['gold', 'wood'] as const,
      cost: { gold: 360, wood: 220 },
      buildSeconds: 130,
      hotkey: 'K',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    grove: {
      name: 'Grove',
      hp: 350,
      size: 2,
      sight: 6,
      popProvided: 7,
      accepts: [] as const,
      cost: { gold: 75, wood: 30 },
      buildSeconds: 26,
      hotkey: 'F',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    saplodge: {
      name: 'Sap Lodge',
      hp: 550,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: ['wood'] as const,
      cost: { gold: 100, wood: 20 },
      buildSeconds: 34,
      hotkey: 'L',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    den: {
      name: 'Thicket Den',
      hp: 950,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 150, wood: 70 },
      buildSeconds: 55,
      hotkey: 'B',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    spire: {
      name: 'Thorn Spire',
      hp: 450,
      size: 2,
      sight: 11,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 100, wood: 90 },
      buildSeconds: 40,
      hotkey: 'T',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: { type: 'pierce' as AttackType, damage: 15, range: 7, cooldown: 1.2, windup: 0, acquire: 7, projectileSpeed: 14 },
    },
    circle: {
      name: 'Elder Circle',
      hp: 750,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 170, wood: 60 },
      buildSeconds: 44,
      hotkey: 'V',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    barkweaver: {
      name: 'Barkweaver',
      hp: 650,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 130, wood: 80 },
      buildSeconds: 44,
      hotkey: 'N',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    moonwell: {
      name: 'Moonwell',
      hp: 650,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 140, wood: 100 },
      buildSeconds: 50,
      hotkey: 'C',
      requires: 'deepwood' as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    rootpit: {
      name: 'Root Pit',
      hp: 750,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 150, wood: 140 },
      buildSeconds: 55,
      hotkey: 'W',
      requires: 'deepwood' as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    // Neutral map objectives: placed with the map, owned by the neutral
    // player, cannot be built, attacked or destroyed.
    // ---- Myrclan: mud-and-timber swamp halls on low stilts, reed roofs, hides and bone ----
    // Main hall; raised in place to Warlodge (tier II) and Great Stronghold (tier III).
    clanhall: {
      name: 'Clan Hall',
      hp: 1550,
      size: 4,
      sight: 10,
      popProvided: 10,
      accepts: ['gold', 'wood'] as const,
      cost: { gold: 380, wood: 210 },
      buildSeconds: 115,
      hotkey: 'K',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    burrow: {
      name: 'Burrow Huts',
      hp: 420,
      size: 2,
      sight: 6,
      popProvided: 6,
      accepts: [] as const,
      cost: { gold: 80, wood: 20 },
      buildSeconds: 20,
      hotkey: 'F',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    warcamp: {
      name: 'War Camp',
      hp: 1050,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 160, wood: 60 },
      buildSeconds: 45,
      hotkey: 'B',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    timberyard: {
      name: 'Timber Yard',
      hp: 620,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: ['wood'] as const,
      cost: { gold: 120, wood: 0 },
      buildSeconds: 30,
      hotkey: 'L',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    bonewatch: {
      name: 'Bone Watch',
      hp: 520,
      size: 2,
      sight: 11,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 110, wood: 80 },
      buildSeconds: 35,
      hotkey: 'T',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: { type: 'pierce' as AttackType, damage: 16, range: 7, cooldown: 1.25, windup: 0, acquire: 7, projectileSpeed: 14 },
    },
    shrine: {
      name: 'Ancestor Shrine',
      hp: 800,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 180, wood: 50 },
      buildSeconds: 40,
      hotkey: 'V',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    scrapforge: {
      name: 'Scrap Forge',
      hp: 720,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 140, wood: 60 },
      buildSeconds: 40,
      hotkey: 'N',
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    brewhut: {
      name: 'Brew Hut',
      hp: 700,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 150, wood: 100 },
      buildSeconds: 45,
      hotkey: 'C',
      requires: 'warlodge' as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    ogrepit: {
      name: 'Ogre Pit',
      hp: 820,
      size: 3,
      sight: 7,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 160, wood: 140 },
      buildSeconds: 50,
      hotkey: 'W',
      requires: 'warlodge' as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: true,
      attack: null,
    },
    shop: {
      name: 'Trading Post',
      hp: 1000,
      size: 3,
      sight: 6,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 0, wood: 0 },
      buildSeconds: 0,
      hotkey: '',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: false,
      attack: null,
    },
    fountain: {
      name: 'Healing Fountain',
      hp: 1000,
      size: 2,
      sight: 6,
      popProvided: 0,
      accepts: [] as const,
      cost: { gold: 0, wood: 0 },
      buildSeconds: 0,
      hotkey: '',
      /** Research needed before it can be built (a tier), or null. */
      requires: null as string | null,
      armorType: 'fortified' as ArmorType,
      buildable: false,
      attack: null,
    },
  },

  /**
   * Research: queued at a building like a unit (same payment, cancel and
   * refund rules), completes once per player and lasts the whole match even
   * if the building is later lost. `requires` lists research that must be done.
   */
  research: {
    // ---- Myrclan research ----
    scrap1: {
      name: 'Honed Scrap',
      at: 'scrapforge',
      cost: { gold: 100, wood: 50 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'Q',
      desc: "+2 attack damage for Myrclan soldiers and heroes.",
    },
    scrap2: {
      name: 'Barbed Scrap',
      at: 'scrapforge',
      cost: { gold: 175, wood: 100 },
      seconds: 55,
      requires: ['scrap1', 'warlodge'] as string[],
      hotkey: 'Q',
      desc: "Another +2 attack damage for Myrclan soldiers and heroes.",
    },
    scrap3: {
      name: 'Ogre-forged Scrap',
      at: 'scrapforge',
      cost: { gold: 250, wood: 150 },
      seconds: 70,
      requires: ['scrap2', 'stronghold'] as string[],
      hotkey: 'Q',
      desc: "A third +2 attack damage for Myrclan soldiers and heroes.",
    },
    hide1: {
      name: 'Thick Hides',
      at: 'scrapforge',
      cost: { gold: 100, wood: 50 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'W',
      desc: "+2 armor for Myrclan soldiers and heroes.",
    },
    hide2: {
      name: 'Bone Plates',
      at: 'scrapforge',
      cost: { gold: 175, wood: 100 },
      seconds: 55,
      requires: ['hide1', 'warlodge'] as string[],
      hotkey: 'W',
      desc: "Another +2 armor for Myrclan soldiers and heroes.",
    },
    hide3: {
      name: 'Riveted Scrap',
      at: 'scrapforge',
      cost: { gold: 250, wood: 150 },
      seconds: 70,
      requires: ['hide2', 'stronghold'] as string[],
      hotkey: 'W',
      desc: "A third +2 armor for Myrclan soldiers and heroes.",
    },
    baskets: {
      name: 'Big Baskets',
      at: 'timberyard',
      cost: { gold: 75, wood: 50 },
      seconds: 30,
      requires: [] as string[],
      hotkey: 'Q',
      desc: "Scrap Scavengers carry 15 wood instead of 10.",
    },
    javelins: {
      name: 'Barbed Javelins',
      at: 'timberyard',
      cost: { gold: 125, wood: 100 },
      seconds: 45,
      requires: ['warlodge'] as string[],
      hotkey: 'W',
      desc: "Gnoll Hunters throw 1.5 tiles further.",
    },
    sleds: {
      name: 'Scrap Sleds',
      at: 'clanhall',
      cost: { gold: 100, wood: 100 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'E',
      desc: "Scrap Scavengers carry 2 more gold per trip.",
    },
    warlodge: {
      name: 'Raise the Warlodge',
      at: 'clanhall',
      cost: { gold: 300, wood: 200 },
      seconds: 60,
      requires: [] as string[],
      hotkey: 'W',
      desc: "This Clan Hall gains 500 health. Unlocks tier II: Boar Riders, Minotaurs, Armored Lizards, the Brew Hut, the Ogre Pit and tier II research.",
    },
    stronghold: {
      name: 'Raise the Great Stronghold',
      at: 'clanhall',
      cost: { gold: 400, wood: 300 },
      seconds: 80,
      requires: ['warlodge'] as string[],
      hotkey: 'W',
      desc: "This hall gains another 500 health. Unlocks tier III research.",
    },
    strongbrew: {
      name: 'Strong Brew',
      at: 'brewhut',
      cost: { gold: 150, wood: 125 },
      seconds: 45,
      requires: ['stronghold'] as string[],
      hotkey: 'W',
      desc: "Toad Shamans' brews restore more health.",
    },
    // ---- Thornwild research ----
    thorns1: {
      name: 'Sharpened Thorns',
      at: 'barkweaver',
      cost: { gold: 100, wood: 50 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'Q',
      desc: '+2 attack damage for Thornwild soldiers and heroes.',
    },
    thorns2: {
      name: 'Barbed Thorns',
      at: 'barkweaver',
      cost: { gold: 175, wood: 100 },
      seconds: 55,
      requires: ['thorns1', 'deepwood'] as string[],
      hotkey: 'Q',
      desc: 'Another +2 attack damage for Thornwild soldiers and heroes.',
    },
    thorns3: {
      name: 'Ironwood Thorns',
      at: 'barkweaver',
      cost: { gold: 250, wood: 150 },
      seconds: 70,
      requires: ['thorns2', 'ancient'] as string[],
      hotkey: 'Q',
      desc: 'A third +2 attack damage for Thornwild soldiers and heroes.',
    },
    bark1: {
      name: 'Thick Bark',
      at: 'barkweaver',
      cost: { gold: 100, wood: 50 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'W',
      desc: '+2 armor for Thornwild soldiers, Menders and heroes.',
    },
    bark2: {
      name: 'Oak Bark',
      at: 'barkweaver',
      cost: { gold: 175, wood: 100 },
      seconds: 55,
      requires: ['bark1', 'deepwood'] as string[],
      hotkey: 'W',
      desc: 'Another +2 armor for Thornwild soldiers, Menders and heroes.',
    },
    bark3: {
      name: 'Ironbark',
      at: 'barkweaver',
      cost: { gold: 250, wood: 150 },
      seconds: 70,
      requires: ['bark2', 'ancient'] as string[],
      hotkey: 'W',
      desc: 'A third +2 armor for Thornwild soldiers, Menders and heroes.',
    },
    deeproots: {
      name: 'Deep Roots',
      at: 'barkweaver',
      cost: { gold: 120, wood: 120 },
      seconds: 45,
      requires: ['deepwood'] as string[],
      hotkey: 'E',
      desc: 'Thornwild units and buildings regrow twice as fast.',
    },
    sapflow: {
      name: 'Sap Flow',
      at: 'saplodge',
      cost: { gold: 75, wood: 50 },
      seconds: 30,
      requires: [] as string[],
      hotkey: 'Q',
      desc: 'Tenders carry 15 wood instead of 10.',
    },
    longthorn: {
      name: 'Long Thorns',
      at: 'saplodge',
      cost: { gold: 125, wood: 100 },
      seconds: 45,
      requires: ['deepwood'] as string[],
      hotkey: 'W',
      desc: 'Briar Slingers reach 1.5 tiles further.',
    },
    swiftgrowth: {
      name: 'Swift Growth',
      at: 'heartwood',
      cost: { gold: 100, wood: 100 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'E',
      desc: 'Planted buildings grow 35% faster.',
    },
    deepwood: {
      name: 'Grow to Deepwood',
      at: 'heartwood',
      cost: { gold: 300, wood: 200 },
      seconds: 60,
      requires: [] as string[],
      hotkey: 'W',
      desc: 'This Heartwood gains 500 health. Unlocks tier II: Stag Riders, the Moonwell, the Root Pit and tier II research.',
    },
    ancient: {
      name: 'Grow to Ancient',
      at: 'heartwood',
      cost: { gold: 400, wood: 300 },
      seconds: 80,
      requires: ['deepwood'] as string[],
      hotkey: 'W',
      desc: 'This Heartwood gains another 500 health. Unlocks tier III research.',
    },
    bloom: {
      name: 'Full Bloom',
      at: 'moonwell',
      cost: { gold: 150, wood: 125 },
      seconds: 45,
      requires: ['ancient'] as string[],
      hotkey: 'W',
      desc: "Menders' healing restores more health.",
    },
    weapons1: {
      name: 'Forged Blades',
      at: 'smithy',
      cost: { gold: 100, wood: 50 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'Q',
      desc: '+2 attack damage for Guards, Archers, Lancers and your hero.',
    },
    weapons2: {
      name: 'Tempered Blades',
      at: 'smithy',
      cost: { gold: 175, wood: 100 },
      seconds: 55,
      requires: ['weapons1', 'castle'] as string[],
      hotkey: 'Q',
      desc: 'Another +2 attack damage for Guards, Archers, Lancers and your hero.',
    },
    armor1: {
      name: 'Studded Armor',
      at: 'smithy',
      cost: { gold: 100, wood: 50 },
      seconds: 40,
      requires: [] as string[],
      hotkey: 'W',
      desc: '+2 armor for Guards, Archers, Lancers, Clerics and your hero.',
    },
    armor2: {
      name: 'Plate Armor',
      at: 'smithy',
      cost: { gold: 175, wood: 100 },
      seconds: 55,
      requires: ['armor1', 'castle'] as string[],
      hotkey: 'W',
      desc: 'Another +2 armor for Guards, Archers, Lancers, Clerics and your hero.',
    },
    saws: {
      name: 'Bow Saws',
      at: 'lumbermill',
      cost: { gold: 75, wood: 50 },
      seconds: 30,
      requires: [] as string[],
      hotkey: 'Q',
      desc: 'Laborers carry 15 wood instead of 10.',
    },
    castle: {
      name: 'Fortify to Castle',
      at: 'hq',
      cost: { gold: 300, wood: 200 },
      seconds: 60,
      requires: [] as string[],
      hotkey: 'W',
      desc: 'This Keep gains 500 health. Unlocks tier II: Lancers, the Chapel, the Siege Works and tier II research.',
    },
    citadel: {
      name: 'Fortify to Citadel',
      at: 'hq',
      cost: { gold: 400, wood: 300 },
      seconds: 80,
      requires: ['castle'] as string[],
      hotkey: 'W',
      desc: 'This Castle gains another 500 health. Unlocks tier III research.',
    },
    weapons3: {
      name: 'Masterwork Blades',
      at: 'smithy',
      cost: { gold: 250, wood: 150 },
      seconds: 70,
      requires: ['weapons2', 'citadel'] as string[],
      hotkey: 'Q',
      desc: 'A third +2 attack damage for Guards, Archers, Lancers and your hero.',
    },
    armor3: {
      name: 'Gothic Plate',
      at: 'smithy',
      cost: { gold: 250, wood: 150 },
      seconds: 70,
      requires: ['armor2', 'citadel'] as string[],
      hotkey: 'W',
      desc: 'A third +2 armor for Guards, Archers, Lancers, Clerics and your hero.',
    },
    carts: {
      name: 'Mule Carts',
      at: 'hq',
      cost: { gold: 150, wood: 100 },
      seconds: 45,
      requires: [] as string[],
      hotkey: 'E',
      desc: 'Laborers carry 12 gold per trip instead of 10: a mine yields 20% more.',
    },
    longbows: {
      name: 'Longbows',
      at: 'lumbermill',
      cost: { gold: 125, wood: 100 },
      seconds: 45,
      requires: ['castle'] as string[],
      hotkey: 'W',
      desc: 'Archers shoot 1.5 tiles further.',
    },
    healing2: {
      name: 'Greater Healing',
      at: 'chapel',
      cost: { gold: 150, wood: 150 },
      seconds: 50,
      requires: ['citadel'] as string[],
      hotkey: 'W',
      desc: 'Clerics heal 50% more per prayer.',
    },
  },

  tech: {
    weaponBonus: 2,
    armorBonus: 2,
    sawsCarry: 5,
    /** Health added to a Keep by each fortification (Castle, Citadel). */
    castleHp: 500,
    cartsCarry: 2,
    longbowRange: 1.5,
  },

  /**
   * Clerics heal on their own: whenever a prayer is ready and they have the
   * mana, they heal the most wounded friendly unit in range (not buildings).
   * Same rule for every player; nothing to micro-manage.
   */
  cleric: {
    mana: 180,
    manaRegen: 0.9, // per second
    healRange: 5,
    healMana: 15,
    healCooldown: 2,
    /** Health restored per prayer, before and after Greater Healing. */
    heal: [35, 50],
    /** Only units missing at least this much health are worth a prayer. */
    minMissing: 15,
  },

  /**
   * Computer opponent profiles. Difficulty changes decision quality, timing
   * and aggression only: every profile pays the same costs, obeys the same
   * rules and receives no extra resources or information.
   */
  ai: {
    profiles: {
      easy: {
        thinkSeconds: 2.0,
        workerTarget: 11,
        barracksAtWorkers: 9,
        /** Workers before it adds Barracks beyond the first (up to maxBarracks). */
        extraBarracksAtWorkers: 11,
        maxBarracks: 1,
        towers: 0,
        /** Army composition it aims for (relative weights, among units it can train). */
        mix: { guard: 3, archer: 1, lancer: 0, cleric: 0, mangonel: 0 } as ArmyMix,
        /** Shifts that mix to counter the enemy units it has seen. */
        adapt: false,
        /** Heroes it raises, in order (the second once fortified). */
        heroes: ['hero'] as Array<'hero' | 'ranger' | 'sage'>,
        /** Sends a hero to buy items at Trading Posts. */
        shops: false,
        /** Outriders it keeps scouting (0 = none). */
        scouts: 0,
        /** Fires Signal Flares to find the enemy. */
        flares: false,
        firstAttackSeconds: 540,
        waveSize: 4,
        waveGrowth: 2,
        expandSeconds: 900,
        /** Compare its army with the enemy's before launching a wave. */
        assessStrength: false,
        /** Builds a Blacksmith and researches upgrades. */
        upgrades: false,
        /** When (seconds) it fortifies to a Castle; null = never. */
        castleSeconds: null as number | null,
        /** When (seconds) it fortifies further to a Citadel; null = never. */
        citadelSeconds: null as number | null,
        /** Takes its army and hero to clear neutral camps for experience. */
        creeps: false,
        /** Simultaneous constructions it will manage. */
        builders: 1,
        /** Most Keeps it will run at once. */
        maxKeeps: 2,
        // ---- decision quality (what difficulty is mostly about) ----
        /** Seconds before it reacts to enemies at its base. */
        reactSeconds: 6,
        /** Seconds between checks for idle Laborers. */
        idleCheckSeconds: 10,
        /** A wave falls back when reduced to this share of its launch size. */
        retreatShare: 0.25,
        /** Judges each fight: falls back from a stronger force, recalls a wave to defend. */
        judgeFights: false,
        /** Gathers a wave before it marches, so it arrives together. */
        regroup: false,
        /** Sends new soldiers after a wave that is already out. */
        reinforce: false,
        /** Soldiers switch to wounded enemies and heroes in their reach. */
        focusFire: false,
        /** Laborers run from an army they cannot fight, and come back after. */
        pullWorkers: false,
        /** A badly hurt hero leaves the fight to heal. */
        heroRetreat: false,
        /** Sends a worker to repair damaged buildings once no enemy is near. */
        repairs: false,
        /** Saves gold to rebuild when its last Keep is going down. */
        saveForKeep: false,
        /** When (seconds) a Laborer walks over to look at the enemy base; null = never. */
        scoutWorkerSeconds: null as number | null,
        /** Changes plan on what it has scouted (early pressure, towers, expansions). */
        readsIntel: false,
        /** Counts the towers it has seen, and the defender's edge, before attacking. */
        countsDefences: false,
        /** Puts banked wood to use: more units that cost wood, an earlier Castle. */
        usesSurplus: false,
        /** Expands as soon as it is safe (no threat known, an army at home), not on a timer. */
        expandWhenSafe: false,
        /** Holds its Blacksmith until its second Keep is started: the wood goes to the Keep. */
        smithyAfterKeep: false,
      },
      normal: {
        thinkSeconds: 1.0,
        workerTarget: 12,
        barracksAtWorkers: 8,
        extraBarracksAtWorkers: 11,
        maxBarracks: 2,
        towers: 1,
        mix: { guard: 3, archer: 2, lancer: 1.5, cleric: 1, mangonel: 0.6 } as ArmyMix,
        adapt: true,
        heroes: ['hero', 'sage'] as Array<'hero' | 'ranger' | 'sage'>,
        shops: true,
        scouts: 1,
        flares: true,
        firstAttackSeconds: 400,
        waveSize: 6,
        waveGrowth: 3,
        expandSeconds: 600,
        assessStrength: true,
        upgrades: true,
        castleSeconds: 720 as number | null,
        citadelSeconds: null as number | null,
        creeps: true,
        builders: 1,
        maxKeeps: 2,
        reactSeconds: 2.5,
        idleCheckSeconds: 3,
        retreatShare: 0.35,
        judgeFights: true,
        regroup: true,
        reinforce: false,
        focusFire: false,
        pullWorkers: true,
        heroRetreat: true,
        repairs: true,
        saveForKeep: true,
        scoutWorkerSeconds: 120 as number | null,
        readsIntel: true,
        countsDefences: false,
        usesSurplus: true,
        expandWhenSafe: false,
        smithyAfterKeep: false,
      },
      hard: {
        thinkSeconds: 0.5,
        workerTarget: 13,
        barracksAtWorkers: 7,
        extraBarracksAtWorkers: 11,
        maxBarracks: 2,
        towers: 1,
        mix: { guard: 3, archer: 2, lancer: 2, cleric: 1, mangonel: 0.8 } as ArmyMix,
        adapt: true,
        heroes: ['hero', 'ranger'] as Array<'hero' | 'ranger' | 'sage'>,
        shops: true,
        scouts: 1,
        flares: true,
        firstAttackSeconds: 400,
        waveSize: 6,
        waveGrowth: 3,
        expandSeconds: 420,
        assessStrength: true,
        upgrades: true,
        castleSeconds: 540 as number | null,
        citadelSeconds: 960 as number | null,
        creeps: true,
        builders: 2,
        maxKeeps: 3,
        reactSeconds: 1,
        idleCheckSeconds: 0.5,
        retreatShare: 0.35,
        judgeFights: true,
        regroup: true,
        reinforce: true,
        focusFire: true,
        pullWorkers: true,
        heroRetreat: true,
        repairs: true,
        saveForKeep: true,
        scoutWorkerSeconds: 75 as number | null,
        readsIntel: true,
        countsDefences: true,
        usesSurplus: true,
        expandWhenSafe: true,
        smithyAfterKeep: true,
      },
    },
    /**
     * Strategic styles, layered on a difficulty: what it plans, not how well
     * it plays. Timings multiply the difficulty's, counts add to them.
     */
    styles: {
      balanced: {
        name: 'Balanced',
        blurb: 'Expands on schedule and attacks when it judges itself stronger.',
        adjust: {} as StyleAdjust,
      },
      raider: {
        name: 'Raider',
        blurb: 'Strikes early and often with small, fast groups aimed at your Laborers. Expands late.',
        adjust: {
          attackTiming: 0.65,
          expandTiming: 1.6,
          castleTiming: 1.25,
          waveSize: -2,
          waveGrowth: -1,
          towers: -1,
          raids: true,
          mix: { guard: 3, archer: 1, lancer: 3, cleric: 0, mangonel: 0 },
        } as StyleAdjust,
      },
      expander: {
        name: 'Expander',
        blurb: 'Takes mines early, up to three Keeps, and attacks with larger waves.',
        // It used to attack at 1.5x and skip a tower; waiting that long only let
        // opponents break their waves on its base (68-27 in the Phase I round robin).
        // Holding its tower for the second Keep instead still won 99-44 on Hard.
        adjust: { expandTiming: 0.4, waveSize: 2, workerTarget: 2, maxKeeps: 1 } as StyleAdjust,
      },
      warden: {
        name: 'Warden',
        blurb: 'Guards its approach and its mines with towers, fortifies early and pushes late with siege.',
        adjust: {
          attackTiming: 1.3,
          castleTiming: 0.7,
          waveSize: 3,
          // Two towers on Hard, not three: the third cost more than it held (51-91).
          towers: 1,
          mix: { guard: 3, archer: 2, lancer: 1, cleric: 1, mangonel: 1 },
        } as StyleAdjust,
      },
      warlord: {
        name: 'Warlord',
        blurb: 'Raises heroes first and hunts camps for items and levels, then hits with its heroes leading.',
        adjust: { attackTiming: 1.1, creepParty: -2, heroesEarly: true, castleTiming: 0.85 } as StyleAdjust,
      },
    },
    /**
     * Optional computer advantages, chosen before a match and always shown
     * as such. Without one, the computer plays by exactly your rules.
     */
    advantages: {
      none: { name: 'None', income: 0 },
      income25: { name: '+25% income (cheat)', income: 0.25 },
      income50: { name: '+50% income (cheat)', income: 0.5 },
    },
    /** Enemies this close to any of its buildings trigger defence. */
    defendRadius: 14,
    /** Laborers it puts on a mine that holds two miners at once (two more per extra miner). */
    goldWorkersPerMine: 5,
    /** Judging a fight: falls back when the enemy near its wave is this much stronger. */
    retreatOdds: 1.4,
    /** Once in a fight (an enemy within engagedRange tiles), it pulls out only at these odds. */
    hopelessOdds: 2.2,
    /** Thornwild: troops below this share of health slip out of a fight to regrow... */
    regrowPullback: 0.25,
    /** ...and it holds its next attack (up to regrowWait seconds after the last wave came home)
     *  until the army at home is back above regrowHold of its health. */
    regrowHold: 0.8,
    regrowWait: 45,
    /** Myrclan: Boar Riders dive at archers, casters and healers this close. */
    diveRange: 9,
    /** Myrclan: Warcry once this many soldiers are within frenzyContact tiles of an enemy. */
    frenzyEngaged: 3,
    frenzyContact: 2,
    /** Thornwild: Slingers seed a Briar Patch on two or more melee enemies this close. */
    /** Thornwild: Wild Howl when the army is called home, or this many nearby allies are below howlHurt health. */
    howlHurt: 0.5,
    howlHurtCount: 3,
    /** Any faction: cavalry runs down fleeing enemies below this share of health, this close. */
    pursueShare: 0.35,
    pursueRange: 7,
    engagedRange: 5,
    /** A regrouping wave marches once this share of it has gathered (or after regroupSeconds). */
    regroupShare: 0.8,
    regroupSeconds: 20,
    /** Smallest group it sends to join a wave already out. */
    reinforceGroup: 3,
    /** A hero leaves a fight below this share of health, and returns above backShare. */
    heroRetreatShare: 0.3,
    /** Repair a building below this share of its health, with this much gold spare. */
    repairBelow: 0.75,
    /** While a Keep needs repair, army training leaves this much for it. */
    repairKeepGold: 100,
    repairKeepWood: 60,
    repairGold: 60,
    heroBackShare: 0.75,
    /** A raid lasts at most this long (seconds), with this many soldiers. */
    raidSeconds: 45,
    raidSize: 4,
    /** Intel: enemy soldiers seen on its half before this time (seconds) count as early pressure... */
    earlyPressureSeconds: 300,
    /** ...when there are at least this many. */
    earlyPressureSoldiers: 3,
    /** Known enemy towers that read as a defensive player (it expands and techs instead). */
    turtleTowers: 3,
    /** Scouts it will train in a whole match (replacing ones that die). */
    maxScouts: 3,
    /** Tiles of extra walk a rich mine (per extra miner) and a full-size mine are worth. */
    richMineBonus: 12,
    fullMineBonus: 5,
    /** Gold on hand before it sends a hero shopping. */
    shopGold: 350,
    /** Earliest time (seconds) it researches Mule Carts. */
    cartsSeconds: 300,
    /** Enemy soldiers it must have seen before it adapts its army mix. */
    adaptAfterSeen: 4,
    /** How strongly observed enemy units shift its mix toward counters. */
    adaptStrength: 4,
    /** How long (seconds) it remembers enemy soldiers it saw. */
    armyMemorySeconds: 120,
    /** Waves route this far (tiles) around neutral camps they know of. */
    campClearance: 9,
    /** Spare population it keeps ahead of demand before adding a Farm. */
    popBuffer: 4,
    /** Wood banked beyond this while gold-starved means: expand now. */
    woodSurplus: 600,
    /** With at least this much wood in hand, woodcutters move to open places at home mines. */
    woodKeptForGold: 150,
    /** Gold banked beyond this with every Barracks busy: build one more (up to maxBarracks + floatExtraBarracks). */
    floatGold: 500,
    floatExtraBarracks: 1,
    /** From this many seconds, a computer whose home mines are all fully worked expands. */
    cappedExpandSeconds: 240,
    /** Expecting an early attack, it holds back expansions at least this long. */
    threatHoldSeconds: 90,
    /** Gold left in all home mines below this: expand now, whatever the timing plan says. */
    lowGoldReserve: 3000,
    /** Assessing players attack only with this strength advantage... */
    attackAdvantage: 1.15,
    /** Choosing a target: an outlying base counts as this many tiles nearer (it is defended less). */
    outlyingBonus: 10,
    /** Focus fire: leaves a soldier's swing alone (1) or retargets mid-swing (0). */
    focusKeepSwing: 0,
    /** Focus fire: how far past its range a soldier looks for a target, in tiles. */
    focusSlack: 0.8,
    /**
     * Focus fire: switches to an enemy hero below this share of its health
     * (1 = any hero). Chasing healthy heroes, which back off to heal, cost
     * Hard more than focus fire gained (172-120 against Normal; 181-111 at 0.5).
     */
    focusHeroShare: 0.5,
    /** Against an enemy known to have more bases, the first attack comes at this share of the usual time. */
    greedAttackTiming: 1,
    /** Expanding when safe: not before this time (seconds), and with this many soldiers home. */
    safeExpandSeconds: 180,
    safeExpandArmy: 3,
    /** Counting defences: a defender fights at home with this edge... */
    defenderEdge: 1.25,
    /** ...and each tower it has seen counts for this many Guards. */
    towerAsGuards: 2.5,
    /** ...unless the army is already this large (prevents endless turtling). */
    attackAnyway: 24,
    /** Smallest army (hero included) it takes camp-clearing. */
    creepParty: 6,
    /** Gold it keeps for the army before spending on research. */
    researchBuffer: 150,
  },

  construction: {
    /**
     * One construction model: a worker walks to the site; on arrival the cost
     * is paid and the foundation placed. A single active builder raises it;
     * if the builder leaves, construction pauses until a worker resumes it.
     */
    startHpFraction: 0.1,
    /** Share of the cost returned when an unfinished building is cancelled. */
    cancelRefund: 0.75,
    /**
     * Repair: a worker restores a damaged, finished building of its own
     * side. One worker restores the whole of a building's health in
     * repairTime x its build time; more workers repair faster, each at that
     * rate. The full repair costs repairCost x the building's price, paid
     * bit by bit as health comes back; with nothing left to pay, repair stops.
     */
    repairTime: 1.0,
    repairCost: 0.35,
  },

  resources: {
    goldmine: {
      name: 'Gold Mine',
      size: 3,
      /**
       * At most this many workers can be inside a mine at once. Extra workers
       * wait outside, so income from one mine saturates (diminishing returns).
       */
      maxMiners: 2,
    },
    tree: {
      name: 'Tree',
      wood: 50,
      /** At most this many workers chop the same tree simultaneously. */
      maxChoppers: 2,
    },
    /** Radius (tiles) a woodcutter searches for a replacement tree. */
    treeSearchRadius: 12,
  },

  /**
   * Mine kinds: the reward side of an expansion. A rich mine holds three
   * miners at once instead of two (half again the income) and lasts longer;
   * maps put them behind the toughest camps and furthest from home.
   */
  mineKinds: {
    start: { name: 'Gold Mine', gold: 7000, miners: 2 },
    tiny: { name: 'Small Gold Mine', gold: 800, miners: 2 },
    small: { name: 'Small Gold Mine', gold: 3000, miners: 2 },
    standard: { name: 'Gold Mine', gold: 9000, miners: 2 },
    rich: { name: 'Rich Gold Mine', gold: 14000, miners: 3 },
  },

  movement: {
    /** Distance (tiles) from a footprint at which a unit counts as adjacent. */
    reach: 0.85,
    /** Ticks without progress before a moving unit re-plans its path. */
    stuckTicks: 12,
    maxRepaths: 4,
    /** Units within this distance (tiles) of their group's centre march together at the slowest one's pace. */
    groupRadius: 5,
    /**
     * Path-search work (tiles expanded) each player may spend per tick. A
     * huge group order spreads over a few ticks instead of freezing one: a
     * unit still waiting simply starts a tick later. Per player, so no seat
     * plans first.
     */
    pathBudget: 12000,
  },
} as const;

export type UnitType = keyof typeof CONFIG.units;
export type BuildingType = keyof typeof CONFIG.buildings;
export type ResearchId = keyof typeof CONFIG.research;
export type AbilityId = keyof typeof CONFIG.hero.abilities;
export type ItemId = keyof typeof CONFIG.items;
export type HeroType = keyof typeof CONFIG.heroTypes;
export type SkillId = keyof typeof CONFIG.skills;
export type SpecId = keyof typeof CONFIG.specialize;
export type MountedType = keyof typeof CONFIG.mounts;
export type MineKind = keyof typeof CONFIG.mineKinds;

export const HERO_TYPES = Object.keys(CONFIG.heroTypes) as HeroType[];
export function isHeroType(t: string): t is HeroType {
  return t in CONFIG.heroTypes;
}

/** Buildings a Laborer can construct (not the neutral map objectives). */
export const BUILDABLE = (Object.keys(CONFIG.buildings) as BuildingType[]).filter((t) => CONFIG.buildings[t].buildable);
