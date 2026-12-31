import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_ARCHETYPES, ITEMS } from './data/characters';
import { WORLD_MAPS } from './data/maps';
import { QUESTS } from './data/quests';
import { CUTSCENES, DIALOGUES } from './data/story';
import {
  calculateDamage,
  computeAttackRecoveryMult,
  computeBlockMitigation,
  computeDashCooldownMult,
  computeGuardBreakBonus,
  computeKiEfficiencyMult,
  computeStrComboBonus,
  computeStrCritBonus,
  computeTransformDrainMult,
  grantXp,
  spendSkillPoint,
  xpForLevel,
  type UpgradableAttr,
} from './rules';
import type { PlayerStats } from './types';

function makeLevelStats(level: number, spend?: { attr: UpgradableAttr; count: number }): PlayerStats {
  let stats: PlayerStats = {
    level: 1,
    xp: 0,
    xpToNext: xpForLevel(1),
    hp: 160,
    maxHp: 160,
    ki: 100,
    maxKi: 100,
    str: 18,
    def: 10,
    kiDef: 9,
    kiPow: 16,
    spd: 12,
    skillPoints: 2,
    powerLevelNarrative: 180,
    zeni: 250,
    bulmaBond: 0,
    gohanBond: 0,
    abelBond: 0,
  };
  for (let i = 1; i < level; i++) {
    stats = grantXp(stats, stats.xpToNext).stats;
  }
  if (spend) {
    for (let i = 0; i < spend.count; i++) {
      const next = spendSkillPoint(stats, spend.attr);
      if (!next) break;
      stats = next;
    }
  }
  return stats;
}

test('comparative attribute builds produce measurable combat differences at equal level', () => {
  const base = makeLevelStats(10);
  const strBuild = makeLevelStats(10, { attr: 'str', count: 16 });
  const vitBuild = makeLevelStats(10, { attr: 'hp', count: 16 });
  const kiBuild = makeLevelStats(10, { attr: 'kiPow', count: 16 });
  const spdBuild = makeLevelStats(10, { attr: 'spd', count: 16 });
  const defBuild = makeLevelStats(10, { attr: 'def', count: 16 });
  const kiDefBuild = makeLevelStats(10, { attr: 'kiDef', count: 16 });

  const boss = ENEMY_ARCHETYPES.nappa_boss;

  // STR build: noticeably higher melee combo-3 damage, crit chance & guard-break bonus
  const baseCombo3 = calculateDamage({
    attackerPower: base.str,
    defenderDefense: boss.defense,
    multiplier: computeStrComboBonus(base.str, 3),
    comboStep: 3,
  });
  const strCombo3 = calculateDamage({
    attackerPower: strBuild.str,
    defenderDefense: boss.defense,
    multiplier: computeStrComboBonus(strBuild.str, 3),
    comboStep: 3,
  });
  assert.ok(strCombo3 > baseCombo3 * 1.8, `STR build (${strCombo3}) must heavily outperform base (${baseCombo3})`);
  assert.ok(computeStrCritBonus(strBuild.str) > computeStrCritBonus(base.str));
  assert.ok(computeGuardBreakBonus(strBuild.str) > computeGuardBreakBonus(base.str));

  // VIT build: markedly more max HP -> survives more boss hits
  const baseHit = calculateDamage({
    attackerPower: boss.damage,
    defenderDefense: base.def,
    multiplier: 1.0,
    defenseFactor: 0.58,
  });
  const baseHitsToKo = Math.ceil(base.maxHp / baseHit);
  const vitHitsToKo = Math.ceil(vitBuild.maxHp / baseHit);
  assert.ok(vitBuild.maxHp > base.maxHp + 400);
  assert.ok(vitHitsToKo > baseHitsToKo + 5, `VIT build (${vitHitsToKo} hits) must survive far longer than base (${baseHitsToKo} hits)`);

  // Ki build: lower special cost, slower transform drain, higher special output
  const baseKiEff = computeKiEfficiencyMult(base.kiPow, base.maxKi);
  const kiBuildEff = computeKiEfficiencyMult(kiBuild.kiPow, kiBuild.maxKi);
  assert.ok(kiBuildEff < baseKiEff, `Ki build efficiency (${kiBuildEff}) must beat base (${baseKiEff})`);
  assert.ok(computeTransformDrainMult(kiBuild.kiPow) < computeTransformDrainMult(base.kiPow));
  assert.ok(kiBuild.kiPow > base.kiPow + 55);

  // SPD build: noticeably faster attack recovery and shorter dodge/dash cooldown
  assert.ok(computeAttackRecoveryMult(spdBuild.spd) < computeAttackRecoveryMult(base.spd) - 0.14);
  assert.ok(computeDashCooldownMult(spdBuild.spd) < computeDashCooldownMult(base.spd) - 0.15);

  // DEF & kiDef builds: sharply lower incoming damage & better guard mitigation (never invulnerable)
  const defHit = calculateDamage({
    attackerPower: boss.damage,
    defenderDefense: defBuild.def,
    multiplier: 1.0,
    defenseFactor: 0.58,
  });
  assert.ok(defHit < baseHit * 0.6, `DEF build (${defHit}) must markedly reduce physical damage vs base (${baseHit})`);
  const blockRatio = computeBlockMitigation(defBuild.def);
  assert.ok(blockRatio >= 0.11, 'blocking must never make the player invulnerable');
  assert.ok(blockRatio < computeBlockMitigation(base.def), 'DEF must improve block mitigation');

  const baseKiTaken = calculateDamage({
    attackerPower: boss.damage,
    defenderDefense: base.kiDef ?? base.def,
    multiplier: 1.0,
    defenseFactor: 0.58,
  });
  const kiDefTaken = calculateDamage({
    attackerPower: boss.damage,
    defenderDefense: kiDefBuild.kiDef ?? kiDefBuild.def,
    multiplier: 1.0,
    defenseFactor: 0.58,
  });
  assert.ok(kiDefTaken < baseKiTaken * 0.6, 'kiDef build must markedly reduce incoming Ki damage');
});

