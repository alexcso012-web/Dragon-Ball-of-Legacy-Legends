import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_ARCHETYPES, ITEMS, SKILLS } from './data/characters';
import { WORLD_MAPS } from './data/maps';
import { QUESTS } from './data/quests';
import { CUTSCENES, DIALOGUES } from './data/story';
import { NAMEK_CUTSCENES } from './data/storyNamek';
import { ARC3_CUTSCENES } from './data/storyArc3';
import {
  calculateDamage,
  computeSaveChecksum,
  getAbelZenkaiStats,
  getDifficultyMultiplier,
  getKaiokenProfile,
  getNextKaiokenTier,
  KAIOKEN_TIERS,
  validateSaveData,
} from './rules';
import {
  canSpawnRespawn,
  findNextPortalToMap,
  getRespawnCooldownSec,
  getSpawnLifecycleStatus,
  makeSpawnKey,
  markSpawnAlive,
  markSpawnDefeated,
  MAX_ACTIVE_ENEMIES_PER_MAP,
  releaseStaleAliveSpawns,
  sanitizeSpawnRegistry,
  shouldSpawnEnemy,
  tickRespawnTimers,
} from './spawns';
import type { MapEnemySpawn, SpawnRecord } from './types';

test('enemy spawn lifecycle enforces respawn cooldowns and permanent defeat for non-respawners and bosses', () => {
  const wolf: MapEnemySpawn = {
    id: 'w1',
    kind: 'forest_wolf',
    x: 100,
    y: 100,
    respawns: true,
    respawnCooldownSec: 50,
  };
  const boss: MapEnemySpawn = {
    id: 'boss_raditz',
    kind: 'raditz_boss',
    x: 200,
    y: 200,
    isBoss: true,
    respawns: false,
    bossTriggerFlag: 'raditz_battle',
    onDefeatFlag: 'raditz_defeated',
  };
  const dummy: MapEnemySpawn = {
    id: 'd1',
    kind: 'training_dummy',
    x: 50,
    y: 50,
    respawns: true,
    respawnCooldownSec: 12,
  };

  assert.equal(canSpawnRespawn(wolf), true);
  assert.equal(canSpawnRespawn(boss), false);
  assert.equal(getRespawnCooldownSec(dummy), 12);

  let reg: Record<string, SpawnRecord> = {};
  const flags: Record<string, boolean> = { raditz_battle: true };
  const active = new Set<string>();

  // Eligible initially
  assert.equal(shouldSpawnEnemy(wolf, 'forest_trail', reg, flags, active, 10), true);
  reg = markSpawnAlive(reg, 'forest_trail', wolf.id, 10);
  active.add(makeSpawnKey('forest_trail', wolf.id));
  assert.equal(shouldSpawnEnemy(wolf, 'forest_trail', reg, flags, active, 11), false);

  // Simulate KO: active still contains fading KO entity, registry is waiting_respawn
  reg = markSpawnDefeated(reg, 'forest_trail', wolf, 20);
  assert.equal(getSpawnLifecycleStatus(reg, 'forest_trail', wolf, flags, 20), 'waiting_respawn');
  active.delete(makeSpawnKey('forest_trail', wolf.id));
  // Even after KO body fades, wolf MUST NOT respawn immediately
  assert.equal(shouldSpawnEnemy(wolf, 'forest_trail', reg, flags, active, 21), false);
  assert.equal(shouldSpawnEnemy(wolf, 'forest_trail', reg, flags, active, 69.5), false);
  // After cooldown passes, wolf becomes eligible again
  reg = tickRespawnTimers(reg, 70);
  assert.equal(getSpawnLifecycleStatus(reg, 'forest_trail', wolf, flags, 70), 'eligible');
  assert.equal(shouldSpawnEnemy(wolf, 'forest_trail', reg, flags, active, 70), true);

  // Boss never respawns even after long time
  reg = markSpawnAlive(reg, 'raditz_plains', boss.id, 100);
  reg = markSpawnDefeated(reg, 'raditz_plains', boss, 120);
  assert.equal(shouldSpawnEnemy(boss, 'raditz_plains', reg, flags, new Set(), 99999), false);
  // And story defeat flag also blocks boss
  assert.equal(
    shouldSpawnEnemy(boss, 'raditz_plains', {}, { raditz_battle: true, raditz_defeated: true }, new Set(), 1000),
    false
  );
});

