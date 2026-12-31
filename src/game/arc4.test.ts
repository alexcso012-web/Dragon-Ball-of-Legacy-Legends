import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_ARCHETYPES, SKILLS } from './data/characters';
import { FAST_TRAVEL_NODES, WORLD_MAPS } from './data/maps';
import { isTransformUnlocked, TRANSFORM_ORDER, TRANSFORMATIONS } from './data/progression';
import { QUESTS } from './data/quests';
import { ARC4_QUESTS } from './data/questsArc4';
import { CUTSCENES, DIALOGUES } from './data/story';
import { ARC4_CUTSCENES } from './data/storyArc4';
import {
  computeSaveChecksum,
  LSSJ3_MULTIPLIERS,
  LSSJ_IKARI2_MULTIPLIERS,
  SSJ4_MULTIPLIERS,
  SSJ_IKARI_MULTIPLIERS,
  validateSaveData,
} from './rules';
import { createInitialSave, DEFAULT_SETTINGS } from './save';
import {
  ARC4_STAGE_GATES,
  canProceedPastStage,
  getActiveArc4StageGate,
  getBlockingGateForCutscene,
  getBlockingGateForPortal,
  getStageGateStatus,
} from './stageGates';

test('Arco 4 has 11 stage gates and 57 mandatory quests matching 1-to-1 with zero softlock warnings', () => {
  assert.equal(ARC4_STAGE_GATES.length, 11);
  assert.equal(ARC4_QUESTS.length, 57);

  const gateQuestIds = ARC4_STAGE_GATES.flatMap((g) => g.mandatoryQuestIds);
  assert.equal(gateQuestIds.length, 57);
  assert.equal(new Set(gateQuestIds).size, 57, 'every mandatory quest ID must be unique across stages');

  for (const gate of ARC4_STAGE_GATES) {
    assert.ok(gate.mandatoryQuestIds.length >= 5, `${gate.id} must have at least 5 mandatory quests`);
    const status = getStageGateStatus(gate.id, { arc4_started: true }, QUESTS, WORLD_MAPS);
    assert.ok(status !== null);
    assert.equal(status.missingSafetyWarnings.length, 0, `${gate.id} safety warnings: ${status.missingSafetyWarnings.join(', ')}`);
  }
});

test('Arco 4 stage gates truly block portals and cutscenes until mandatory quests are completed', () => {
  const s1Gate = ARC4_STAGE_GATES[0];
  const baseFlags: Record<string, boolean> = { arc4_started: true };
  assert.equal(canProceedPastStage(s1Gate.id, baseFlags, QUESTS), false);
  assert.equal(getBlockingGateForPortal('bh_to_wt25', { arc4_started: true, arc4_s01_done: true }, QUESTS)?.gate.id, 'arc4_s02_reunion');

  const firstCutscene = s1Gate.blockedCutscenes[0];
  assert.ok(firstCutscene, 'Stage 1 should block at least one progression cutscene');
  assert.equal(getBlockingGateForCutscene(firstCutscene, baseFlags, QUESTS)?.gate.id, s1Gate.id);

  // Completing all mandatory quests of Stage 1 unlocks it cleanly
  const doneFlags: Record<string, boolean> = { arc4_started: true };
  for (const qid of s1Gate.mandatoryQuestIds) {
    const q = QUESTS.find((item) => item.id === qid)!;
    doneFlags[q.completedWhenFlag] = true;
  }
  assert.equal(canProceedPastStage(s1Gate.id, doneFlags, QUESTS), true);
  assert.equal(getBlockingGateForCutscene(firstCutscene, doneFlags, QUESTS), null);

  // Active stage gate advances cleanly to Stage 2
  const active = getActiveArc4StageGate({ ...doneFlags, arc4_s01_done: true }, QUESTS, WORLD_MAPS);
  assert.equal(active?.stageId, 'arc4_s02_reunion');
});

