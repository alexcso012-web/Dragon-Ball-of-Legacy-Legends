import type {
  EnemyKind,
  EquipmentState,
  PlayerStats,
  SaveData,
  StoryArc,
  TileType,
  TransformId,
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
  kiDef: number;
  kiPow: number;
  spd: number;
} {
  let str = base.str;
  let def = base.def;
  let kiDef = base.kiDef ?? Math.round(base.def * 0.9);
  let kiPow = base.kiPow;
  let spd = base.spd;
  let maxHp = base.maxHp;
  const maxKi = base.maxKi;

  for (const id of [equipment.uniform, equipment.wrist, equipment.charm]) {
    if (!id) continue;
    const b = itemBonuses(id);
    str += b.str;
    def += b.def;
    kiDef += Math.round(b.def * 0.6 + b.ki * 0.25);
    kiPow += b.ki;
    spd += b.spd;
    maxHp += b.hp;
  }

  if (isIkari) {
    str = Math.round(str * 2.15);
    kiPow = Math.round(kiPow * 2.05);
    def = Math.round(def * 1.45);
    kiDef = Math.round(kiDef * 1.38);
    spd = Math.round(spd * 1.28);
  }

  return { maxHp, maxKi, str, def, kiDef, kiPow, spd };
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
  str: 2.35,
  kiPow: 2.3,
  def: 1.55,
  kiDef: 1.45,
  spd: 1.32,
} as const;

export const LSSJ_FP_MULTIPLIERS = {
  str: 2.65,
  kiPow: 2.6,
  def: 1.72,
  kiDef: 1.62,
  spd: 1.38,
} as const;

export const LSSJ2_MULTIPLIERS = {
  str: 3.1,
  kiPow: 3.05,
  def: 1.9,
  kiDef: 1.8,
  spd: 1.48,
} as const;

export const LSSJ3_MULTIPLIERS = {
  str: 3.85,
  kiPow: 3.78,
  def: 2.1,
  kiDef: 2.0,
  spd: 1.62,
} as const;

export const SSJ_IKARI_MULTIPLIERS = {
  str: 4.05,
  kiPow: 3.95,
  def: 2.25,
  kiDef: 2.15,
  spd: 1.66,
} as const;

export const LSSJ_IKARI2_MULTIPLIERS = {
  str: 4.75,
  kiPow: 4.68,
  def: 2.55,
  kiDef: 2.45,
  spd: 1.76,
} as const;

export const SSJ4_MULTIPLIERS = {
  str: 5.35,
  kiPow: 5.25,
  def: 2.8,
  kiDef: 2.7,
  spd: 1.84,
} as const;

export interface TransformMechanicsProfile {
  str: number;
  kiPow: number;
  def: number;
  kiDef: number;
  spd: number;
  kiDrainPerSec: number; // % of maxKi per second
  hpRecoilPerSec: number; // fraction of maxHp per second
}

/** Fonte única da verdade para multiplicadores, dreno de Ki e recuo de HP das transformações. */
export const TRANSFORM_PROFILES: Record<TransformId, TransformMechanicsProfile> = {
  base: { str: 1.0, kiPow: 1.0, def: 1.0, kiDef: 1.0, spd: 1.0, kiDrainPerSec: 0, hpRecoilPerSec: 0 },
  ikari: { str: 2.15, kiPow: 2.05, def: 1.45, kiDef: 1.38, spd: 1.28, kiDrainPerSec: 4.5, hpRecoilPerSec: 0 },
  kaioken: { str: 1.0, kiPow: 1.0, def: 1.0, kiDef: 1.0, spd: 1.0, kiDrainPerSec: 0, hpRecoilPerSec: 0 },
  lssj: { ...LSSJ_MULTIPLIERS, kiDrainPerSec: 3.8, hpRecoilPerSec: 0 },
  lssj_fp: { ...LSSJ_FP_MULTIPLIERS, kiDrainPerSec: 2.6, hpRecoilPerSec: 0 },
  lssj2: { ...LSSJ2_MULTIPLIERS, kiDrainPerSec: 4.2, hpRecoilPerSec: 0.002 },
  lssj3: { ...LSSJ3_MULTIPLIERS, kiDrainPerSec: 7.4, hpRecoilPerSec: 0.008 },
  ssj_ikari: { ...SSJ_IKARI_MULTIPLIERS, kiDrainPerSec: 4.8, hpRecoilPerSec: 0.003 },
  lssj_ikari2: { ...LSSJ_IKARI2_MULTIPLIERS, kiDrainPerSec: 5.4, hpRecoilPerSec: 0.004 },
  ssj4: { ...SSJ4_MULTIPLIERS, kiDrainPerSec: 5.0, hpRecoilPerSec: 0.003 },
};