test('releaseStaleAliveSpawns and sanitizeSpawnRegistry recover safely across reloads', () => {
  const dirty = {
    'forest_trail:w1': { status: 'alive', defeatedAtSec: 0, respawnAtSec: 0, lastSeenAtSec: 12 },
    'forest_trail:w2': { status: 'waiting_respawn', defeatedAtSec: 10, respawnAtSec: 60, lastSeenAtSec: 10 },
    'bad_entry': { status: 'bogus', defeatedAtSec: -5, respawnAtSec: NaN },
  };
  const clean = sanitizeSpawnRegistry(dirty);
  assert.equal(clean['forest_trail:w1']?.status, 'eligible');
  assert.equal(clean['forest_trail:w2']?.status, 'waiting_respawn');
  assert.equal(clean['bad_entry'], undefined);

  const live = markSpawnAlive(clean, 'forest_trail', 'w1', 20);
  const released = releaseStaleAliveSpawns(live, 'forest_trail', new Set());
  assert.equal(released['forest_trail:w1']?.status, 'eligible');
});

test('stress test: 25 consecutive map transitions isolate maps with zero duplicate or leaked enemies', () => {
  const route = [
    'yoru_home', 'bamboo_forest', 'crater_ridge', 'bamboo_forest', 'mountain_trail',
    'tournament_grounds', 'tournament_arena', 'tournament_grounds', 'mountain_trail', 'yoru_home',
    'mountain_trail', 'raditz_plains', 'mountain_trail', 'west_city_outskirts', 'lookout_training',
    'west_city_outskirts', 'wasteland_battlefield', 'west_city_outskirts', 'mountain_trail', 'bamboo_forest',
    'crater_ridge', 'bamboo_forest', 'yoru_home', 'mountain_trail', 'raditz_plains',
  ];
  assert.ok(route.length >= 20, 'stress route should exercise 20+ transitions');

  let reg: Record<string, SpawnRecord> = {};
  const flags: Record<string, boolean> = {
    prologue_done: true,
    arc1_done: true,
    arc2_done: true,
  };
  let now = 1;
  let active: Array<{ spawnKey: string; mapId: string }> = [];

  for (const mapId of route) {
    const def = WORLD_MAPS[mapId];
    assert.ok(def, `missing map ${mapId}`);

    // Simulate loadMap isolation
    active = [];
    const activeKeys = new Set<string>();
    reg = releaseStaleAliveSpawns(reg, mapId, activeKeys);
    reg = tickRespawnTimers(reg, now);

    for (const sp of def.spawns) {
      if (active.length >= MAX_ACTIVE_ENEMIES_PER_MAP) break;
      const key = makeSpawnKey(mapId, sp.id);
      if (shouldSpawnEnemy(sp, mapId, reg, flags, activeKeys, now)) {
        active.push({ spawnKey: key, mapId });
        activeKeys.add(key);
        reg = markSpawnAlive(reg, mapId, sp.id, now);
      }
    }

    // Verify isolation, uniqueness, and cap
    assert.ok(active.length <= MAX_ACTIVE_ENEMIES_PER_MAP, `${mapId} exceeded cap`);
    assert.equal(new Set(active.map((e) => e.spawnKey)).size, active.length, `duplicate spawn on ${mapId}`);
    for (const e of active) {
      assert.equal(e.mapId, mapId, `enemy leaked into ${mapId} from ${e.mapId}`);
    }

    // Defeat first enemy on the map and verify immediate refresh never replaces it
    const first = def.spawns.find((sp) => activeKeys.has(makeSpawnKey(mapId, sp.id)));
    if (first) {
      reg = markSpawnDefeated(reg, mapId, first, now);
      activeKeys.delete(makeSpawnKey(mapId, first.id));
      assert.equal(
        shouldSpawnEnemy(first, mapId, reg, flags, activeKeys, now + 0.1),
        false,
        `defeated enemy ${mapId}:${first.id} must not immediately respawn`
      );
    }

    now += 2;
  }
});

