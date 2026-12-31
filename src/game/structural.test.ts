import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_ARCHETYPES } from './data/characters';
import { FAST_TRAVEL_NODES, WORLD_MAPS } from './data/maps';
import { QUESTS } from './data/quests';
import { CUTSCENES } from './data/story';
import {
  calculateDamage,
  computeEffectiveStats,
  getBaseCharacterFamily,
  grantXp,
  LSSJ_MULTIPLIERS,
  spendSkillPoint,
  xpForLevel,
  type UpgradableAttr,
} from './rules';
import { TIMELINE_EVENTS, validateTimelineOrder, getCurrentPeriod } from './timeline';
import type { PlayerStats } from './types';

function makeLevelBuild(level: number, spend?: Array<{ attr: UpgradableAttr; count: number }>): PlayerStats {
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
    yoruBond: 0,
    bulmaBond: 0,
    gohanBond: 0,
    abelBond: 0,
  };
  for (let i = 1; i < level; i++) {
    stats = grantXp(stats, stats.xpToNext).stats;
  }
  if (spend) {
    for (const s of spend) {
      for (let i = 0; i < s.count; i++) {
        const next = spendSkillPoint(stats, s.attr);
        if (!next) break;
        stats = next;
      }
    }
  }
  return stats;
}

test('centralized timeline enforces strict order and Android 19/20 -> 17/18/16 -> Cell chronology', () => {
  const result = validateTimelineOrder();
  assert.equal(result.ok, true, `timeline validation failed: ${result.errors.join('; ')}`);
  assert.ok(TIMELINE_EVENTS.length >= 16);

  // Verify actual cutscene chaining matches the timeline
  assert.equal(CUTSCENES.cs_arc3_13_quiet_trust.onCompleteCutscene, 'cs_arc3_13b_android_omen');
  assert.equal(CUTSCENES.cs_arc3_13b_android_omen.onCompleteCutscene, 'cs_arc3_16_androids_19_20_arrive');
  const sp = WORLD_MAPS.south_plains_arc3;
  const a19 = sp.spawns.find((s) => s.id === 'boss_android_19');
  const a20 = sp.spawns.find((s) => s.id === 'boss_android_20');
  const a17 = sp.spawns.find((s) => s.id === 'boss_android_17_spar');
  assert.equal(a19?.onDefeatCutscene, 'cs_arc3_17_abel_pushed_back');
  assert.equal(CUTSCENES.cs_arc3_17_abel_pushed_back.onCompleteCutscene, 'cs_arc3_18_abel_lssj_awaken');
  assert.equal(a20?.onDefeatCutscene, 'cs_arc3_18b_gero_retreat_wake_17_18');
  assert.equal(CUTSCENES.cs_arc3_18b_gero_retreat_wake_17_18.onCompleteCutscene, 'cs_arc3_14_android_17_challenge');
  assert.equal(a17?.onDefeatCutscene, 'cs_arc3_15_android_17_respect');
  assert.equal(CUTSCENES.cs_arc3_15_android_17_respect.onCompleteCutscene, 'cs_arc3_20_cell_announcement');

  // Verify Cell portal & trigger are gated behind Android 17 spar completion
  const toCellPortal = sp.portals.find((p) => p.id === 'sp_to_cell');
  assert.equal(toCellPortal?.requiredFlag, 'arc3_hana_vs_17_done');
  const cellTrig = WORLD_MAPS.cell_games_arena.storyTriggers?.find((t) => t.id === 'trig_cell_arrive');
  assert.equal(cellTrig?.requiredFlag, 'arc3_hana_vs_17_done');

  // Verify quest ordering in quests.ts
  const idx1920 = QUESTS.findIndex((q) => q.id === 'm_arc3_androids_19_20');
  const idx17 = QUESTS.findIndex((q) => q.id === 'm_arc3_hana_17');
  const idxCell = QUESTS.findIndex((q) => q.id === 'm_arc3_cell_round1');
  assert.ok(idx1920 > 0 && idx17 > idx1920 && idxCell > idx17, 'main Arc 3 quests must follow 19/20 -> 17 -> Cell');

  // Period detection
  assert.equal(getCurrentPeriod({}), 'origin');
  assert.equal(getCurrentPeriod({ origin_done: true }), 'childhood');
  assert.equal(getCurrentPeriod({ arc5_done: true }), 'otherworld');
  assert.equal(getCurrentPeriod({ arc3_android19_start: true }), 'arc3_androids');
  assert.equal(getCurrentPeriod({ arc3_hana_vs_17_done: true }), 'arc3_cell_games');
});

test('playable Snake Way connects aftermath to King Kai planet', () => {
  assert.equal(CUTSCENES.cs_aftermath_wish_plan.onCompleteCutscene, 'cs_snake_way_start');
  assert.ok(WORLD_MAPS.snake_way_map, 'snake_way_map must exist');
  assert.ok(FAST_TRAVEL_NODES.some((n) => n.mapId === 'snake_way_map'), 'snake_way_map must be in FAST_TRAVEL_NODES');
  const portal = WORLD_MAPS.snake_way_map.portals.find((p) => p.targetMap === 'king_kai_planet');
  assert.ok(portal, 'snake_way_map must lead to king_kai_planet');
  assert.equal(portal.requiredFlag, 'snake_way_cleared');
});

