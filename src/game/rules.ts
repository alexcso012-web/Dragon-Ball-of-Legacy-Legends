import type {
  EnemyKind,
  EquipmentState,
  PlayerStats,
  SaveData,
  StoryArc,
  TileType,
} from './types';

export const TILE_SIZE = 32;
export const SAVE_VERSION = 1;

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
    tile === 'lab_wall'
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

  const comboBonus = comboStep === 3 ? 1.38 : comboStep === 2 ? 1.12 : 1.0;
  const raw = Math.max(4, attackerPower * multiplier * comboBonus - defenderDefense * 0.42);
  let total = raw * difficultyScale * variance;
  if (isCrit) total *= 1.45;
  if (isCounter) total *= 1.6;
  if (isBlocking) total *= 0.22;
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
  if (s.version !== SAVE_VERSION) return null;
  if (!s.mapId || !s.stats || typeof s.stats.level !== 'number') return null;
  if (!s.checkpoint || !s.checkpoint.mapId) return null;

  const { checksum, ...rest } = s;
  if (computeSaveChecksum(rest) !== checksum) return null;

  // Clamp sensible ranges to guard against corrupted saves while preserving equipment HP bonuses
  const stats = {
    ...s.stats,
    level: Math.max(1, Math.min(50, Math.floor(s.stats.level))),
    hp: Math.max(1, Math.min(s.stats.maxHp + 250, s.stats.hp)),
    ki: Math.max(0, Math.min(s.stats.maxKi + 120, s.stats.ki)),
    zeni: Math.max(0, Math.floor(s.stats.zeni)),
  };

  return { ...s, stats };
}

export function getArcLabel(arc: StoryArc): string {
  switch (arc) {
    case 'prologue':
      return 'Prologue · The Child Who Fell to Earth';
    case 'arc1_tournament':
      return 'Arc 1 · The Tournament';
    case 'timeskip':
      return 'Nine Years Later';
    case 'arc2_raditz':
      return 'Arc 2 · Raditz';
    case 'arc3_invasion':
      return 'Arc 3 · The Saiyan Invasion';
    case 'arc4_brothers':
      return 'Arc 4 · The Brothers’ Return';
    case 'arc5_great_ape':
      return 'Arc 5 · The Great Ape';
    case 'final_rebirth':
      return 'Final Arc · Rebirth';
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
    return side === 'player' ? 1.25 : 0.72;
  }
  if (difficulty === 'saiyan') {
    return side === 'player' ? 0.92 : 1.28;
  }
  return 1.0;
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
    if (dist < attackRange * 0.48) return 'retreat';
    if (dist <= attackRange) return 'windup';
    return 'approach';
  }
  if (kind === 'crater_charger' || kind === 'nappa_boss') {
    if (dist <= attackRange * 1.45 && dist >= attackRange * 0.55) return 'charge';
    if (dist < attackRange * 0.55) return 'windup';
    return 'approach';
  }
  if (kind === 'saibaman' || kind === 'forest_wolf') {
    if (dist <= attackRange) return 'windup';
    if (dist < attackRange * 2.1 && hpRatio < 0.7) return 'strafe';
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
      return 45300;
  }
}
