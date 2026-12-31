import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_ARCHETYPES, ITEMS } from './data/characters';
import { FAST_TRAVEL_NODES, WORLD_MAPS } from './data/maps';
import {
  canUpgradeSkillNode,
  computeSkillTreeBonuses,
  getBondBonuses,
  getSkillUpgradeCost,
  isTransformUnlocked,
  getUnlockedTransforms,
  MEAL_BUFFS,
  SKILL_TREE_NODES,
  TRAINING_CHALLENGES,
  TRANSFORM_ORDER,
  TRANSFORMATIONS,
} from './data/progression';
import { QUESTS } from './data/quests';
import { CUTSCENES, DIALOGUES } from './data/story';
import {
  computeBossDamageTaken,
  computeEffectiveStats,
  computeSaveChecksum,
  getBossAiTuning,
  getBossPhase,
  getStatUpgradePreview,
  grantXp,
  SAVE_VERSION,
  spendSkillPoint,
  STAT_CAPS,
  validateSaveData,
  xpForLevel,
} from './rules';
import { createInitialSave, DEFAULT_SETTINGS } from './save';
import type { PlayerStats } from './types';

function makeStats(level: number, overrides: Partial<PlayerStats> = {}): PlayerStats {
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
    skillPoints: 0,
    powerLevelNarrative: 180,
    zeni: 250,
    yoruBond: 0,
    bulmaBond: 0,
    gohanBond: 0,
    abelBond: 0,
  };
  for (let i = 1; i < level; i++) {
    stats = grantXp(stats, stats.xpToNext).stats;
  }
  return { ...stats, ...overrides };
}

test('boss damage phase-gate floor prevents skipping phases straight to 1 HP', () => {
  const maxHp = 2000;
  const hit1 = computeBossDamageTaken({
    rawDamage: 99999,
    currentHp: maxHp,
    maxHp,
    phase: 1,
    phases: 3,
    isSpecial: true,
    specialSpamCount: 0,
    isWindupArmor: false,
  });
  assert.ok(hit1.damage < maxHp, 'massive hit must be capped');
  assert.ok(hit1.newHp >= Math.ceil(maxHp * 0.66), 'must not break past phase 1 floor on first hit');

  const gateHit = computeBossDamageTaken({
    rawDamage: 50000,
    currentHp: 1330,
    maxHp,
    phase: 1,
    phases: 3,
    isSpecial: true,
    specialSpamCount: 0,
    isWindupArmor: false,
  });
  assert.equal(gateHit.newHp, Math.ceil(maxHp * 0.66));
  assert.equal(gateHit.gatedAtPhase, true);
});

test('consecutive special spam suffers diminishing returns and windup grants posture armor', () => {
  const baseParams = {
    rawDamage: 120,
    currentHp: 2000,
    maxHp: 2000,
    phase: 1,
    phases: 3,
    isSpecial: true,
    isWindupArmor: false,
  };
  const first = computeBossDamageTaken({ ...baseParams, specialSpamCount: 0 });
  const second = computeBossDamageTaken({ ...baseParams, specialSpamCount: 1 });
  const fourth = computeBossDamageTaken({ ...baseParams, specialSpamCount: 3 });
  assert.ok(second.spamPenalty < first.spamPenalty, `expected spam decay: ${second.spamPenalty} < ${first.spamPenalty}`);
  assert.ok(fourth.spamPenalty < second.spamPenalty, `expected continued decay: ${fourth.spamPenalty} < ${second.spamPenalty}`);
  assert.ok(fourth.damage < first.damage);

  const windup = computeBossDamageTaken({ ...baseParams, specialSpamCount: 0, isWindupArmor: true });
  assert.ok(windup.damage < first.damage, 'boss windup posture armor should reduce incoming damage');
});

