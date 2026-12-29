import type { PlayerStats } from '../types';

export type SkillTreeCategory = 'melee' | 'ki' | 'defense' | 'transform';

export interface SkillTreeNodeDef {
  id: string;
  name: string;
  category: SkillTreeCategory;
  maxLevel: number;
  baseZOrbCost: number;
  costStep: number;
  desc: string;
  effectPerLevel: string;
  requireLevel?: number;
  requireFlag?: string;
  requireSkill?: { id: string; level: number };
  color: string;
}

export const SKILL_TREE_CATEGORIES: { id: SkillTreeCategory; label: string; color: string }[] = [
  { id: 'melee', label: 'Combate Físico', color: '#f97316' },
  { id: 'ki', label: 'Técnicas de Ki', color: '#38bdf8' },
  { id: 'defense', label: 'Defesa & Mobilidade', color: '#22c55e' },
  { id: 'transform', label: 'Transformações', color: '#a855f7' },
];

export const SKILL_TREE_NODES: SkillTreeNodeDef[] = [
  // Combate físico
  {
    id: 'heavy_knuckles',
    name: 'Punhos de Aço',
    category: 'melee',
    maxLevel: 5,
    baseZOrbCost: 35,
    costStep: 30,
    desc: 'Aumenta o impacto dos golpes corpo a corpo e do 3º golpe do combo.',
    effectPerLevel: '+7% dano físico / nv',
    color: '#fb923c',
  },
  {
    id: 'combo_flow',
    name: 'Fluxo de Combo',
    category: 'melee',
    maxLevel: 5,
    baseZOrbCost: 45,
    costStep: 35,
    desc: 'Amplia a janela de sequência e concede crítico em combos longos.',
    effectPerLevel: '+3% crítico / nv',
    requireSkill: { id: 'heavy_knuckles', level: 1 },
    color: '#f59e0b',
  },
  {
    id: 'solar_dash_mastery',
    name: 'Investida Sísmica',
    category: 'melee',
    maxLevel: 4,
    baseZOrbCost: 55,
    costStep: 45,
    desc: 'Fortalece a Investida Explosiva [U] e melhora quebra de guarda.',
    effectPerLevel: '+10% poder & -8% recarga / nv',
    requireLevel: 2,
    color: '#ea580c',
  },

  // Ki
  {
    id: 'ki_focus',
    name: 'Foco Espiritual',
    category: 'ki',
    maxLevel: 5,
    baseZOrbCost: 35,
    costStep: 30,
    desc: 'Aumenta o dano das Esferas de Ki [K] e técnicas especiais [I].',
    effectPerLevel: '+7% poder de Ki / nv',
    color: '#38bdf8',
  },
  {
    id: 'ki_economy',
    name: 'Fluxo Econômico',
    category: 'ki',
    maxLevel: 5,
    baseZOrbCost: 45,
    costStep: 35,
    desc: 'Reduz o custo de Ki das técnicas e acelera a regeneração natural.',
    effectPerLevel: '-5% custo & +8% regen / nv',
    requireSkill: { id: 'ki_focus', level: 1 },
    color: '#0ea5e9',
  },
  {
    id: 'special_surge',
    name: 'Maestria Especial',
    category: 'ki',
    maxLevel: 5,
    baseZOrbCost: 70,
    costStep: 55,
    desc: 'Reduz o tempo de recarga de Dragon Pulse, Tempest Blast e Nova.',
    effectPerLevel: '-6% recarga especial / nv',
    requireFlag: 'tourney_final_start',
    requireSkill: { id: 'ki_focus', level: 2 },
    color: '#60a5fa',
  },

  // Defesa e mobilidade
  {
    id: 'iron_guard',
    name: 'Guarda Férrea',
    category: 'defense',
    maxLevel: 5,
    baseZOrbCost: 35,
    costStep: 30,
    desc: 'Aumenta DEF física e melhora a mitigação ao defender.',
    effectPerLevel: '+3 DEF & +2% bloqueio / nv',
    color: '#4ade80',
  },
  {
    id: 'ki_barrier',
    name: 'Barreira de Aura',
    category: 'defense',
    maxLevel: 5,
    baseZOrbCost: 45,
    costStep: 35,
    desc: 'Eleva a Defesa de Ki (KiDEF) contra raios, rajadas e ondas.',
    effectPerLevel: '+4 KiDEF / nv',
    requireSkill: { id: 'iron_guard', level: 1 },
    color: '#34d399',
  },
  {
    id: 'afterimage_step',
    name: 'Passo Fantasma',
    category: 'defense',
    maxLevel: 4,
    baseZOrbCost: 50,
    costStep: 40,
    desc: 'Reduz a recarga da esquiva [Shift] e amplia a janela de contra-ataque.',
    effectPerLevel: '-7% recarga esquiva / nv',
    color: '#10b981',
  },

  // Transformações
  {
    id: 'ikari_control',
    name: 'Controle Ikari',
    category: 'transform',
    maxLevel: 5,
    baseZOrbCost: 80,
    costStep: 65,
    desc: 'Reduz a drenagem de Ki da forma Ikari e aumenta estabilidade.',
    effectPerLevel: '-9% drenagem de Ki / nv',
    requireFlag: 'great_ape_start',
    color: '#22c55e',
  },
  {
    id: 'kaioken_endurance',
    name: 'Tolerância Kaioken',
    category: 'transform',
    maxLevel: 5,
    baseZOrbCost: 90,
    costStep: 75,
    desc: 'Diminui o recuo de HP dos níveis altos de Kaioken [V].',
    effectPerLevel: '-10% recuo de HP / nv',
    requireFlag: 'kaioken_mastered',
    color: '#ef4444',
  },
  {
    id: 'lssj_resonance',
    name: 'Ressonância Lendária',
    category: 'transform',
    maxLevel: 3,
    baseZOrbCost: 140,
    costStep: 110,
    desc: 'Amplia a estabilidade do Lendário Super Saiyajin contra chefes.',
    effectPerLevel: '+5% dano & -8% drenagem / nv',
    requireFlag: 'frieza_final_fight_start',
    color: '#a855f7',
  },
];