/**
 * Calcula um Poder de Luta (PL) dinâmico que acompanha nível, atributos efetivos,
 * equipamentos, transformação ativa e Kaioken, respeitando a escala da saga atual.
 */
export function computeDynamicPowerLevel(
  eff: { maxHp: number; maxKi: number; str: number; def: number; kiDef: number; kiPow: number; spd: number },
  level: number,
  narrativeAnchor: number
): number {
  const combatScore =
    eff.str * 3.1 +
    eff.kiPow * 2.9 +
    eff.def * 1.6 +
    eff.kiDef * 1.5 +
    eff.spd * 2.2 +
    eff.maxHp * 0.22 +
    eff.maxKi * 0.45 +
    level * 12;
  // Base inicial para Nv.1 (~180 com gear inicial)
  const rawBase = Math.max(120, Math.round(combatScore - 36));
  const anchor = Math.max(180, Math.floor(narrativeAnchor || 180));
  if (anchor <= 600) {
    // Prólogo / Arco 1: cresce diretamente com atributos + bônus narrativo suave
    return Math.max(rawBase, Math.round(rawBase + (anchor - 180) * 0.85));
  }
  // Arcos avançados: ancora na escala canônica da saga, mas cada ponto de FOR/KI/NV/forma sobe o PL visivelmente
  const scaleFactor = Math.max(1, combatScore / 260);
  return Math.round(anchor * (0.72 + Math.min(1.65, scaleFactor * 0.28)));
}

export function getBaseCharacterFamily(id: string): string {
  if (id === 'liam' || id.startsWith('liam_')) return 'liam';
  if (id === 'abel' || id.startsWith('abel_')) return 'abel';
  if (id === 'liabel' || id.startsWith('liabel_')) return 'liabel';
  if (id === 'goku' || id.startsWith('goku_')) return 'goku';
  if (id === 'bulma' || id.startsWith('bulma_')) return 'bulma';
  if (id === 'yoru' || id.startsWith('yoru_')) return 'yoru';
  if (id === 'vegeta' || id === 'great_ape_vegeta') return 'vegeta';
  if (id === 'trunks_future' || id === 'trunks_kid') return 'trunks';
  if (id === 'frieza_1' || id === 'frieza_2' || id === 'frieza_3' || id === 'frieza_final' || id === 'frieza_wounded' || id === 'mecha_frieza') return 'frieza';
  if (id === 'cell_perfect' || id === 'cell_super') return 'cell';
  if (id === 'majin_buu' || id === 'good_buu' || id === 'buutenks' || id === 'buuhan' || id === 'kid_buu') return 'buu';
  return id;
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
  defenseFactor?: number; // default 0.36 for legacy compatibility
  blockMultiplier?: number; // default 0.24 for legacy compatibility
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
    defenseFactor = 0.36,
    blockMultiplier = 0.24,
  } = input;

  const comboBonus = comboStep === 3 ? 1.4 : comboStep === 2 ? 1.14 : 1.0;
  const raw = Math.max(5, attackerPower * multiplier * comboBonus - defenderDefense * defenseFactor);
  let total = raw * difficultyScale * variance;
  if (isCrit) total *= 1.45;
  if (isCounter) total *= 1.65;
  if (isBlocking) total *= blockMultiplier;
  return Math.max(1, Math.round(total));
}

export function computeAttackRecoveryMult(spd: number): number {
  return Math.max(0.58, Math.min(1.18, 1.18 - Math.max(0, spd) * 0.0065));
}

export function computeDashCooldownMult(spd: number): number {
  return Math.max(0.56, Math.min(1.2, 1.2 - Math.max(0, spd) * 0.007));
}

export function computeStrComboBonus(str: number, comboStep: number): number {
  if (comboStep !== 3) return 1.0;
  return 1 + Math.min(0.45, Math.max(0, str - 16) * 0.0055);
}

export function computeStrCritBonus(str: number): number {
  return Math.min(0.14, Math.max(0, str - 16) * 0.0014);
}

export function computeGuardBreakBonus(str: number): number {
  return 1 + Math.min(0.65, Math.max(0, str - 14) * 0.009);
}