test('all quests target valid maps and NPCs including s_herbs, s_radar, and s_year_z_group_drill', () => {
  for (const q of QUESTS) {
    if (q.targetMap) {
      assert.ok(WORLD_MAPS[q.targetMap], `quest ${q.id} targets missing map ${q.targetMap}`);
    }
    if (q.targetMap && q.targetNpc) {
      const m = WORLD_MAPS[q.targetMap];
      assert.ok(
        m.npcs.some((n) => n.id === q.targetNpc),
        `quest ${q.id} targets missing NPC ${q.targetNpc} on ${q.targetMap}`
      );
    }
  }
  const drill = QUESTS.find((q) => q.id === 's_year_z_group_drill');
  assert.equal(drill?.locationName, 'Planalto de Treinamento');
  const herbs = QUESTS.find((q) => q.id === 's_herbs');
  assert.equal(herbs?.targetMap, 'yoru_home');
  const radar = QUESTS.find((q) => q.id === 's_radar');
  assert.equal(radar?.targetMap, 'west_city_outskirts');
});

test('character family deduplication maps all character variants cleanly', () => {
  assert.equal(getBaseCharacterFamily('abel'), 'abel');
  assert.equal(getBaseCharacterFamily('abel_lssj'), 'abel');
  assert.equal(getBaseCharacterFamily('abel_lssj2'), 'abel');
  assert.equal(getBaseCharacterFamily('liam_child'), 'liam');
  assert.equal(getBaseCharacterFamily('liam_teen'), 'liam');
  assert.equal(getBaseCharacterFamily('liam_ikari'), 'liam');
  assert.equal(getBaseCharacterFamily('liam_lssj2'), 'liam');
  assert.equal(getBaseCharacterFamily('yoru_holding_baby'), 'yoru');
  assert.equal(getBaseCharacterFamily('bulma_teen'), 'bulma');
  assert.equal(getBaseCharacterFamily('trunks_future'), 'trunks');
  assert.equal(getBaseCharacterFamily('trunks_kid'), 'trunks');
  assert.equal(getBaseCharacterFamily('cell_perfect'), 'cell');
  assert.equal(getBaseCharacterFamily('hana'), 'hana');
});

test('no cutscene contains empty or whitespace-only dialogue lines', () => {
  for (const cs of Object.values(CUTSCENES)) {
    for (const a of cs.actions) {
      if (a.type === 'dialogue') {
        assert.ok(a.text && a.text.trim().length > 0, `empty dialogue found in ${cs.id}`);
      }
    }
  }
});

test('comparative equal-level combat against Vegeta Oozaru rewards stat allocation', () => {
  const ape = ENEMY_ARCHETYPES.great_ape_vegeta_boss;
  const uninvested = makeLevelBuild(12);
  const balancedBuild = makeLevelBuild(12, [
    { attr: 'str', count: 8 },
    { attr: 'def', count: 6 },
    { attr: 'hp', count: 6 },
    { attr: 'kiPow', count: 4 },
  ]);

  const uninvDmg = calculateDamage({
    attackerPower: uninvested.str,
    defenderDefense: ape.defense,
    multiplier: 1.0,
  });
  const balDmg = calculateDamage({
    attackerPower: balancedBuild.str,
    defenderDefense: ape.defense,
    multiplier: 1.0,
  });
  assert.ok(balDmg > uninvDmg * 1.9, `invested build dmg (${balDmg}) must far exceed uninvested (${uninvDmg})`);

  const uninvTaken = calculateDamage({
    attackerPower: ape.damage,
    defenderDefense: uninvested.def,
    multiplier: 1.0,
    defenseFactor: 0.58,
  });
  const balTaken = calculateDamage({
    attackerPower: ape.damage,
    defenderDefense: balancedBuild.def,
    multiplier: 1.0,
    defenseFactor: 0.58,
  });
  const uninvHits = Math.ceil(uninvested.maxHp / uninvTaken);
  const balHits = Math.ceil(balancedBuild.maxHp / balTaken);
  assert.ok(balHits >= uninvHits + 2, `invested build survivability (${balHits} hits) must beat uninvested (${uninvHits} hits)`);

  // Verify LSSJ multipliers were moderated below old 3.1x base
  assert.ok(LSSJ_MULTIPLIERS.str <= 2.5, 'LSSJ STR multiplier should remain moderated');
  const effUninv = computeEffectiveStats(
    uninvested,
    { uniform: null, wrist: null, charm: null },
    () => ({ str: 0, def: 0, ki: 0, spd: 0, hp: 0 }),
    false
  );
  assert.equal(effUninv.str, uninvested.str);
});
