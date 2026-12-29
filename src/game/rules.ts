import type {
  EnemyKind,
  EquipmentState,
  PlayerStats,
  SaveData,
  StoryArc,
  TileType,
} from './types';

import { sanitizeSpawnRegistry } from './spawns';

export const TILE_SIZE = 32;
export const SAVE_VERSION = 2;
export const LEGACY_SAVE_VERSION = 1;

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function isSolidTile(tile: TileType): boolean {
  return (
    tile === 'water' ||
    tile === 'deep_water' ||
    tile === 'cliff' ||
    tile === 'wall_wood' ||
    tile === 'wall_stone' ||
    tile === 'roof_red' ||
    tile === 'roof_blue' ||
    tile === 'tree' ||
    tile === 'bamboo' ||
    tile === 'rock' ||
    tile === 'arena_crowd' ||
    tile === 'canyon_wall' ||
    tile === 'fence' ||
    tile === 'lamp' ||
    tile === 'lab_wall' ||
    tile === 'namek_water' ||
    tile === 'namek_tree' ||
    tile === 'namek_rock' ||
    tile === 'namek_house' ||
    tile === 'frieza_wall' ||
    tile === 'space_wall'
  );
}

export function xpForLevel(level: number): number {
  const lv = Math.max(1, Math.floor(level));
  return Math.round(65 * lv + 18 * lv * lv);
}

export function computeEffectiveStats(
  base: PlayerStats,
  equipment: EquipmentState,
  itemBonuses: (itemId: string) => { str: number; def: number; ki: number; spd: number; hp: number },
  isIkari: boolean
): {
  maxHp: number;
  maxKi: number;
  str: number;
  def: number;
  kiPow: number;
  spd: number;
} {
  let str = base.str;
  let def = base.def;
  let kiPow = base.kiPow;
  let spd = base.spd;
  let maxHp = base.maxHp;
  const maxKi = base.maxKi;

  for (const id of [equipment.uniform, equipment.wrist, equipment.charm]) {
    if (!id) continue;
    const b = itemBonuses(id);
    str += b.str;
    def += b.def;
    kiPow += b.ki;
    spd += b.spd;
    maxHp += b.hp;
  }

  if (isIkari) {
    str = Math.round(str * 2.15);
    kiPow = Math.round(kiPow * 2.05);
    def = Math.round(def * 1.45);
    spd = Math.round(spd * 1.28);
  }

  return { maxHp, maxKi, str, def, kiPow, spd };
}

export type KaiokenTier = 0 | 2 | 3 | 5 | 10 | 20 | 25;

export const KAIOKEN_TIERS: readonly KaiokenTier[] = [0, 2, 3, 5, 10, 20, 25];

export interface KaiokenProfile {
  level: KaiokenTier;
  damageMult: number;
  speedMult: number;
  kiDrainPerSec: number;
  hpRecoilPerSec: number; // fraction of maxHp per second (0 for safe tiers)
  auraColor: string;
  label: string;
}

export function getKaiokenProfile(level: KaiokenTier): KaiokenProfile {
  switch (level) {
    case 2:
      return { level: 2, damageMult: 1.42, speedMult: 1.15, kiDrainPerSec: 3.5, hpRecoilPerSec: 0, auraColor: '#f87171', label: 'Kaioken x2' };
    case 3:
      return { level: 3, damageMult: 1.68, speedMult: 1.22, kiDrainPerSec: 5.5, hpRecoilPerSec: 0.008, auraColor: '#ef4444', label: 'Kaioken x3' };
    case 5:
      return { level: 5, damageMult: 2.0, speedMult: 1.3, kiDrainPerSec: 8.0, hpRecoilPerSec: 0.015, auraColor: '#dc2626', label: 'Kaioken x5' };
    case 10:
      return { level: 10, damageMult: 2.55, speedMult: 1.38, kiDrainPerSec: 12.0, hpRecoilPerSec: 0.028, auraColor: '#b91c1c', label: 'Kaioken x10' };
    case 20:
      return { level: 20, damageMult: 3.15, speedMult: 1.46, kiDrainPerSec: 17.0, hpRecoilPerSec: 0.044, auraColor: '#ff2a55', label: 'Kaioken x20' };
    case 25:
      return { level: 25, damageMult: 3.65, speedMult: 1.54, kiDrainPerSec: 22.0, hpRecoilPerSec: 0.062, auraColor: '#ff0040', label: 'Kaioken x25' };
    default:
      return { level: 0, damageMult: 1.0, speedMult: 1.0, kiDrainPerSec: 0, hpRecoilPerSec: 0, auraColor: '#38bdf8', label: '' };
  }
}