test('boss combat simulation verifies 3-special burst never defeats any boss', () => {
  const bossEntries = Object.values(ENEMY_ARCHETYPES).filter((e) => e.isBoss);
  assert.ok(bossEntries.length >= 10, 'expected campaign bosses');

  for (const boss of bossEntries) {
    let hp = boss.maxHp;
    const phases = boss.phases ?? 1;
    for (let s = 0; s < 3; s++) {
      const phase = getBossPhase(hp, boss.maxHp, phases);
      const res = computeBossDamageTaken({
        rawDamage: 50000,
        currentHp: hp,
        maxHp: boss.maxHp,
        phase,
        phases,
        isSpecial: true,
        specialSpamCount: s,
        isWindupArmor: false,
      });
      hp = res.newHp;
    }
    assert.ok(hp > 0, `${boss.name} (${boss.kind}) must survive 3 consecutive specials (remaining=${hp}/${boss.maxHp})`);

    let simHp = boss.maxHp;
    let hits = 0;
    while (simHp > 0 && hits < 200) {
      const isSpecial = hits % 3 === 0;
      const phase = getBossPhase(simHp, boss.maxHp, phases);
      const res = computeBossDamageTaken({
        rawDamage: isSpecial ? 950 : 280,
        currentHp: simHp,
        maxHp: boss.maxHp,
        phase,
        phases,
        isSpecial,
        specialSpamCount: isSpecial ? 1 : 0,
        isWindupArmor: false,
      });
      simHp = res.newHp;
      hits++;
    }
    const minExpectedHits = phases >= 3 ? 12 : phases === 2 ? 9 : 4;
    assert.ok(
      hits >= minExpectedHits,
      `${boss.name} defeated too fast in ${hits} hits (expected >= ${minExpectedHits})`
    );
    assert.equal(getBossPhase(boss.maxHp, boss.maxHp, phases), 1);
    assert.equal(getBossPhase(1, boss.maxHp, phases), phases);
  }
});

test('difficulty AI tuning scales telegraph, cooldown, guard chance, and barrage count', () => {
  const story = getBossAiTuning('story');
  const balanced = getBossAiTuning('balanced');
  const saiyan = getBossAiTuning('saiyan');
  assert.ok(story.telegraphMult > balanced.telegraphMult);
  assert.ok(balanced.telegraphMult > saiyan.telegraphMult);
  assert.ok(story.cooldownMult > saiyan.cooldownMult);
  assert.ok(saiyan.guardChance > balanced.guardChance);
  assert.ok(saiyan.extraBarrageShots >= 1);
});

test('attribute previews, kiDef scaling, and stat caps work cleanly', () => {
  const stats = makeStats(1, { skillPoints: 3 });
  const prev = getStatUpgradePreview(stats, 'kiDef');
  assert.equal(prev.current, 9);
  assert.equal(prev.nextValue, 12);
  assert.equal(prev.delta, 3);
  assert.equal(prev.atCap, false);

  const upgraded = spendSkillPoint(stats, 'kiDef');
  assert.ok(upgraded !== null);
  assert.equal(upgraded.kiDef, 12);
  assert.equal(upgraded.skillPoints, 2);

  const eff = computeEffectiveStats(
    upgraded,
    { uniform: null, wrist: null, charm: null },
    () => ({ str: 0, def: 0, ki: 0, spd: 0, hp: 0 }),
    false
  );
  assert.equal(eff.kiDef, 12);

  const cappedStats = makeStats(1, { kiDef: STAT_CAPS.kiDef, skillPoints: 2 });
  const cappedAttempt = spendSkillPoint(cappedStats, 'kiDef');
  assert.equal(cappedAttempt, null, 'must return null and refuse upgrade when attribute is capped');
});