test('all maps have unique spawn IDs and valid boss/respawn flags', () => {
  for (const [mapId, def] of Object.entries(WORLD_MAPS)) {
    const ids = new Set<string>();
    for (const sp of def.spawns) {
      assert.equal(ids.has(sp.id), false, `duplicate spawn id ${sp.id} in ${mapId}`);
      ids.add(sp.id);
      assert.ok(ENEMY_ARCHETYPES[sp.kind], `unknown enemy kind ${sp.kind} in ${mapId}`);
      if (sp.isBoss) {
        assert.equal(sp.respawns, false, `boss ${mapId}:${sp.id} must have respawns: false`);
      }
    }
    for (const p of def.portals) {
      assert.ok(WORLD_MAPS[p.targetMap], `portal in ${mapId} points to missing map ${p.targetMap}`);
    }
  }
});

test('quest audit: all 135 quests reference valid maps, NPCs, chests, spawns, rewards, and flags', () => {
  assert.equal(QUESTS.length, 135);

  const allSpawnIds = new Set<string>();
  const allNpcIds = new Set<string>();
  const allChestIds = new Set<string>();
  for (const def of Object.values(WORLD_MAPS)) {
    def.spawns.forEach((e) => allSpawnIds.add(e.id));
    def.npcs.forEach((n) => allNpcIds.add(n.id));
    def.chests.forEach((c) => allChestIds.add(c.id));
  }

  for (const q of QUESTS) {
    assert.ok(q.title.length > 0 && q.objective.length > 0, `empty copy in quest ${q.id}`);
    assert.ok(q.locationName && q.nextStep, `missing clarity metadata in quest ${q.id}`);
    if (q.targetMap) {
      assert.ok(WORLD_MAPS[q.targetMap], `quest ${q.id} targetMap ${q.targetMap} missing`);
    }
    if (q.targetNpc) {
      assert.ok(allNpcIds.has(q.targetNpc), `quest ${q.id} targetNpc ${q.targetNpc} missing`);
    }
    if (q.targetChestId) {
      assert.ok(allChestIds.has(q.targetChestId), `quest ${q.id} targetChestId ${q.targetChestId} missing`);
    }
    if (q.targetSpawnId) {
      assert.ok(allSpawnIds.has(q.targetSpawnId), `quest ${q.id} targetSpawnId ${q.targetSpawnId} missing`);
    }
    if (q.rewardItem) {
      assert.ok(ITEMS[q.rewardItem], `quest ${q.id} rewardItem ${q.rewardItem} missing`);
    }
    if (q.progressFlags) {
      assert.ok(q.progressFlags.length > 0, `quest ${q.id} progressFlags empty`);
    }
  }

  // Verify previously broken flags are now wired
  const raditzTrigger = WORLD_MAPS.raditz_plains.storyTriggers?.find((t) => t.id === 'trig_raditz_intro');
  assert.equal(raditzTrigger?.setFlag, 'arrived_raditz_plains');
  const raditzCutsceneSetsFlag = CUTSCENES.cs_arc2_raditz_intro.actions.some(
    (s) => s.type === 'setFlag' && s.flag === 'arrived_raditz_plains'
  );
  assert.equal(raditzCutsceneSetsFlag, true);

  // Verify s_dojo matches dojo_1 spawn flag
  const sDojo = QUESTS.find((q) => q.id === 's_dojo');
  const dojo1 = WORLD_MAPS.lookout_training.spawns.find((e) => e.id === 'dojo_1');
  assert.equal(sDojo?.visibleWhenFlag, dojo1?.visibleWhenFlag);

  // Verify idempotent single-grant reward pattern
  const rewarded = new Set<string>();
  const flags: Record<string, boolean> = { [QUESTS[0].completedWhenFlag]: true };
  let grantedCount = 0;
  for (let tick = 0; tick < 5; tick++) {
    for (const q of QUESTS) {
      if (flags[q.completedWhenFlag] && !rewarded.has(q.id)) {
        rewarded.add(q.id);
        grantedCount += 1;
      }
    }
  }
  assert.equal(grantedCount, 1);
});

test('portal BFS navigation finds valid first hops across connected zones', () => {
  const hop = findNextPortalToMap(WORLD_MAPS, 'yoru_home', 'tournament_arena');
  assert.ok(hop !== null, 'should resolve path from yoru_home to tournament_arena');
  assert.equal(hop.targetMap, 'mountain_trail');
  assert.equal(findNextPortalToMap(WORLD_MAPS, 'yoru_home', 'yoru_home'), null);
});