test('all 12 new expanded side quests, cutscenes, NPCs, and rewards are valid and cleanly cleaned up', () => {
  const newQuestSpecs: Array<{ questId: string; cutsceneId: string; npcId: string }> = [
    { questId: 's_child_village_errand', cutsceneId: 'cs_side_child_errand', npcId: 'yoru_home_npc' },
    { questId: 's_child_first_ki', cutsceneId: 'cs_side_child_first_ki', npcId: 'yoru_home_npc' },
    { questId: 's_teen_bulma_capsule', cutsceneId: 'cs_side_teen_bulma_capsule', npcId: 'bulma_teen_mt' },
    { questId: 's_tourney_abel_echo', cutsceneId: 'cs_side_tourney_abel_echo', npcId: 'abel_tg' },
    { questId: 's_saiyan_kuririn_strategy', cutsceneId: 'cs_side_saiyan_kuririn', npcId: 'kuririn_wb' },
    { questId: 's_year_piccolo_watch', cutsceneId: 'cs_side_year_piccolo_watch', npcId: 'piccolo_wb' },
    { questId: 's_year_z_group_drill', cutsceneId: 'cs_side_year_z_drill', npcId: 'gohan_lt' },
    { questId: 's_namek_dende_healing', cutsceneId: 'cs_side_namek_dende', npcId: 'dende_nv' },
    { questId: 's_namek_bulma_beacon', cutsceneId: 'cs_side_namek_bulma_beacon', npcId: 'bulma_nl' },
    { questId: 's_arc3_hana_garden', cutsceneId: 'cs_side_arc3_hana_garden', npcId: 'hana_bh' },
    { questId: 's_arc3_abel_trunks_spar', cutsceneId: 'cs_side_arc3_abel_trunks', npcId: 'abel_bh' },
    { questId: 's_arc3_cell_10days_calm', cutsceneId: 'cs_side_arc3_cell_10days', npcId: 'bulma_bh' },
  ];

  const allNpcIds = new Set<string>();
  for (const map of Object.values(WORLD_MAPS)) {
    for (const npc of map.npcs) allNpcIds.add(npc.id);
  }

  for (const { questId, cutsceneId, npcId } of newQuestSpecs) {
    const q = QUESTS.find((x) => x.id === questId);
    assert.ok(q, `missing expanded quest ${questId}`);
    assert.ok(allNpcIds.has(npcId), `missing NPC ${npcId} for ${questId}`);
    if (q.rewardItem) {
      assert.ok(ITEMS[q.rewardItem], `missing reward item ${q.rewardItem} for ${questId}`);
    }

    const cs = CUTSCENES[cutsceneId];
    assert.ok(cs, `missing cutscene ${cutsceneId}`);
    assert.equal(cs.onCompleteFlag, q.completedWhenFlag, `${cutsceneId} flag mismatch`);
    assert.ok(cs.actions.length > 5, `${cutsceneId} must have > 5 actions`);

    const spawned = new Set<string>();
    const removed = new Set<string>();
    for (const a of cs.actions) {
      if (a.type === 'spawn') spawned.add(a.actor);
      if (a.type === 'remove') removed.add(a.actor);
    }
    for (const actor of spawned) {
      assert.ok(removed.has(actor), `${cutsceneId} spawned ${actor} without removing it`);
    }
  }

  // Ensure DialogueContext continuity remains intact for playable Abel / Hana
  const yoruAbel = DIALOGUES.yoru_home({}, {}, {
    arc: 'arc3_nova_geracao',
    lifeStage: 'adult',
    playableCharacter: 'abel',
    datingBulma: false,
    liamDead: false,
  });
  assert.ok(yoruAbel[0].text.includes('Abel') && !yoruAbel[0].text.includes('Liam'));
  const bulmaHana = DIALOGUES.arc3_bulma_home({}, {}, {
    arc: 'arc3_nova_geracao',
    lifeStage: 'adult',
    playableCharacter: 'hana',
    datingBulma: false,
    liamDead: false,
  });
  assert.ok(bulmaHana[0].text.includes('Hana'));
});