test('skill tree upgrades, meal buffs, and bond passives behave correctly', () => {
  const node = SKILL_TREE_NODES.find((n) => n.id === 'heavy_knuckles')!;
  assert.ok(node);
  const cost0 = getSkillUpgradeCost(node, 0);
  const checkDenied = canUpgradeSkillNode(node, {}, cost0 - 1, 1, {});
  assert.equal(checkDenied.ok, false);

  const checkAllowed = canUpgradeSkillNode(node, {}, cost0, 1, {});
  assert.equal(checkAllowed.ok, true);

  const bonuses = computeSkillTreeBonuses({ heavy_knuckles: 3, ki_economy: 2, agile_step: 2 });
  assert.ok(bonuses.meleeMult > 1.15);
  assert.ok(bonuses.kiCostMult < 1.0);
  assert.ok(bonuses.kiRegenMult > 1.0);

  for (const meal of Object.values(MEAL_BUFFS)) {
    assert.ok(ITEMS[meal.id], `meal ${meal.id} must exist in ITEMS`);
    assert.ok(meal.durationSec >= 60);
  }

  const bonds = getBondBonuses({ yoruBond: 4, bulmaBond: 4, gohanBond: 4, abelBond: 4 });
  assert.ok(bonds.hpBonus > 0 && bonds.healMult > 1);
  assert.ok(bonds.kiRegenMult > 1 && bonds.zOrbBonusMult > 1);
  assert.ok(bonds.xpMult > 1 && bonds.defBonus > 0);
  assert.ok(bonds.strBonus > 0 && bonds.critBonus > 0);
});

test('legacy save migration fills new RPG fields safely', () => {
  const legacy = createInitialSave({ ...DEFAULT_SETTINGS });
  delete (legacy as unknown as Record<string, unknown>).zOrbs;
  delete (legacy as unknown as Record<string, unknown>).skillLevels;
  delete (legacy as unknown as Record<string, unknown>).activeMealBuff;
  delete (legacy as unknown as Record<string, unknown>).trainingCompleted;
  delete (legacy.stats as unknown as Record<string, unknown>).kiDef;
  legacy.checksum = computeSaveChecksum(legacy);

  const migrated = validateSaveData(legacy);
  assert.ok(migrated !== null);
  assert.equal(migrated.version, SAVE_VERSION);
  assert.ok(typeof migrated.zOrbs === 'number' && migrated.zOrbs >= 0);
  assert.deepEqual(migrated.skillLevels, {});
  assert.equal(migrated.activeMealBuff, null);
  assert.deepEqual(migrated.trainingCompleted, []);
  assert.ok((migrated.stats.kiDef ?? 0) > 0);
});

test('fixed cutscenes include required props and holdPose for fallen actors', () => {
  const bulmaMeet = CUTSCENES.cs_child_bulma_meet;
  assert.ok(bulmaMeet, 'cs_child_bulma_meet must exist');
  const hasCar = bulmaMeet.actions.some((a) => a.type === 'prop' && a.kind === 'capsule_car' && !a.remove);
  const spawnsBoulder = bulmaMeet.actions.some((a) => a.type === 'prop' && a.kind === 'road_boulder' && !a.remove);
  const removesBoulder = bulmaMeet.actions.some((a) => a.type === 'prop' && a.kind === 'road_boulder' && a.remove);
  assert.ok(hasCar, 'cs_child_bulma_meet must spawn capsule_car');
  assert.ok(spawnsBoulder && removesBoulder, 'cs_child_bulma_meet must spawn and remove road_boulder on impact');

  const abelDeath = CUTSCENES.cs_namek_abel_death;
  assert.ok(abelDeath, 'cs_namek_abel_death must exist');
  const sleepHold = abelDeath.actions.some(
    (a) => a.type === 'anim' && a.actor === 'cs_ab_d' && a.anim === 'sleep' && a.holdPose === true
  );
  assert.ok(sleepHold, 'cs_namek_abel_death must keep Abel lying flat with holdPose: true');
});