test('combat balance keeps balanced challenging without nerfing Liam power fantasy', () => {
  const raditz = ENEMY_ARCHETYPES.raditz_boss;
  const vegeta = ENEMY_ARCHETYPES.great_ape_vegeta_boss;
  const raditzTotal = (raditz.phaseHpBars ?? [raditz.maxHp]).reduce((a, b) => a + b, 0);
  const vegetaTotal = (vegeta.phaseHpBars ?? [vegeta.maxHp]).reduce((a, b) => a + b, 0);
  assert.ok(raditzTotal >= 1500 && raditzTotal <= 2600, 'Raditz total phase HP should feel like a real multi-phase fight');
  assert.ok(vegetaTotal >= 3500 && vegetaTotal <= 6200, 'Oozaru Vegeta total phase HP should be a peak multi-phase boss');

  const dragonPulse = SKILLS.dragon_pulse;
  const tempest = SKILLS.tempest_blast;
  assert.ok(dragonPulse.powerMult >= 2.3, 'Dragon Pulse retains strong power fantasy');
  assert.ok(tempest.powerMult >= 3.0, 'Tempest Blast retains strong power fantasy');

  const storyTaken = calculateDamage({
    attackerPower: raditz.damage,
    defenderDefense: 25,
    multiplier: 1,
    difficultyScale: getDifficultyMultiplier('story', 'enemy'),
  });
  const balancedTaken = calculateDamage({
    attackerPower: raditz.damage,
    defenderDefense: 25,
    multiplier: 1,
    difficultyScale: getDifficultyMultiplier('balanced', 'enemy'),
  });
  const saiyanTaken = calculateDamage({
    attackerPower: raditz.damage,
    defenderDefense: 25,
    multiplier: 1,
    difficultyScale: getDifficultyMultiplier('saiyan', 'enemy'),
  });
  assert.ok(storyTaken < balancedTaken && balancedTaken < saiyanTaken);
});

test('story expansion integrity: cutscenes, triggers, dialogues, and NPC links resolve cleanly', () => {
  const allSpawnIds = new Set<string>();
  for (const [mapId, def] of Object.entries(WORLD_MAPS)) {
    for (const sp of def.spawns) allSpawnIds.add(sp.id);
    for (const npc of def.npcs) {
      if (npc.dialogueId) {
        assert.ok(DIALOGUES[npc.dialogueId], `NPC ${mapId}:${npc.id} references missing dialogue ${npc.dialogueId}`);
      }
    }
    for (const trig of def.storyTriggers ?? []) {
      assert.ok(
        CUTSCENES[trig.cutsceneId],
        `storyTrigger ${mapId}:${trig.id} references missing cutscene ${trig.cutsceneId}`
      );
    }
  }

  const sampleFlagSets: Record<string, boolean>[] = [
    {},
    { dummy_defeated: true },
    { prologue_done: true },
    { prologue_done: true, yoru_spar_done: true, bulma_child_met: true, goku_child_done: true, childhood_done: true },
    { prologue_done: true, arrived_tournament: true, arc1_done: true, raditz_defeated: true, arc2_done: true },
    { taro_charm_found: true, yoru_meal_done: true },
  ];
  for (const [dlgId, factory] of Object.entries(DIALOGUES)) {
    for (const sampleFlags of sampleFlagSets) {
      const lines = factory(sampleFlags, {});
      assert.ok(lines.length > 0, `dialogue ${dlgId} returned no lines`);
      for (const line of lines) {
        for (const ch of line.choices ?? []) {
          if (ch.giveItem) assert.ok(ITEMS[ch.giveItem], `dialogue ${dlgId} gives missing item ${ch.giveItem}`);
          if (ch.startCutscene) assert.ok(CUTSCENES[ch.startCutscene], `dialogue ${dlgId} starts missing cutscene ${ch.startCutscene}`);
        }
      }
    }
  }

  for (const [csId, cs] of Object.entries(CUTSCENES)) {
    assert.ok(cs.actions.length > 0, `cutscene ${csId} has no actions`);
    if (cs.onCompleteCutscene) {
      assert.ok(CUTSCENES[cs.onCompleteCutscene], `cutscene ${csId} chains to missing cutscene ${cs.onCompleteCutscene}`);
    }
    if (cs.onCompleteMap) {
      assert.ok(WORLD_MAPS[cs.onCompleteMap.mapId], `cutscene ${csId} onCompleteMap ${cs.onCompleteMap.mapId} missing`);
    }
    for (const action of cs.actions) {
      if (action.type === 'unlockSkill') {
        assert.ok(SKILLS[action.skillId], `cutscene ${csId} unlocks missing skill ${action.skillId}`);
      }
      if (action.type === 'startBoss') {
        assert.ok(allSpawnIds.has(action.spawnId), `cutscene ${csId} startBoss ${action.spawnId} missing`);
      }
      if (action.type === 'teleport') {
        assert.ok(WORLD_MAPS[action.mapId], `cutscene ${csId} teleports to missing map ${action.mapId}`);
      }
    }
  }

  // Childhood -> tournament 5-bout bracket -> Abel finale chain
  const tourneyQuest = QUESTS.find((q) => q.id === 'm_arc1_final');
  assert.ok(tourneyQuest, 'missing m_arc1_final quest');
  assert.equal(tourneyQuest.targetCount, 5);
  assert.deepEqual(tourneyQuest.progressFlags, [
    'tourney_r0_done',
    'tourney_r1b_done',
    'tourney_r1_done',
    'tourney_r2_done',
    'arc1_done',
  ]);
  const arc1Travel = QUESTS.find((q) => q.id === 'm_arc1_travel');
  assert.equal(arc1Travel?.visibleWhenFlag, 'childhood_done');
});

