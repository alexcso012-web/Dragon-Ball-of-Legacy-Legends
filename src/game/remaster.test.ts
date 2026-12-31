import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CUTSCENES, DIALOGUES } from './data/story.ts';
import { WORLD_MAPS } from './data/maps.ts';
import type { DialogueContext } from './types.ts';

const baseCtx = (playableCharacter: DialogueContext['playableCharacter'], overrides: Partial<DialogueContext> = {}): DialogueContext => ({
  playableCharacter,
  arc: 'arc2_namek',
  lifeStage: 'adult',
  datingBulma: false,
  liamDead: false,
  ...overrides,
});

describe('Narrative & Gameplay Remaster Invariants', () => {
  it('wires cs_arc3_17_abel_pushed_back from boss_android_19 and chains to cs_arc3_18_abel_lssj_awaken', () => {
    const plains = WORLD_MAPS.south_plains_arc3;
    assert.ok(plains, 'south_plains_arc3 map should exist');
    const a19 = plains.spawns.find((s) => s.id === 'boss_android_19');
    assert.ok(a19, 'boss_android_19 spawn should exist');
    assert.equal(a19.onDefeatCutscene, 'cs_arc3_17_abel_pushed_back');
    assert.equal(CUTSCENES.cs_arc3_17_abel_pushed_back.onCompleteCutscene, 'cs_arc3_18_abel_lssj_awaken');
  });

  it('removes all temporary actors BEFORE startBoss in cs_arc3_05_mecha_arrival', () => {
    const actions = CUTSCENES.cs_arc3_05_mecha_arrival.actions;
    const bossIdx = actions.findIndex((a) => a.type === 'startBoss');
    assert.ok(bossIdx > 0, 'cs_arc3_05_mecha_arrival must start a boss');
    const spawned = actions.slice(0, bossIdx).filter((a) => a.type === 'spawn').map((a) => a.actor);
    const removedBeforeBoss = new Set(
      actions.slice(0, bossIdx).filter((a) => a.type === 'remove').map((a) => a.actor),
    );
    for (const actor of spawned) {
      assert.ok(
        removedBeforeBoss.has(actor),
        `Actor ${actor} spawned in cs_arc3_05_mecha_arrival must be removed before startBoss`,
      );
    }
  });

  it('sets ginyu_extra_bounty inside cs_namek_ginyu_showdown so Burter & Jeice patrol is reachable', () => {
    const hasFlag = CUTSCENES.cs_namek_ginyu_showdown.actions.some(
      (a) => a.type === 'setFlag' && a.flag === 'ginyu_extra_bounty' && a.value !== false,
    );
    assert.ok(hasFlag, 'cs_namek_ginyu_showdown must set ginyu_extra_bounty');
  });

  it('uses dedicated animated sky cuts for Genkidama, Tempest Blast 100%, and Trio Kamehameha', () => {
    const hasSky = (id: string, kind: string) =>
      CUTSCENES[id].actions.some((a) => a.type === 'sky_cut' && a.kind === kind);
    assert.ok(hasSky('cs_namek_genkidama', 'genkidama_sky'), 'Genkidama must use genkidama_sky');
    assert.ok(hasSky('cs_arc3_24_tempest_100_cinematic', 'tempest_blast_sky'), 'Tempest 100% must use tempest_blast_sky');
    assert.ok(hasSky('cs_arc3_33_trio_kamehameha', 'trio_kamehameha_sky'), 'Trio Kamehameha must use trio_kamehameha_sky');
  });

  it('ensures no story cutscene has 5 or fewer actions', () => {
    const shortScenes = Object.values(CUTSCENES)
      .filter((cs) => cs.actions.length <= 5)
      .map((cs) => `${cs.id} (${cs.actions.length})`);
    assert.deepEqual(shortScenes, [], `Found short cutscenes: ${shortScenes.join(', ')}`);
  });

  it('adapts NPC dialogues dynamically to DialogueContext without misnaming playable Abel or Hana', () => {
    const abelCtx = baseCtx('abel');
    const hanaCtx = baseCtx('hana', { arc: 'arc3_androids' });
    const liamCtx = baseCtx('liam', { arc: 'arc3_androids', datingBulma: true });

    const piccoloAbel = DIALOGUES.piccolo_lookout({ namek_epilogue_done: true }, {}, abelCtx)[0].text;
    assert.ok(piccoloAbel.includes('Abel') && !piccoloAbel.includes('Liam'), `Unexpected piccolo_lookout for Abel: ${piccoloAbel}`);

    const bulmaAbel = DIALOGUES.bulma_lookout({ namek_epilogue_done: true }, {}, abelCtx)[0].text;
    assert.ok(bulmaAbel.includes('Abel') && !bulmaAbel.includes('Sr. Lendário'), `Unexpected bulma_lookout for Abel: ${bulmaAbel}`);

    const piccoloShipHana = DIALOGUES.piccolo_ship({}, {}, hanaCtx)[0].text;
    assert.ok(piccoloShipHana.includes('Hana'), `Unexpected piccolo_ship for Hana: ${piccoloShipHana}`);

    const bulmaHomeAbel = DIALOGUES.arc3_bulma_home({}, {}, abelCtx)[0].text;
    assert.ok(bulmaHomeAbel.includes('Abel') && !bulmaHomeAbel.includes('menino, Liam'), `Unexpected arc3_bulma_home for Abel: ${bulmaHomeAbel}`);

    const bulmaHomeLiam = DIALOGUES.arc3_bulma_home({}, {}, liamCtx)[0].text;
    assert.ok(bulmaHomeLiam.includes('Liam'), `Unexpected arc3_bulma_home for Liam: ${bulmaHomeLiam}`);

    const bulmaHomePostSac = DIALOGUES.arc3_bulma_home({ arc3_cell_super_start: true }, {}, abelCtx)[0].text;
    assert.ok(!bulmaHomePostSac.includes('Cuide bem do nosso menino, Liam'), `Post-sacrifice Bulma misnamed Abel: ${bulmaHomePostSac}`);

    const gohanCgAbel = DIALOGUES.arc3_gohan_cg({ arc3_cell_super_start: true }, {}, abelCtx)[0].text;
    assert.ok(gohanCgAbel.includes('tio Abel') && gohanCgAbel.includes('tio Liam'), `Unexpected arc3_gohan_cg post-sacrifice: ${gohanCgAbel}`);

    const gohanCgHana = DIALOGUES.arc3_gohan_cg({}, {}, hanaCtx)[0].text;
    assert.ok(gohanCgHana.includes('Hana'), `Unexpected arc3_gohan_cg for Hana: ${gohanCgHana}`);
  });
});