test('expanded maps, portals, quests, and training challenges have valid references', () => {
  for (const mapId of ['namek_lake_grove', 'namek_outpost', 'namek_canyon']) {
    const map = WORLD_MAPS[mapId];
    assert.ok(map, `missing new Namek map: ${mapId}`);
    assert.ok(FAST_TRAVEL_NODES.some((n) => n.mapId === mapId), `${mapId} must be registered in FAST_TRAVEL_NODES`);
  }

  for (const map of Object.values(WORLD_MAPS)) {
    for (const portal of map.portals) {
      assert.ok(WORLD_MAPS[portal.targetMap], `portal ${portal.id} targets missing map ${portal.targetMap}`);
    }
    for (const chest of map.chests) {
      if (chest.itemId) {
        assert.ok(ITEMS[chest.itemId], `chest ${chest.id} grants missing item ${chest.itemId}`);
      }
    }
  }

  for (const quest of QUESTS) {
    if (quest.targetMap) {
      assert.ok(WORLD_MAPS[quest.targetMap], `quest ${quest.id} references missing map ${quest.targetMap}`);
    }
    if (quest.rewardItem) {
      assert.ok(ITEMS[quest.rewardItem], `quest ${quest.id} rewards missing item ${quest.rewardItem}`);
    }
  }

  for (const tc of Object.values(TRAINING_CHALLENGES)) {
    assert.ok(ENEMY_ARCHETYPES[tc.spawnKind], `training ${tc.id} uses missing enemy ${tc.spawnKind}`);
  }

  const yoruChoices = DIALOGUES.yoru_home({ prologue_talked_yoru: true, child_meal_seen: true }, {})[0].choices ?? [];
  for (const c of yoruChoices) {
    if (c.trainingChallenge) {
      assert.ok(TRAINING_CHALLENGES[c.trainingChallenge], `invalid trainingChallenge ${c.trainingChallenge}`);
    }
  }
  const gohanChoices = DIALOGUES.gohan_training({ arc2_done: true }, {})[0].choices ?? [];
  for (const c of gohanChoices) {
    if (c.trainingChallenge) {
      assert.ok(TRAINING_CHALLENGES[c.trainingChallenge], `invalid trainingChallenge ${c.trainingChallenge}`);
    }
    if (c.startCutscene) {
      assert.ok(CUTSCENES[c.startCutscene], `invalid startCutscene ${c.startCutscene}`);
    }
  }
});

test('side quests & NPC availability: gohan_lt stays accessible and Namek chests use dedicated completion flags', () => {
  const gohanNpc = WORLD_MAPS.lookout_training.npcs.find((n) => n.id === 'gohan_lt');
  assert.ok(gohanNpc, 'gohan_lt NPC must exist in lookout_training');
  assert.equal(gohanNpc.hiddenWhenFlag, undefined, 'gohan_lt must not be permanently hidden by hiddenWhenFlag');

  const gokuBf = WORLD_MAPS.bamboo_forest.npcs.find((n) => n.id === 'goku_child_bf');
  assert.ok(gokuBf, 'goku_child_bf NPC must exist in bamboo_forest');
  assert.equal(gokuBf.hiddenWhenFlag, undefined, 'goku_child_bf must not be permanently hidden by hiddenWhenFlag');

  const chestQuestMap: Record<string, string> = {
    s_namek_lake_cache: 'namek_lake_chest_opened',
    s_namek_outpost_raid: 'namek_outpost_chest_opened',
    s_namek_canyon_explore: 'namek_canyon_chest_opened',
  };
  for (const [qId, flag] of Object.entries(chestQuestMap)) {
    const q = QUESTS.find((item) => item.id === qId);
    assert.ok(q, `missing Namek quest ${qId}`);
    assert.equal(q.completedWhenFlag, flag, `${qId} must complete on ${flag}`);
  }

  for (const mapId of ['briefs_home', 'south_plains_arc3', 'cell_games_arena']) {
    assert.ok(WORLD_MAPS[mapId], `missing Arc 3 map ${mapId}`);
    assert.ok(FAST_TRAVEL_NODES.some((n) => n.mapId === mapId), `${mapId} must be in FAST_TRAVEL_NODES`);
  }
});