export function getNextKaiokenTier(current: KaiokenTier, maxUnlocked: number): KaiokenTier {
  const allowed = KAIOKEN_TIERS.filter((t) => t <= Math.max(0, maxUnlocked));
  const idx = allowed.indexOf(current);
  if (idx < 0 || idx >= allowed.length - 1) return 0;
  return allowed[idx + 1];
}

export function getAbelZenkaiStats(stage: number): {
  stage: number;
  label: string;
  powerLevel: number;
  statMult: number;
} {
  const clamped = Math.max(0, Math.min(4, Math.floor(stage)));
  switch (clamped) {
    case 1:
      return { stage: 1, label: 'Zenkai I · Sobrevivente de Namek', powerLevel: 95000, statMult: 1.18 };
    case 2:
      return { stage: 2, label: 'Zenkai II · Fúria Contra Ginyu', powerLevel: 210000, statMult: 1.38 };
    case 3:
      return { stage: 3, label: 'Zenkai III · Despertar Diante de Freeza', powerLevel: 580000, statMult: 1.65 };
    case 4:
      return { stage: 4, label: 'Zenkai IV · Orgulho de Irmão', powerLevel: 1450000, statMult: 1.95 };
    default:
      return { stage: 0, label: 'Base', powerLevel: 41000, statMult: 1.0 };
  }
}

export const LSSJ_MULTIPLIERS = {
  str: 3.1,
  kiPow: 3.0,
  def: 2.0,
  spd: 1.52,
} as const;

export interface DamageInput {
  attackerPower: number;
  defenderDefense: number;
  multiplier: number;
  comboStep?: number; // 1, 2, 3
  isCrit?: boolean;
  isBlocking?: boolean;
  isCounter?: boolean;
  difficultyScale?: number;
  variance?: number; // 0.9 - 1.1 deterministic for tests
}

export function calculateDamage(input: DamageInput): number {
  const {
    attackerPower,
    defenderDefense,
    multiplier,
    comboStep = 1,
    isCrit = false,
    isBlocking = false,
    isCounter = false,
    difficultyScale = 1,
    variance = 1,
  } = input;

  const comboBonus = comboStep === 3 ? 1.4 : comboStep === 2 ? 1.14 : 1.0;
  const raw = Math.max(5, attackerPower * multiplier * comboBonus - defenderDefense * 0.36);
  let total = raw * difficultyScale * variance;
  if (isCrit) total *= 1.45;
  if (isCounter) total *= 1.65;
  if (isBlocking) total *= 0.24;
  return Math.max(1, Math.round(total));
}

export function grantXp(
  stats: PlayerStats,
  amount: number
): { stats: PlayerStats; levelsGained: number } {
  const next = { ...stats, xp: stats.xp + Math.max(0, Math.round(amount)) };
  let levelsGained = 0;

  while (next.xp >= next.xpToNext && next.level < 50) {
    next.xp -= next.xpToNext;
    next.level += 1;
    levelsGained += 1;
    next.maxHp += 26;
    next.maxKi += 16;
    next.hp = next.maxHp;
    next.ki = next.maxKi;
    next.str += 4;
    next.def += 3;
    next.kiPow += 4;
    next.spd += 1;
    next.skillPoints += 2;
    next.xpToNext = xpForLevel(next.level);
  }

  return { stats: next, levelsGained };
}

export function spendSkillPoint(
  stats: PlayerStats,
  attr: 'hp' | 'ki' | 'str' | 'def' | 'kiPow' | 'spd'
): PlayerStats | null {
  if (stats.skillPoints <= 0) return null;
  const next = { ...stats, skillPoints: stats.skillPoints - 1 };
  switch (attr) {
    case 'hp':
      next.maxHp += 25;
      next.hp = Math.min(next.maxHp, next.hp + 25);
      break;
    case 'ki':
      next.maxKi += 18;
      next.ki = Math.min(next.maxKi, next.ki + 18);
      break;
    case 'str':
      next.str += 3;
      break;
    case 'def':
      next.def += 2;
      break;
    case 'kiPow':
      next.kiPow += 3;
      break;
    case 'spd':
      next.spd += 2;
      break;
  }
  return next;
}

export function consumeKi(currentKi: number, cost: number): { ok: boolean; ki: number } {
  const c = Math.max(0, cost);
  if (currentKi < c) return { ok: false, ki: currentKi };
  return { ok: true, ki: Math.max(0, currentKi - c) };
}