export function getSkillUpgradeCost(node: SkillTreeNodeDef, currentLevel: number): number {
  return Math.round(node.baseZOrbCost + currentLevel * node.costStep);
}

export function canUpgradeSkillNode(
  node: SkillTreeNodeDef,
  skillLevels: Record<string, number>,
  zOrbs: number,
  playerLevel: number,
  flags: Record<string, boolean>
): { ok: boolean; reason?: string; cost: number; nextLevel: number } {
  const cur = skillLevels[node.id] ?? 0;
  if (cur >= node.maxLevel) {
    return { ok: false, reason: 'Nível máximo atingido', cost: 0, nextLevel: cur };
  }
  const cost = getSkillUpgradeCost(node, cur);
  if (node.requireLevel && playerLevel < node.requireLevel) {
    return { ok: false, reason: `Requer Nv. ${node.requireLevel}`, cost, nextLevel: cur + 1 };
  }
  if (node.requireFlag && !flags[node.requireFlag]) {
    return { ok: false, reason: 'Desbloqueado na história', cost, nextLevel: cur + 1 };
  }
  if (node.requireSkill) {
    const dep = skillLevels[node.requireSkill.id] ?? 0;
    if (dep < node.requireSkill.level) {
      const reqNode = SKILL_TREE_NODES.find((n) => n.id === node.requireSkill!.id);
      return {
        ok: false,
        reason: `Requer ${reqNode?.name ?? node.requireSkill.id} Nv. ${node.requireSkill.level}`,
        cost,
        nextLevel: cur + 1,
      };
    }
  }
  if (zOrbs < cost) {
    return { ok: false, reason: `Requer ${cost} Z-Orbs`, cost, nextLevel: cur + 1 };
  }
  return { ok: true, cost, nextLevel: cur + 1 };
}