test('Arco 4 cutscenes all have > 5 actions, valid visuals, exact Liabel phrase, and no empty dialogues', () => {
  const csEntries = Object.entries(ARC4_CUTSCENES);
  assert.ok(csEntries.length >= 45, `expected >= 45 Arco 4 cutscenes, got ${csEntries.length}`);

  for (const [id, cs] of csEntries) {
    assert.ok(cs.actions.length > 5, `Arco 4 cutscene ${id} must have > 5 actions (got ${cs.actions.length})`);
    for (const a of cs.actions) {
      if (a.type === 'dialogue') {
        assert.ok(a.text.trim().length > 0, `empty dialogue text in ${id}`);
      }
      if (a.type === 'teleport') {
        assert.ok(WORLD_MAPS[a.mapId], `cutscene ${id} teleports to missing map ${a.mapId}`);
      }
    }
  }

  // Verify exact Liabel fusion line
  const liabelCs = CUTSCENES.cs_arc4_35_liabel_fusion;
  assert.ok(liabelCs, 'missing cs_arc4_35_liabel_fusion');
  assert.ok(
    liabelCs.actions.some(
      (a) => a.type === 'dialogue' && a.text === 'Prepare-se, Buu, porque o inferno começa agora!'
    ),
    'Liabel fusion cutscene must contain exact iconic phrase'
  );

  // Verify final stage sets a4_s4_prefight_done and epilogue ends with ending action
  assert.ok(
    CUTSCENES.cs_arc4_14_brothers_intro.actions.some((a) => a.type === 'setFlag' && a.flag === 'a4_s4_prefight_done'),
    'cs_arc4_14_brothers_intro must set a4_s4_prefight_done'
  );
  assert.ok(
    CUTSCENES.cs_arc4_45_final_credits.actions.some((a) => a.type === 'ending'),
    'cs_arc4_45_final_credits must trigger ending'
  );
});