test('boss pacing progression: all bosses are multi-phase with escalating stamina', () => {
  const bossKeys = [
    'yoru_spar',
    'goku_child_spar',
    'tourney_speedster',
    'tourney_monk',
    'tournament_f1',
    'tournament_f2',
    'abel_tournament',
    'raditz_boss',
    'gohan_spar',
    'nappa_boss',
    'abel_return_boss',
    'great_ape_vegeta_boss',
  ] as const;

  for (const key of bossKeys) {
    const arch = ENEMY_ARCHETYPES[key];
    assert.ok(arch, `missing boss archetype ${key}`);
    assert.ok((arch.phases ?? 0) >= 2, `boss ${key} should have at least 2 phases`);
    assert.ok(arch.maxHp > 0 && arch.defense > 0 && arch.attackCooldown > 0, `boss ${key} invalid stats`);
  }

  assert.ok(ENEMY_ARCHETYPES.yoru_spar.maxHp < ENEMY_ARCHETYPES.goku_child_spar.maxHp);
  assert.ok(ENEMY_ARCHETYPES.goku_child_spar.maxHp < ENEMY_ARCHETYPES.tourney_speedster.maxHp);
  assert.ok(ENEMY_ARCHETYPES.tourney_speedster.maxHp < ENEMY_ARCHETYPES.tourney_monk.maxHp);
  assert.ok(ENEMY_ARCHETYPES.tournament_f1.maxHp < ENEMY_ARCHETYPES.tournament_f2.maxHp);
  assert.ok(ENEMY_ARCHETYPES.tournament_f2.maxHp < ENEMY_ARCHETYPES.abel_tournament.maxHp);
  assert.ok(ENEMY_ARCHETYPES.abel_tournament.maxHp < ENEMY_ARCHETYPES.raditz_boss.maxHp);
  assert.ok(ENEMY_ARCHETYPES.raditz_boss.maxHp < ENEMY_ARCHETYPES.nappa_boss.maxHp);
  assert.ok(ENEMY_ARCHETYPES.nappa_boss.maxHp < ENEMY_ARCHETYPES.abel_return_boss.maxHp);
  assert.ok(ENEMY_ARCHETYPES.abel_return_boss.maxHp < ENEMY_ARCHETYPES.great_ape_vegeta_boss.maxHp);
});