export interface SkillTreePassiveBonuses {
  meleeMult: number;
  critChanceBonus: number;
  dashMult: number;
  dashCdMult: number;
  kiPowMult: number;
  kiCostMult: number;
  kiRegenMult: number;
  specialCdMult: number;
  defBonus: number;
  kiDefBonus: number;
  blockExtraReduction: number;
  dodgeCdMult: number;
  ikariDrainMult: number;
  kaiokenRecoilMult: number;
  lssjDmgBonus: number;
}

export function computeSkillTreeBonuses(skillLevels: Record<string, number> = {}): SkillTreePassiveBonuses {
  const lv = (id: string) => Math.max(0, skillLevels[id] ?? 0);
  const heavy = lv('heavy_knuckles');
  const flow = lv('combo_flow');
  const dash = lv('solar_dash_mastery');
  const kiFocus = lv('ki_focus');
  const kiEco = lv('ki_economy');
  const spec = lv('special_surge');
  const guard = lv('iron_guard');
  const barrier = lv('ki_barrier');
  const after = lv('afterimage_step');
  const ikari = lv('ikari_control');
  const kk = lv('kaioken_endurance');
  const lssj = lv('lssj_resonance');

  return {
    meleeMult: 1 + heavy * 0.07,
    critChanceBonus: flow * 0.03,
    dashMult: 1 + dash * 0.1,
    dashCdMult: Math.max(0.62, 1 - dash * 0.08),
    kiPowMult: 1 + kiFocus * 0.07,
    kiCostMult: Math.max(0.7, 1 - kiEco * 0.05),
    kiRegenMult: 1 + kiEco * 0.08,
    specialCdMult: Math.max(0.65, 1 - spec * 0.06),
    defBonus: guard * 3,
    kiDefBonus: barrier * 4,
    blockExtraReduction: guard * 0.02,
    dodgeCdMult: Math.max(0.68, 1 - after * 0.07),
    ikariDrainMult: Math.max(0.5, 1 - ikari * 0.09 - lssj * 0.08),
    kaiokenRecoilMult: Math.max(0.45, 1 - kk * 0.1),
    lssjDmgBonus: lssj * 0.05,
  };
}

export interface MealBuffDef {
  id: string;
  name: string;
  durationSec: number;
  strMult: number;
  defMult: number;
  kiDefMult: number;
  kiPowMult: number;
  spdMult: number;
  permHp?: number;
  permKi?: number;
  permStr?: number;
  permDef?: number;
  permKiDef?: number;
}

export const MEAL_BUFFS: Record<string, MealBuffDef> = {
  herb_tea: {
    id: 'herb_tea',
    name: 'Chá de Ervas de Yoru',
    durationSec: 120,
    strMult: 1.0,
    defMult: 1.08,
    kiDefMult: 1.12,
    kiPowMult: 1.06,
    spdMult: 1.0,
  },
  rice_ball: {
    id: 'rice_ball',
    name: 'Onigiri Caseiro',
    durationSec: 120,
    strMult: 1.08,
    defMult: 1.06,
    kiDefMult: 1.0,
    kiPowMult: 1.0,
    spdMult: 1.05,
  },
  yoru_ramen: {
    id: 'yoru_ramen',
    name: 'Lámen Quente da Yoru',
    durationSec: 210,
    strMult: 1.14,
    defMult: 1.12,
    kiDefMult: 1.1,
    kiPowMult: 1.12,
    spdMult: 1.08,
    permHp: 8,
    permDef: 1,
  },
  saiyan_feast: {
    id: 'saiyan_feast',
    name: 'Banquete do Guerreiro',
    durationSec: 240,
    strMult: 1.18,
    defMult: 1.1,
    kiDefMult: 1.12,
    kiPowMult: 1.18,
    spdMult: 1.1,
    permHp: 12,
    permStr: 1,
    permKiDef: 1,
  },
  namek_broth: {
    id: 'namek_broth',
    name: 'Caldo Esmeralda de Namek',
    durationSec: 240,
    strMult: 1.12,
    defMult: 1.15,
    kiDefMult: 1.2,
    kiPowMult: 1.18,
    spdMult: 1.06,
    permKi: 10,
    permKiDef: 1,
  },
};