test('Arco 4 transformations, techniques, bosses, maps, and save migration are properly wired', () => {
  for (const tId of ['lssj3', 'ssj_ikari', 'lssj_ikari2', 'ssj4'] as const) {
    assert.ok(TRANSFORM_ORDER.includes(tId), `missing ${tId} in TRANSFORM_ORDER`);
    assert.ok(TRANSFORMATIONS[tId], `missing ${tId} definition`);
  }

  // SSJ Ikari > LSSJ3; LSSJ Ikari 2 > SSJ Ikari; SSJ4 > LSSJ Ikari 2
  assert.ok(SSJ_IKARI_MULTIPLIERS.str >= LSSJ3_MULTIPLIERS.str);
  assert.ok(LSSJ_IKARI2_MULTIPLIERS.str > SSJ_IKARI_MULTIPLIERS.str);
  assert.ok(SSJ4_MULTIPLIERS.str > LSSJ_IKARI2_MULTIPLIERS.str);

  // 3-technique SSJ4 finale + Abel Shine Break Cannon + Liabel Combo
  for (const sk of [
    'shine_break_cannon',
    'liabel_ikari_combo',
    'dragon_pulse_ssj4',
    'tempest_barrage_ssj4',
    'dragon_fist_ssj4',
  ]) {
    assert.ok(SKILLS[sk], `missing Arco 4 skill ${sk}`);
  }

  // New maps registered in fast travel
  for (const mapId of ['world_tournament_25', 'kaioshin_realm']) {
    assert.ok(WORLD_MAPS[mapId], `missing map ${mapId}`);
    assert.ok(FAST_TRAVEL_NODES.some((n) => n.mapId === mapId), `${mapId} must be in FAST_TRAVEL_NODES`);
  }

  // New bosses exist with independent phase bars
  for (const bossKey of [
    'junior_rival_a',
    'junior_rival_b',
    'yoru_rival_1',
    'yoru_rival_2',
    'abel_tourney25_base',
    'abel_tourney25_lssj',
    'abel_tourney25_lssj2',
    'majin_buu_boss',
    'buutenks_boss',
    'buuhan_boss',
    'kid_buu_boss',
  ] as const) {
    const b = ENEMY_ARCHETYPES[bossKey];
    assert.ok(b, `missing Arco 4 boss ${bossKey}`);
    assert.ok(Array.isArray(b.phaseHpBars) && b.phaseHpBars.length === (b.phases ?? 1), `${bossKey} needs phaseHpBars`);
  }

  // Wrapper dialogues preserve pre-Arco 4 state and return non-empty text
  for (const key of ['arc3_bulma_home', 'arc3_trunks_home', 'arc3_yoru_home', 'arc3_abel_home', 'arc3_hana_home']) {
    const pre = DIALOGUES[key]({ arc3_started: true }, {});
    const post = DIALOGUES[key]({ arc3_started: true, arc4_started: true, arc4_s01_done: true }, {});
    assert.ok(pre.length > 0 && pre[0].text.trim().length > 0, `${key} pre-Arc4 dialogue invalid`);
    assert.ok(post.length > 0 && post[0].text.trim().length > 0, `${key} Arc4 dialogue invalid`);
  }

  // Legacy save migration fills Arco 4 unlock flags cleanly
  const legacy = createInitialSave({ ...DEFAULT_SETTINGS });
  delete (legacy as unknown as Record<string, unknown>).lssj3Unlocked;
  delete (legacy as unknown as Record<string, unknown>).ssjIkariUnlocked;
  delete (legacy as unknown as Record<string, unknown>).lssjIkari2Unlocked;
  delete (legacy as unknown as Record<string, unknown>).liabelUnlocked;
  delete (legacy as unknown as Record<string, unknown>).ssj4Unlocked;
  legacy.checksum = computeSaveChecksum(legacy);

  const migrated = validateSaveData(legacy);
  assert.ok(migrated !== null);
  assert.equal(migrated.lssj3Unlocked, false);
  assert.equal(migrated.ssjIkariUnlocked, false);
  assert.equal(migrated.lssjIkari2Unlocked, false);
  assert.equal(migrated.liabelUnlocked, false);
  assert.equal(migrated.ssj4Unlocked, false);
  assert.equal(isTransformUnlocked('ssj4', migrated), false);
});

test('Every ending cutscene explicitly sets its onCompleteFlag before ending and Bulma offers Arc 4 start', () => {
  const endingCutscenes = Object.values(CUTSCENES).filter((cs) =>
    cs.actions.some((a) => a.type === 'ending')
  );
  assert.ok(endingCutscenes.length >= 2, 'expected at least 2 active ending cutscenes');
  assert.ok(endingCutscenes.some((cs) => cs.id === 'cs_arc3_36_final_legacy'));
  assert.ok(endingCutscenes.some((cs) => cs.id === 'cs_arc4_45_final_credits'));

  for (const cs of endingCutscenes) {
    if (!cs.onCompleteFlag) continue;
    const endIdx = cs.actions.findIndex((a) => a.type === 'ending');
    const setsFlagBeforeEnd = cs.actions
      .slice(0, endIdx)
      .some((a) => a.type === 'setFlag' && a.flag === cs.onCompleteFlag && a.value !== false);
    assert.ok(
      setsFlagBeforeEnd,
      `Cutscene ${cs.id} has onCompleteFlag "${cs.onCompleteFlag}" and must explicitly set it before { type: 'ending' }`
    );
  }

  const bulmaTransition = DIALOGUES.arc3_bulma_home(
    { arc3_started: true, arc3_epilogue_done: true },
    {}
  );
  assert.ok(bulmaTransition.length > 0);
  assert.ok(
    bulmaTransition[0].choices?.some((c) => c.startCutscene === 'cs_arc4_01_seven_years_intro'),
    'Bulma in briefs_home must offer a direct choice to start cs_arc4_01_seven_years_intro'
  );
});