export function tickKiRegen(
  currentKi: number,
  maxKi: number,
  dt: number,
  charging: boolean,
  isIkari: boolean
): number {
  let rate = charging ? maxKi * 0.42 : maxKi * 0.048;
  if (isIkari && !charging) {
    rate = -maxKi * 0.045;
  }
  return Math.max(0, Math.min(maxKi, currentKi + rate * dt));
}

export function resolveCircleRectCollision(
  cx: number,
  cy: number,
  radius: number,
  rect: Rect
): { x: number; y: number; collided: boolean } {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  const dx = cx - closestX;
  const dy = cy - closestY;
  const distSq = dx * dx + dy * dy;

  if (distSq >= radius * radius) {
    return { x: cx, y: cy, collided: false };
  }

  const dist = Math.sqrt(distSq);
  if (dist > 0.0001) {
    const push = radius - dist;
    return {
      x: cx + (dx / dist) * push,
      y: cy + (dy / dist) * push,
      collided: true,
    };
  }

  // Inside rect fallback: push out smallest axis
  const left = Math.abs(cx - rect.x);
  const right = Math.abs(rect.x + rect.w - cx);
  const top = Math.abs(cy - rect.y);
  const bottom = Math.abs(rect.y + rect.h - cy);
  const min = Math.min(left, right, top, bottom);
  if (min === left) return { x: rect.x - radius, y: cy, collided: true };
  if (min === right) return { x: rect.x + rect.w + radius, y: cy, collided: true };
  if (min === top) return { x: cx, y: rect.y - radius, collided: true };
  return { x: cx, y: rect.y + rect.h + radius, collided: true };
}