test('origin story sequence chains seamlessly and uses valid characters, props, and expressions', () => {
  assert.equal(CUTSCENES.cs_origin_arrival.onCompleteCutscene, 'cs_origin_first_days');
  assert.equal(CUTSCENES.cs_origin_first_days.onCompleteCutscene, 'cs_origin_first_months');
  assert.equal(CUTSCENES.cs_origin_first_months.onCompleteCutscene, 'cs_origin_first_years');
  assert.equal(CUTSCENES.cs_origin_first_years.onCompleteCutscene, 'cs_origin_to_childhood');
  assert.equal(CUTSCENES.cs_origin_to_childhood.onCompleteFlag, 'origin_seen');
  assert.equal(CUTSCENES.cs_origin_to_childhood.onCompleteCutscene, 'cs_prologue_opening');

  // Arrival sequence must show sky approach, pod crash, Yoru running, opening wreckage, and baby discovery
  const arrivalTypes = new Set(CUTSCENES.cs_origin_arrival.actions.map((a) => a.type));
  assert.ok(arrivalTypes.has('sky_cut'));
  assert.ok(arrivalTypes.has('pod_crash'));
  assert.ok(arrivalTypes.has('prop'));
  assert.ok(arrivalTypes.has('setCharacter'));
  assert.ok(arrivalTypes.has('ambience'));
  assert.ok(
    CUTSCENES.cs_origin_arrival.actions.some((a) => a.type === 'move' && a.run === true),
    'Yoru must run toward the crashed pod'
  );
  assert.ok(
    CUTSCENES.cs_origin_arrival.actions.some((a) => a.type === 'setCharacter' && a.character === 'yoru_holding_baby'),
    'Yoru must pick up and hold baby Liam'
  );

  // Childhood progression includes baby, toddler, and child stages + seasonal transition
  const originActions = [
    ...CUTSCENES.cs_origin_arrival.actions,
    ...CUTSCENES.cs_origin_first_days.actions,
    ...CUTSCENES.cs_origin_first_months.actions,
    ...CUTSCENES.cs_origin_first_years.actions,
    ...CUTSCENES.cs_origin_to_childhood.actions,
  ];
  const charsUsed = new Set<string>();
  const exprsUsed = new Set<string>();
  for (const a of originActions) {
    if ('character' in a && a.character) charsUsed.add(a.character);
    if ('expression' in a && a.expression) exprsUsed.add(a.expression);
  }
  assert.ok(charsUsed.has('liam_baby'));
  assert.ok(charsUsed.has('liam_toddler'));
  assert.ok(charsUsed.has('liam_child'));
  assert.ok(charsUsed.has('yoru'));
  assert.ok(charsUsed.has('yoru_holding_baby'));
  assert.ok(exprsUsed.has('tired'));
  assert.ok(exprsUsed.has('worried'));
  assert.ok(exprsUsed.has('scared'));
  assert.ok(exprsUsed.has('affectionate'));
  assert.ok(exprsUsed.has('annoyed'));
  assert.ok(exprsUsed.has('emotional'));
  assert.ok(exprsUsed.has('crying'));

  // Prologue no longer repeats narrator flashback about pods falling from the sky
  assert.equal(
    CUTSCENES.cs_prologue_opening.actions.some((a) => a.type === 'dialogue' && a.speaker === 'Narrador'),
    false
  );
});

test('Namek Saga expansion: 30+ real animated cutscenes, death remake, LSSJ & epilogue chain', () => {
  const newIds = Object.keys(NAMEK_CUTSCENES).filter((id) => id !== 'cs_final_rebirth');
  assert.ok(newIds.length >= 30, `expected >= 30 new cutscenes, got ${newIds.length}`);

  const visualActionTypes = new Set(['move', 'fly_move', 'anim', 'effect', 'camera', 'sky_cut', 'prop', 'emote']);
  for (const [id, cs] of Object.entries(NAMEK_CUTSCENES)) {
    const hasVisual = cs.actions.some((a) => visualActionTypes.has(a.type));
    assert.ok(hasVisual, `cutscene ${id} must contain real visual/animation actions`);
  }

  assert.equal(CUTSCENES.cs_final_rebirth.onCompleteCutscene, 'cs_aftermath_battlefield');
  assert.ok(
    CUTSCENES.cs_final_rebirth.actions.some((a) => a.type === 'sky_cut' && a.kind === 'sunset_memorial'),
    'remade Liam death must include sunset_memorial sky cut'
  );
  assert.ok(
    CUTSCENES.cs_namek_lssj_awaken.actions.some((a) => a.type === 'unlockLssj'),
    'LSSJ awakening cutscene must unlock LSSJ'
  );
  assert.ok(
    CUTSCENES.cs_epilogue_liam_bulma_2.actions.some((a) => a.type === 'setFlag' && a.flag === 'arc3_unlocked'),
    'Namek epilogue must unlock Arc 3'
  );
  assert.ok(
    CUTSCENES.cs_epilogue_liam_bulma_2.actions.some((a) => a.type === 'teleport' && a.mapId === 'briefs_home'),
    'Namek epilogue must bridge to briefs_home'
  );
  assert.ok(
    CUTSCENES.cs_arc3_36_final_legacy.actions.some((a) => a.type === 'ending'),
    'Arc 3 epilogue finale must trigger ending'
  );
});