export function computeKiEfficiencyMult(kiPow: number, maxKi: number): number {
  return Math.max(0.62, Math.min(1.0, 1.04 - Math.max(0, kiPow - 16) * 0.0022 - Math.max(0, maxKi - 100) * 0.00038));
}

export function computeTransformDrainMult(kiPow: number): number {
  return Math.max(0.58, Math.min(1.0, 1.02 - Math.max(0, kiPow - 16) * 0.0026));
}

export function computeBlockMitigation(defense: number): number {
  // Never invulnerable: minimum incoming ratio is 0.11
  return Math.max(0.11, Math.min(0.28, 0.28 - Math.max(0, defense) * 0.0019));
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
    next.maxHp += 20;
    next.maxKi += 12;
    next.hp = next.maxHp;
    next.ki = next.maxKi;
    next.str += 2;
    next.def += 2;
    next.kiDef = (next.kiDef ?? Math.round(stats.def * 0.9)) + 2;
    next.kiPow += 2;
    next.spd += 1;
    next.skillPoints += 2;
    next.xpToNext = xpForLevel(next.level);
  }

  return { stats: next, levelsGained };
}

export type UpgradableAttr = 'hp' | 'ki' | 'str' | 'def' | 'kiDef' | 'kiPow' | 'spd';

export const STAT_CAPS: Record<UpgradableAttr, number> = {
  hp: 2600,
  ki: 1200,
  str: 420,
  def: 320,
  kiDef: 320,
  kiPow: 420,
  spd: 140,
};

export interface StatUpgradePreview {
  attr: UpgradableAttr;
  label: string;
  current: number;
  delta: number;
  nextValue: number;
  cap: number;
  atCap: boolean;
  effectDesc: string;
}

export function getStatUpgradePreview(stats: PlayerStats, attr: UpgradableAttr): StatUpgradePreview {
  const kiDefVal = stats.kiDef ?? Math.round(stats.def * 0.9);
  switch (attr) {
    case 'hp': {
      const delta = 30;
      return {
        attr,
        label: 'HP Máximo',
        current: stats.maxHp,
        delta,
        nextValue: Math.min(STAT_CAPS.hp, stats.maxHp + delta),
        cap: STAT_CAPS.hp,
        atCap: stats.maxHp >= STAT_CAPS.hp,
        effectDesc: '+30 vida máxima e recuperação',
      };
    }
    case 'ki': {
      const delta = 22;
      return {
        attr,
        label: 'Ki Máximo',
        current: stats.maxKi,
        delta,
        nextValue: Math.min(STAT_CAPS.ki, stats.maxKi + delta),
        cap: STAT_CAPS.ki,
        atCap: stats.maxKi >= STAT_CAPS.ki,
        effectDesc: '+22 reserva para especiais/formas',
      };
    }
    case 'str': {
      const delta = 4;
      return {
        attr,
        label: 'FOR (Combate)',
        current: stats.str,
        delta,
        nextValue: Math.min(STAT_CAPS.str, stats.str + delta),
        cap: STAT_CAPS.str,
        atCap: stats.str >= STAT_CAPS.str,
        effectDesc: '+4 dano físico, combo final e quebra de guarda',
      };
    }
    case 'def': {
      const delta = 3;
      return {
        attr,
        label: 'DEF (Física)',
        current: stats.def,
        delta,
        nextValue: Math.min(STAT_CAPS.def, stats.def + delta),
        cap: STAT_CAPS.def,
        atCap: stats.def >= STAT_CAPS.def,
        effectDesc: 'Reduz dano físico e melhora bloqueio',
      };
    }
    case 'kiDef': {
      const delta = 3;
      return {
        attr,
        label: 'DEF Ki',
        current: kiDefVal,
        delta,
        nextValue: Math.min(STAT_CAPS.kiDef, kiDefVal + delta),
        cap: STAT_CAPS.kiDef,
        atCap: kiDefVal >= STAT_CAPS.kiDef,
        effectDesc: 'Reduz dano de raios, ondas e defesa vs Ki',
      };
    }
    case 'kiPow': {
      const delta = 4;
      return {
        attr,
        label: 'Poder de Ki',
        current: stats.kiPow,
        delta,
        nextValue: Math.min(STAT_CAPS.kiPow, stats.kiPow + delta),
        cap: STAT_CAPS.kiPow,
        atCap: stats.kiPow >= STAT_CAPS.kiPow,
        effectDesc: '+4 especiais, menor custo e dreno de forma',
      };
    }
    case 'spd': {
      const delta = 2;
      return {
        attr,
        label: 'VEL (Agilidade)',
        current: stats.spd,
        delta,
        nextValue: Math.min(STAT_CAPS.spd, stats.spd + delta),
        cap: STAT_CAPS.spd,
        atCap: stats.spd >= STAT_CAPS.spd,
        effectDesc: 'Mais movimento, combos rápidos e esquiva ágil',
      };
    }
  }
}