test('independent boss phase HP bars refill cleanly and drain full bar to 0 without skipping phases', () => {
  const bosses = Object.values(ENEMY_ARCHETYPES).filter((e) => e.isBoss);
  for (const b of bosses) {
    assert.ok(
      Array.isArray(b.phaseHpBars) && b.phaseHpBars.length === (b.phases ?? 1),
      `boss ${b.kind} must define independent full phaseHpBars matching phases`
    );
    for (const bar of b.phaseHpBars!) {
      assert.ok(bar > 0, `boss ${b.kind} phaseHpBar must be positive`);
    }
  }

  // Drain a single independent phase bar completely to 0
  let hp = 1200;
  let hits = 0;
  while (hp > 0 && hits < 30) {
    const res = computeBossDamageTaken({
      rawDamage: 900,
      currentHp: hp,
      maxHp: 1200,
      phase: 1,
      phases: 3,
      isSpecial: true,
      specialSpamCount: 0,
      isWindupArmor: false,
      independentPhaseBars: true,
    });
    assert.ok(res.newHp >= 0);
    hp = res.newHp;
    hits++;
  }
  assert.equal(hp, 0, 'independent phase bar must reach 0 cleanly');
  assert.ok(hits >= 3, 'single burst must not one-shot an entire phase bar');
});

test('transformation selection preserves Ikari after LSSJ unlock, stays decoupled from special, and migrates saves', () => {
  assert.equal(TRANSFORM_ORDER.length, 10);
  for (const id of TRANSFORM_ORDER) {
    assert.ok(TRANSFORMATIONS[id], `missing transformation definition ${id}`);
  }

  const stateWithLssj = {
    flags: { ikari_unlocked: true, lssj_unlocked: true, kaioken_mastered: true },
    maxKaiokenUnlocked: 10 as const,
    lssjUnlocked: true,
    lssjFpUnlocked: false,
    lssj2Unlocked: false,
    abelLssjUnlocked: false,
    abelLssj2Unlocked: false,
    playableCharacter: 'liam' as const,
  };
  assert.equal(isTransformUnlocked('ikari', stateWithLssj), true, 'Ikari must stay unlocked after LSSJ');
  assert.equal(isTransformUnlocked('kaioken', stateWithLssj), true);
  assert.equal(isTransformUnlocked('lssj', stateWithLssj), true);
  assert.equal(isTransformUnlocked('lssj_fp', stateWithLssj), false);
  const unlocked = getUnlockedTransforms(stateWithLssj);
  assert.deepEqual(unlocked, ['base', 'ikari', 'kaioken', 'lssj']);

  // Verify legacy save migration adds equippedTransform & Arc 3 fields while preserving equippedSpecial
  const legacy = createInitialSave({ ...DEFAULT_SETTINGS });
  legacy.equippedSpecial = 'tempest_blast';
  delete (legacy as unknown as Record<string, unknown>).equippedTransform;
  delete (legacy as unknown as Record<string, unknown>).lssjFpUnlocked;
  delete (legacy as unknown as Record<string, unknown>).lssj2Unlocked;
  delete (legacy as unknown as Record<string, unknown>).abelLssjUnlocked;
  delete (legacy as unknown as Record<string, unknown>).abelLssj2Unlocked;
  legacy.checksum = computeSaveChecksum(legacy);

  const migrated = validateSaveData(legacy);
  assert.ok(migrated !== null);
  assert.equal(migrated.equippedTransform, 'base');
  assert.equal(migrated.equippedSpecial, 'tempest_blast', 'equippedSpecial must remain independent');
  assert.equal(migrated.lssjFpUnlocked, false);
  assert.equal(migrated.lssj2Unlocked, false);
  assert.equal(migrated.abelLssjUnlocked, false);
  assert.equal(migrated.abelLssj2Unlocked, false);
});