export interface BondPassiveBonuses {
  hpBonus: number;
  healMult: number;
  kiRegenMult: number;
  zOrbBonusMult: number;
  xpMult: number;
  defBonus: number;
  kiDefBonus: number;
  strBonus: number;
  critBonus: number;
}

export function getBondBonuses(stats: Pick<PlayerStats, 'yoruBond' | 'bulmaBond' | 'gohanBond' | 'abelBond'>): BondPassiveBonuses {
  const yoru = Math.max(0, Math.min(10, stats.yoruBond ?? 0));
  const bulma = Math.max(0, Math.min(10, stats.bulmaBond ?? 0));
  const gohan = Math.max(0, Math.min(10, stats.gohanBond ?? 0));
  const abel = Math.max(0, Math.min(10, stats.abelBond ?? 0));
  return {
    hpBonus: yoru * 12,
    healMult: 1 + yoru * 0.04,
    kiRegenMult: 1 + bulma * 0.045,
    zOrbBonusMult: 1 + bulma * 0.05,
    xpMult: 1 + gohan * 0.045,
    defBonus: gohan * 2,
    kiDefBonus: gohan * 2,
    strBonus: abel * 3,
    critBonus: abel * 0.015,
  };
}

export interface TrainingChallengeDef {
  id: string;
  mapId: string;
  title: string;
  subtitle: string;
  npcName: string;
  spawnKind: 'training_dummy' | 'bubbles_trial' | 'dojo_challenger_1' | 'dojo_challenger_2' | 'forest_wolf';
  targetKills: number;
  timeLimitSec: number;
  rewardXp: number;
  rewardZeni: number;
  rewardZOrbs: number;
  rewardStatBonus?: { maxHp?: number; maxKi?: number; str?: number; def?: number; kiDef?: number; kiPow?: number; spd?: number };
  requireFlag?: string;
}

export const TRAINING_CHALLENGES: Record<string, TrainingChallengeDef> = {
  yoru_basics: {
    id: 'yoru_basics',
    mapId: 'yoru_home',
    title: 'Treino de Reflexos',
    subtitle: 'Quebre 2 bonecos antes do tempo acabar!',
    npcName: 'Yoru',
    spawnKind: 'training_dummy',
    targetKills: 2,
    timeLimitSec: 35,
    rewardXp: 90,
    rewardZeni: 75,
    rewardZOrbs: 45,
    rewardStatBonus: { maxHp: 10, str: 1 },
  },
  gohan_ki_drill: {
    id: 'gohan_ki_drill',
    mapId: 'lookout_training',
    title: 'Provação do Planalto',
    subtitle: 'Derrote 2 desafiantes para dominar defesa e esquiva!',
    npcName: 'Gohan',
    spawnKind: 'dojo_challenger_1',
    targetKills: 2,
    timeLimitSec: 65,
    rewardXp: 240,
    rewardZeni: 180,
    rewardZOrbs: 80,
    rewardStatBonus: { def: 2, kiDef: 2 },
    requireFlag: 'arc2_bulma_met',
  },
  bubbles_chase: {
    id: 'bubbles_chase',
    mapId: 'king_kai_planet',
    title: 'Caça ao Bubbles (10G)',
    subtitle: 'Alcance e vença Bubbles sob gravidade 10x!',
    npcName: 'Sr. Kaioh',
    spawnKind: 'bubbles_trial',
    targetKills: 2,
    timeLimitSec: 60,
    rewardXp: 420,
    rewardZeni: 260,
    rewardZOrbs: 120,
    rewardStatBonus: { spd: 2, maxKi: 15 },
    requireFlag: 'king_kai_met',
  },
};