export function spendSkillPoint(
  stats: PlayerStats,
  attr: UpgradableAttr
): PlayerStats | null {
  if (stats.skillPoints <= 0) return null;
  const preview = getStatUpgradePreview(stats, attr);
  if (preview.atCap) return null;
  const next = { ...stats, skillPoints: stats.skillPoints - 1 };
  switch (attr) {
    case 'hp':
      next.maxHp = preview.nextValue;
      next.hp = Math.min(next.maxHp, next.hp + preview.delta);
      break;
    case 'ki':
      next.maxKi = preview.nextValue;
      next.ki = Math.min(next.maxKi, next.ki + preview.delta);
      break;
    case 'str':
      next.str = preview.nextValue;
      break;
    case 'def':
      next.def = preview.nextValue;
      break;
    case 'kiDef':
      next.kiDef = preview.nextValue;
      break;
    case 'kiPow':
      next.kiPow = preview.nextValue;
      break;
    case 'spd':
      next.spd = preview.nextValue;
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
  const flagEntries = Object.entries(data.flags ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v ? 1 : 0}`)
    .join(',');
  const skillEntries = Object.entries(data.skillLevels ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join(',');
  const str = JSON.stringify({
    v: data.version,
    m: data.mapId,
    l: data.stats.level,
    xp: data.stats.xp,
    z: data.stats.zeni,
    sp: data.stats.skillPoints,
    mh: data.stats.maxHp,
    mk: data.stats.maxKi,
    st: data.stats.str,
    df: data.stats.def,
    kp: data.stats.kiPow,
    sd: data.stats.spd,
    zo: data.zOrbs ?? 0,
    pc: data.playableCharacter ?? 'liam',
    et: data.equippedTransform ?? 'base',
    a: data.arc,
    f: flagEntries,
    sk: skillEntries,
    rq: (data.rewardedQuests ?? []).slice().sort().join(','),
    i: Object.keys(data.inventory ?? {}).sort().join(','),
    sr: Object.keys(data.spawnRegistry ?? {}).length,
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
    hp: Math.max(1, Math.min(s.stats.maxHp + 600, s.stats.hp)),
    ki: Math.max(0, Math.min(s.stats.maxKi + 240, s.stats.ki)),
    kiDef: typeof s.stats.kiDef === 'number' ? Math.max(0, Math.floor(s.stats.kiDef)) : Math.round((s.stats.def ?? 10) * 0.9),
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
    lssjFpUnlocked: Boolean(s.lssjFpUnlocked),
    lssj2Unlocked: Boolean(s.lssj2Unlocked),
    lssj3Unlocked: Boolean(s.lssj3Unlocked),
    abelLssjUnlocked: Boolean(s.abelLssjUnlocked),
    abelLssj2Unlocked: Boolean(s.abelLssj2Unlocked),
    ssjIkariUnlocked: Boolean(s.ssjIkariUnlocked),
    lssjIkari2Unlocked: Boolean(s.lssjIkari2Unlocked),
    liabelUnlocked: Boolean(s.liabelUnlocked),
    ssj4Unlocked: Boolean(s.ssj4Unlocked),
    equippedTransform: (['base', 'ikari', 'kaioken', 'lssj', 'lssj_fp', 'lssj2', 'lssj3', 'ssj_ikari', 'lssj_ikari2', 'ssj4'].includes(s.equippedTransform ?? '')
      ? s.equippedTransform
      : s.lssjUnlocked
        ? 'lssj'
        : s.flags?.ikari_unlocked
          ? 'ikari'
          : (s.maxKaiokenUnlocked ?? 0) >= 2
            ? 'kaioken'
            : 'base') as TransformId,
    namekDragonBalls: typeof s.namekDragonBalls === 'number' ? Math.max(0, Math.min(7, Math.floor(s.namekDragonBalls))) : 0,
    liamDead: Boolean(s.liamDead),
    playableCharacter:
      s.playableCharacter === 'abel' ||
      s.playableCharacter === 'hana' ||
      s.playableCharacter === 'gohan' ||
      s.playableCharacter === 'yoru' ||
      s.playableCharacter === 'trunks_kid' ||
      s.playableCharacter === 'liabel'
        ? s.playableCharacter
        : 'liam',
    datingBulma: Boolean(s.datingBulma),
    zOrbs: typeof s.zOrbs === 'number' ? Math.max(0, Math.floor(s.zOrbs)) : 40,
    skillLevels: s.skillLevels && typeof s.skillLevels === 'object' ? { ...s.skillLevels } : {},
    activeMealBuff: s.activeMealBuff && typeof s.activeMealBuff === 'object' && s.activeMealBuff.remainingSec > 0 ? { ...s.activeMealBuff } : null,
    trainingCompleted: Array.isArray(s.trainingCompleted) ? s.trainingCompleted : [],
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
    case 'arc3_nova_geracao':
      return 'Arco 3 · O Despertar da Nova Geração';
    case 'arc3_androids':
      return 'Arco 3 · A Ameaça dos Androides';
    case 'arc3_cell_games':
      return 'Arco 3 · Jogos de Cell';
    case 'arc3_epilogue':
      return 'Epílogo · O Legado de Liam';
    case 'arc4_seven_years':
      return 'Arco 4 · Sete Anos Depois';
    case 'arc4_reunion':
      return 'Arco 4 · O Reencontro';
    case 'arc4_tournament_25':
      return 'Arco 4 · 25º Torneio';
    case 'arc4_brothers_duel':
      return 'Arco 4 · Liam vs. Abel';
    case 'arc4_kids_training':
      return 'Arco 4 · Treino dos Pequenos';
    case 'arc4_majin_buu':
      return 'Arco 4 · Majin Buu';
    case 'arc4_abel_ikari':
      return 'Arco 4 · O Despertar do Ikari';
    case 'arc4_buutenks':
      return 'Arco 4 · Abel vs. Buutenks';
    case 'arc4_buuhan_fusion':
      return 'Arco 4 · Buuhan & Liabel';
    case 'arc4_kid_buu':
      return 'Arco 4 · Kid Buu';
    case 'arc4_epilogue_reborn':
      return 'Epílogo · O Lendário Renascido';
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
    return side === 'player' ? 0.88 : 1.38;
  }
  return side === 'player' ? 1.0 : 1.12;
}

export interface BossAiTuning {
  cooldownMult: number;
  telegraphMult: number;
  guardChance: number;
  extraBarrageShots: number;
  postureArmorMult: number;
  aggressionLabel: string;
}

export function getBossAiTuning(difficulty: 'story' | 'balanced' | 'saiyan'): BossAiTuning {
  switch (difficulty) {
    case 'story':
      return {
        cooldownMult: 1.22,
        telegraphMult: 1.22,
        guardChance: 0.14,
        extraBarrageShots: 0,
        postureArmorMult: 0.85,
        aggressionLabel: 'Moderada',
      };
    case 'saiyan':
      return {
        cooldownMult: 0.78,
        telegraphMult: 0.84,
        guardChance: 0.36,
        extraBarrageShots: 1,
        postureArmorMult: 0.62,
        aggressionLabel: 'Implacável',
      };
    default:
      return {
        cooldownMult: 0.96,
        telegraphMult: 0.96,
        guardChance: 0.25,
        extraBarrageShots: 0,
        postureArmorMult: 0.72,
        aggressionLabel: 'Tática',
      };
  }
}

export interface BossDamageInput {
  rawDamage: number;
  currentHp: number;
  maxHp: number;
  phase: number;
  phases: number;
  isSpecial?: boolean;
  specialSpamCount?: number;
  isWindupArmor?: boolean;
  difficulty?: 'story' | 'balanced' | 'saiyan';
  independentPhaseBars?: boolean;
}

/**
 * Prevents burst specials or over-leveled multi-stacks from melting multiple boss phases
 * in a few hits, while preserving crisp melee/counter rewards.
 * When independentPhaseBars is true, maxHp represents the FULL bar of the current phase:
 * the bar drains cleanly to 0, triggering a refill to 100% for the next phase.
 */
export function computeBossDamageTaken(input: BossDamageInput): {
  damage: number;
  newHp: number;
  gatedAtPhase: boolean;
  spamPenalty: number;
} {
  const {
    rawDamage,
    currentHp,
    maxHp,
    phase,
    phases,
    isSpecial = false,
    specialSpamCount = 0,
    isWindupArmor = false,
    difficulty = 'balanced',
    independentPhaseBars = false,
  } = input;

  let dmg = Math.max(1, rawDamage);
  const tuning = getBossAiTuning(difficulty);

  // Diminishing returns against consecutive repeated special attacks
  let spamPenalty = 1.0;
  if (isSpecial && specialSpamCount > 0) {
    spamPenalty = Math.max(0.35, Math.pow(0.68, specialSpamCount));
    dmg *= spamPenalty;
  }

  // Super-armor resistance during boss heavy windups (beam / slam)
  if (isWindupArmor) {
    dmg *= tuning.postureArmorMult;
  }

  // Phase-scaled soft cap so specials & Ki builds genuinely outperform basic punches
  // while still preventing one-shot phase skips or mindless special spam
  if (independentPhaseBars) {
    const meleeCapFrac = phases >= 3 ? 0.1 : phases === 2 ? 0.125 : 0.15;
    const specialCapFrac = phases >= 3 ? 0.25 : phases === 2 ? 0.28 : 0.31;
    const capFrac = isSpecial ? specialCapFrac : meleeCapFrac;
    const hardCap = Math.max(isSpecial ? 28 : 18, Math.round(maxHp * capFrac));
    const softStart = Math.round(hardCap * 0.72);
    if (dmg > softStart) {
      dmg = Math.min(hardCap, softStart + (dmg - softStart) * 0.35);
    }
    const finalDmg = Math.max(1, Math.round(dmg));
    const newHp = Math.max(0, currentHp - finalDmg);
    return {
      damage: Math.max(1, currentHp - newHp),
      newHp,
      gatedAtPhase: newHp === 0 && phase < phases,
      spamPenalty,
    };
  }

  if (phases >= 3) {
    const capFrac = isSpecial ? 0.15 : 0.062;
    const hardCap = Math.max(isSpecial ? 28 : 18, Math.round(maxHp * capFrac));
    const softStart = Math.round(hardCap * 0.72);
    if (dmg > softStart) {
      dmg = Math.min(hardCap, softStart + (dmg - softStart) * 0.35);
    }
  } else if (phases === 2) {
    const capFrac = isSpecial ? 0.19 : 0.088;
    const hardCap = Math.max(isSpecial ? 30 : 20, Math.round(maxHp * capFrac));
    const softStart = Math.round(hardCap * 0.72);
    if (dmg > softStart) {
      dmg = Math.min(hardCap, softStart + (dmg - softStart) * 0.35);
    }
  } else {
    const capFrac = isSpecial ? 0.23 : 0.125;
    const hardCap = Math.max(isSpecial ? 32 : 22, Math.round(maxHp * capFrac));
    const softStart = Math.round(hardCap * 0.72);
    if (dmg > softStart) {
      dmg = Math.min(hardCap, softStart + (dmg - softStart) * 0.35);
    }
  }

  const finalDmg = Math.max(1, Math.round(dmg));
  let newHp = Math.max(0, currentHp - finalDmg);
  let gatedAtPhase = false;

  // Phase-gate floor (legacy single-bar mode)
  if (phases >= 3) {
    const t2 = Math.ceil(maxHp * 0.66);
    const t3 = Math.ceil(maxHp * 0.33);
    if (phase === 1 && currentHp > t2 && newHp < t2) {
      newHp = t2;
      gatedAtPhase = true;
    } else if (phase === 2 && currentHp > t3 && newHp < t3) {
      newHp = t3;
      gatedAtPhase = true;
    }
  } else if (phases === 2) {
    const t2 = Math.ceil(maxHp * 0.5);
    if (phase === 1 && currentHp > t2 && newHp < t2) {
      newHp = t2;
      gatedAtPhase = true;
    }
  }

  return {
    damage: Math.max(1, currentHp - newHp),
    newHp,
    gatedAtPhase,
    spamPenalty,
  };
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
    case 'arc3_nova_geracao':
      return 260000000;
    case 'arc3_androids':
      return 480000000;
    case 'arc3_cell_games':
      return 1250000000;
    case 'arc3_epilogue':
      return 1500000000;
    case 'arc4_seven_years':
    case 'arc4_reunion':
      return 1900000000;
    case 'arc4_tournament_25':
    case 'arc4_brothers_duel':
    case 'arc4_kids_training':
      return 2800000000;
    case 'arc4_majin_buu':
      return 8500000000;
    case 'arc4_abel_ikari':
    case 'arc4_buutenks':
      return 9200000000;
    case 'arc4_buuhan_fusion':
      return 24000000000;
    case 'arc4_kid_buu':
      return 48000000000;
    case 'arc4_epilogue_reborn':
      return 52000000000;
  }
}