export function computeSaveChecksum(data: Omit<SaveData, 'checksum'>): number {
  const str = JSON.stringify({
    v: data.version,
    m: data.mapId,
    l: data.stats.level,
    xp: data.stats.xp,
    z: data.stats.zeni,
    a: data.arc,
    f: Object.keys(data.flags).sort().length,
    i: Object.keys(data.inventory).sort().join(','),
  });
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function validateSaveData(raw: unknown): SaveData | null {
  if (!raw || typeof raw !== 'object') return null;
  const s = raw as SaveData;
  if (s.version !== SAVE_VERSION && s.version !== LEGACY_SAVE_VERSION) return null;
  if (!s.mapId || !s.stats || typeof s.stats.level !== 'number') return null;
  if (!s.checkpoint || !s.checkpoint.mapId) return null;

  const { checksum, ...rest } = s;
  if (computeSaveChecksum(rest) !== checksum) return null;

  // Clamp sensible ranges while preserving equipment HP bonuses and migrating v1 saves safely
  const stats = {
    ...s.stats,
    level: Math.max(1, Math.min(50, Math.floor(s.stats.level))),
    hp: Math.max(1, Math.min(s.stats.maxHp + 350, s.stats.hp)),
    ki: Math.max(0, Math.min(s.stats.maxKi + 160, s.stats.ki)),
    zeni: Math.max(0, Math.floor(s.stats.zeni)),
  };

  return {
    ...s,
    version: SAVE_VERSION,
    stats,
    openedChests: Array.isArray(s.openedChests) ? s.openedChests : [],
    collectibles: Array.isArray(s.collectibles) ? s.collectibles : [],
    discoveredMaps: Array.isArray(s.discoveredMaps) && s.discoveredMaps.length > 0 ? s.discoveredMaps : [s.mapId],
    spawnRegistry: sanitizeSpawnRegistry(s.spawnRegistry),
    brokenDestructibles: Array.isArray(s.brokenDestructibles) ? s.brokenDestructibles : [],
    rewardedQuests: Array.isArray(s.rewardedQuests) ? s.rewardedQuests : [],
    trackedQuestId: typeof s.trackedQuestId === 'string' ? s.trackedQuestId : null,
    kaiokenLevel: (typeof s.kaiokenLevel === 'number' && [0, 2, 3, 5, 10, 20, 25].includes(s.kaiokenLevel) ? s.kaiokenLevel : 0) as KaiokenTier,
    maxKaiokenUnlocked: typeof s.maxKaiokenUnlocked === 'number' ? Math.max(0, Math.min(25, s.maxKaiokenUnlocked)) : 0,
    abelZenkaiStage: typeof s.abelZenkaiStage === 'number' ? Math.max(0, Math.min(4, Math.floor(s.abelZenkaiStage))) : 0,
    abelPowerLevel: typeof s.abelPowerLevel === 'number' ? Math.max(0, s.abelPowerLevel) : 41000,
    lssjUnlocked: Boolean(s.lssjUnlocked),
    namekDragonBalls: typeof s.namekDragonBalls === 'number' ? Math.max(0, Math.min(7, Math.floor(s.namekDragonBalls))) : 0,
    liamDead: Boolean(s.liamDead),
    playableCharacter: s.playableCharacter === 'abel' ? 'abel' : 'liam',
    datingBulma: Boolean(s.datingBulma),
  };
}

export function getArcLabel(arc: StoryArc): string {
  switch (arc) {
    case 'prologue':
      return 'Prólogo · A Criança que Caiu na Terra';
    case 'arc1_tournament':
      return 'Arco 1 · O Torneio';
    case 'timeskip':
      return 'Nove Anos Depois';
    case 'arc2_raditz':
      return 'Arco 2 · Raditz';
    case 'arc3_invasion':
      return 'Arco 3 · A Invasão Saiyajin';
    case 'arc4_brothers':
      return 'Arco 4 · O Retorno dos Irmãos';
    case 'arc5_great_ape':
      return 'Arco 5 · O Oozaru';
    case 'final_rebirth':
      return 'Arco Final · O Sacrifício de Liam';
    case 'arc1_5_aftermath':
      return 'Interlúdio · O Peso do Silêncio';
    case 'arc2_king_kai':
      return 'Outro Mundo · Planeta do Sr. Kaioh';
    case 'arc2_namek':
      return 'Arco 2 · Saga de Namekusei';
    case 'arc2_epilogue':
      return 'Epílogo · Um Novo Amanhecer';
  }
}

export function getBossPhase(hp: number, maxHp: number, phases = 3): number {
  if (phases <= 1 || maxHp <= 0) return 1;
  const ratio = hp / maxHp;
  if (phases === 2) return ratio > 0.5 ? 1 : 2;
  if (ratio > 0.66) return 1;
  if (ratio > 0.33) return 2;
  return 3;
}

export function getDifficultyMultiplier(
  difficulty: 'story' | 'balanced' | 'saiyan',
  side: 'player' | 'enemy'
): number {
  if (difficulty === 'story') {
    return side === 'player' ? 1.28 : 0.68;
  }
  if (difficulty === 'saiyan') {
    return side === 'player' ? 0.9 : 1.42;
  }
  // Balanced: noticeably more engaging and tactical without unfair grinding
  return side === 'player' ? 1.0 : 1.12;
}

export function clampDt(rawDt: number): number {
  return Math.max(0, Math.min(0.05, Number.isFinite(rawDt) ? rawDt : 0));
}

export function pickEnemyPolicy(
  kind: EnemyKind,
  dist: number,
  attackRange: number,
  hpRatio: number
): 'idle' | 'approach' | 'retreat' | 'strafe' | 'windup' | 'charge' {
  if (kind === 'training_dummy') return 'idle';
  if (kind === 'bandit_blaster') {
    if (dist < attackRange * 0.45) return 'retreat';
    if (dist <= attackRange) return 'windup';
    return 'approach';
  }
  if (kind === 'crater_charger' || kind === 'nappa_boss' || kind === 'tournament_f1') {
    if (dist <= attackRange * 1.45 && dist >= attackRange * 0.55) return 'charge';
    if (dist < attackRange * 0.55) return 'windup';
    return 'approach';
  }
  if (kind === 'saibaman' || kind === 'forest_wolf' || kind === 'dojo_challenger_2' || kind === 'tournament_f2') {
    if (dist <= attackRange) return 'windup';
    if (dist < attackRange * 2.25 && hpRatio < 0.78) return 'strafe';
    return 'approach';
  }
  if (kind === 'abel_tournament' || kind === 'abel_return_boss' || kind === 'raditz_boss') {
    if (dist <= attackRange * 0.48) return 'windup';
    if (dist <= attackRange * 1.25 && dist >= attackRange * 0.65 && hpRatio < 0.75) return 'charge';
    if (dist <= attackRange) return 'windup';
    return 'approach';
  }
  if (kind === 'great_ape_vegeta_boss') {
    if (dist <= attackRange) return 'windup';
    return 'approach';
  }
  if (dist <= attackRange) return 'windup';
  return 'approach';
}

export function isNarrativePowerMatch(arc: StoryArc): number {
  switch (arc) {
    case 'prologue':
      return 180;
    case 'arc1_tournament':
      return 490;
    case 'timeskip':
    case 'arc2_raditz':
    case 'arc3_invasion':
      return 12800;
    case 'arc4_brothers':
    case 'arc5_great_ape':
    case 'final_rebirth':
    case 'arc1_5_aftermath':
      return 45300;
    case 'arc2_king_kai':
      return 120000;
    case 'arc2_namek':
      return 480000;
    case 'arc2_epilogue':
      return 185000000;
  }
}