test('Namek restored sequence includes Liam promise, duo battle, wounded Frieza Genkidama, SSJ Goku duo & hesitation', () => {
  assert.ok(CUTSCENES.cs_namek_liam_promise, 'missing cs_namek_liam_promise');
  assert.ok(
    CUTSCENES.cs_namek_liam_promise.actions.some((a) => a.type === 'prop' && a.kind === 'torn_gi'),
    'Liam promise should show torn_gi prop'
  );
  assert.ok(CUTSCENES.cs_namek_duo_fight, 'missing cs_namek_duo_fight');
  assert.ok(
    CUTSCENES.cs_namek_genkidama.actions.some(
      (a) => (a.type === 'spawn' || a.type === 'setCharacter') && a.character === 'frieza_wounded'
    ),
    'Post-Genkidama must use frieza_wounded sprite'
  );
  assert.ok(
    CUTSCENES.cs_namek_genkidama.actions.some((a) => a.type === 'effect' && a.kind === 'smoke'),
    'Post-Genkidama Frieza must show smoke effect'
  );
  assert.ok(CUTSCENES.cs_namek_goku_ssj_duo, 'missing cs_namek_goku_ssj_duo');
  assert.ok(
    CUTSCENES.cs_namek_goku_ssj_duo.actions.some(
      (a) => (a.type === 'spawn' || a.type === 'setCharacter') && a.character === 'goku_ssj'
    ),
    'Duo battle must include goku_ssj'
  );
  assert.ok(CUTSCENES.cs_namek_goku_finishes, 'missing cs_namek_goku_finishes');
});

test('Arc 3 expansion: 35+ animated cutscenes, 5 individual farewells, Tempest Blast 100%, Trio Kamehameha & 8 bosses', () => {
  const arc3Ids = Object.keys(ARC3_CUTSCENES);
  assert.ok(arc3Ids.length >= 35, `expected >= 35 Arc 3 cutscenes, got ${arc3Ids.length}`);

  const visualTypes = new Set(['move', 'fly_move', 'anim', 'effect', 'camera', 'sky_cut', 'prop', 'emote']);
  for (const [id, cs] of Object.entries(ARC3_CUTSCENES)) {
    assert.ok(
      cs.actions.some((a) => visualTypes.has(a.type)),
      `Arc 3 cutscene ${id} must contain visual/animation actions`
    );
  }

  for (const farewellId of [
    'cs_arc3_27_farewell_bulma',
    'cs_arc3_28_farewell_trunks',
    'cs_arc3_29_farewell_yoru',
    'cs_arc3_30_farewell_abel',
    'cs_arc3_31_farewell_gohan',
  ]) {
    assert.ok(CUTSCENES[farewellId], `missing individual farewell cutscene ${farewellId}`);
  }
  assert.ok(CUTSCENES.cs_arc3_24_tempest_100_cinematic, 'missing Tempest Blast 100% cinematic');
  assert.ok(CUTSCENES.cs_arc3_33_trio_kamehameha, 'missing Trio Kamehameha cutscene');
  assert.ok(SKILLS.tempest_100, 'missing tempest_100 skill');
  assert.ok(SKILLS.trio_kamehameha, 'missing trio_kamehameha skill');

  for (const bossKey of [
    'mecha_frieza_boss',
    'king_cold_boss',
    'android_17_spar',
    'android_19_boss',
    'android_20_boss',
    'cell_perfect_boss',
    'cell_jr_boss',
    'cell_super_boss',
  ] as const) {
    const arch = ENEMY_ARCHETYPES[bossKey];
    assert.ok(arch, `missing Arc 3 boss ${bossKey}`);
    assert.ok(Array.isArray(arch.phaseHpBars) && arch.phaseHpBars.length === arch.phases, `${bossKey} needs independent phaseHpBars`);
  }
});

test('Kaioken x2–x25 scaling, Abel controlled Zenkai stages, and pre-Turn-3 save migration', () => {
  let prevDmg = 0;
  let prevRecoil = -1;
  for (const tier of KAIOKEN_TIERS) {
    const p = getKaiokenProfile(tier);
    assert.ok(p.damageMult > prevDmg, `Kaioken x${tier} damage should strictly increase`);
    assert.ok(p.hpRecoilPerSec >= prevRecoil, `Kaioken x${tier} HP recoil should be non-decreasing`);
    prevDmg = p.damageMult;
    prevRecoil = p.hpRecoilPerSec;
  }
  assert.equal(getNextKaiokenTier(0, 5), 2);
  assert.equal(getNextKaiokenTier(5, 5), 0);
  assert.equal(getNextKaiokenTier(20, 25), 25);
  assert.equal(getNextKaiokenTier(25, 25), 0);

  let prevPl = 0;
  let prevMult = 0;
  for (let s = 0; s <= 4; s++) {
    const z = getAbelZenkaiStats(s);
    assert.ok(z.powerLevel > prevPl, `Zenkai stage ${s} PL should strictly increase`);
    assert.ok(z.statMult > prevMult, `Zenkai stage ${s} statMult should strictly increase`);
    prevPl = z.powerLevel;
    prevMult = z.statMult;
  }

  // Simulate loading a legacy save missing Turn 3 fields
  const legacyBase = {
    version: 2,
    slotId: 'slot1',
    slotName: 'Legado',
    savedAt: '2026-01-01T00:00:00.000Z',
    mapId: 'wasteland_battlefield',
    x: 14,
    y: 10,
    dir: 'down' as const,
    arc: 'final_rebirth' as const,
    lifeStage: 'adult' as const,
    stats: {
      level: 14, xp: 10, xpToNext: 200, hp: 300, maxHp: 300, ki: 150, maxKi: 150,
      str: 40, def: 30, kiPow: 42, spd: 20, skillPoints: 0, zeni: 500,
      powerLevelNarrative: 90000, bulmaBond: 3, gohanBond: 2, abelBond: 2, yoruBond: 4,
    },
    equipment: { uniform: null, wrist: null, charm: null },
    inventory: {},
    unlockedSkills: ['ki_blast', 'ikari_form'],
    equippedSpecial: 'dragon_pulse',
    flags: { arc5_done: true },
    counters: {},
    openedChests: [],
    collectibles: [],
    discoveredMaps: ['wasteland_battlefield'],
    spawnRegistry: {},
    brokenDestructibles: [],
    rewardedQuests: [],
    trackedQuestId: null,
    checkpoint: { mapId: 'wasteland_battlefield', x: 14, y: 10, dir: 'down' as const },
    playTimeSec: 1200,
    settings: {
      musicVolume: 0.5,
      sfxVolume: 0.7,
      muted: false,
      difficulty: 'balanced' as const,
      touchOpacity: 0.8,
      touchScale: 1,
      touchSwap: false,
      showTouchControls: 'auto' as const,
    },
  };
  const migrated = validateSaveData({ ...legacyBase, checksum: computeSaveChecksum(legacyBase) });
  assert.ok(migrated !== null, 'legacy save must migrate cleanly');
  assert.equal(migrated.playableCharacter, 'liam');
  assert.equal(migrated.maxKaiokenUnlocked, 0);
  assert.equal(migrated.abelZenkaiStage, 0);
  assert.equal(migrated.lssjUnlocked, false);
  assert.equal(migrated.datingBulma, false);
});

test('Namek Saga and King Kai boss pacing escalates properly through Frieza Final Form', () => {
  const keys = [
    'king_kai_spar',
    'dodoria_boss',
    'zarbon_boss',
    'guldo_boss',
    'recoome_boss',
    'ginyu_boss',
    'frieza_1_boss',
    'frieza_2_boss',
    'frieza_3_boss',
    'frieza_final_boss',
  ] as const;
  for (const k of keys) {
    const b = ENEMY_ARCHETYPES[k];
    assert.ok(b, `missing boss ${k}`);
    assert.ok((b.phases ?? 0) >= 2, `boss ${k} should be multi-phase`);
  }
  assert.ok(ENEMY_ARCHETYPES.dodoria_boss.maxHp < ENEMY_ARCHETYPES.zarbon_boss.maxHp);
  assert.ok(ENEMY_ARCHETYPES.frieza_1_boss.maxHp < ENEMY_ARCHETYPES.frieza_2_boss.maxHp);
  assert.ok(ENEMY_ARCHETYPES.frieza_2_boss.maxHp < ENEMY_ARCHETYPES.frieza_3_boss.maxHp);
  assert.ok(ENEMY_ARCHETYPES.frieza_3_boss.maxHp < ENEMY_ARCHETYPES.frieza_final_boss.maxHp);
});



