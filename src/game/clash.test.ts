import assert from 'node:assert/strict';
import test from 'node:test';
import {
  beamsShouldClash,
  createBeamClash,
  getBeamClashPoint,
  pressBeamClash,
  tickBeamClash,
} from './clash';
import { createInitialSave } from './save';
import { parseAndValidateImportedSave, serializeSaveForExport } from './saveIO';
import { computeSaveChecksum } from './rules';

test('beamsShouldClash detects opposing colliding energy beams and rejects same-side or parallel beams', () => {
  const friendlyRight = { x: 100, y: 100, angle: 0, length: 300, friendly: true };
  const enemyLeft = { x: 320, y: 105, angle: Math.PI, length: 280, friendly: false };
  const enemySameDir = { x: 320, y: 105, angle: 0, length: 280, friendly: false };
  const friendlyOther = { x: 320, y: 105, angle: Math.PI, length: 280, friendly: true };
  const farEnemy = { x: 900, y: 105, angle: Math.PI, length: 200, friendly: false };

  assert.equal(beamsShouldClash(friendlyRight, enemyLeft), true);
  assert.equal(beamsShouldClash(friendlyRight, enemySameDir), false);
  assert.equal(beamsShouldClash(friendlyRight, friendlyOther), false);
  assert.equal(beamsShouldClash(friendlyRight, farEnemy), false);
});

test('beam clash tug-of-war: active mashing wins, ignoring loses, midpoint tracks progress', () => {
  let clash = createBeamClash({
    bossId: 'boss_abel_t',
    bossName: 'Abel',
    playerSkillName: 'Tempest Blast',
    bossSkillName: 'Rajada Carmesim',
    playerX: 100,
    playerY: 200,
    bossX: 300,
    bossY: 200,
    playerPower: 110,
    bossPower: 100,
    durationSec: 5.0,
  });

  assert.equal(clash.outcome, 'ongoing');
  const startPt = getBeamClashPoint(clash);
  assert.ok(startPt.x > 160 && startPt.x < 240);

  // Active player presses overcome boss pressure and win
  for (let i = 0; i < 16 && clash.outcome === 'ongoing'; i++) {
    clash = pressBeamClash(clash);
    clash = tickBeamClash(clash, 0.08);
  }
  assert.equal(clash.outcome, 'win');
  assert.ok(clash.progress >= 1);

  // Player doing nothing loses to boss beam pressure
  let idle = createBeamClash({
    bossId: 'boss_raditz',
    bossName: 'Raditz',
    playerSkillName: 'Tempest Blast',
    bossSkillName: 'Sábado Duplo',
    playerX: 100,
    playerY: 200,
    bossX: 300,
    bossY: 200,
    playerPower: 100,
    bossPower: 110,
    durationSec: 5.0,
  });
  for (let i = 0; i < 60 && idle.outcome === 'ongoing'; i++) {
    idle = tickBeamClash(idle, 0.1);
  }
  assert.equal(idle.outcome, 'lose');
});

test('JSON save export/import round-trips intact, migrates legacy saves, and rejects tampering', () => {
  const original = createInitialSave();
  original.stats.level = 12;
  original.stats.yoruBond = 5;
  original.stats.bulmaBond = 3;
  original.flags.prologue_done = true;
  original.flags.child_bedtime_seen = true;
  original.checksum = computeSaveChecksum({
    version: original.version,
    slotId: original.slotId,
    savedAt: original.savedAt,
    playTimeSec: original.playTimeSec,
    arc: original.arc,
    lifeStage: original.lifeStage,
    mapId: original.mapId,
    x: original.x,
    y: original.y,
    dir: original.dir,
    checkpoint: original.checkpoint,
    stats: original.stats,
    inventory: original.inventory,
    equipment: original.equipment,
    unlockedSkills: original.unlockedSkills,
    equippedSpecial: original.equippedSpecial,
    flags: original.flags,
    counters: original.counters,
    openedChests: original.openedChests,
    collectibles: original.collectibles,
    discoveredMaps: original.discoveredMaps,
    spawnRegistry: original.spawnRegistry,
    brokenDestructibles: original.brokenDestructibles,
    rewardedQuests: original.rewardedQuests,
    trackedQuestId: original.trackedQuestId,
    settings: original.settings,
  });

  const exported = serializeSaveForExport(original);
  const res = parseAndValidateImportedSave(exported);
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.save.stats.level, 12);
    assert.equal(res.save.stats.yoruBond, 5);
    assert.equal(res.save.stats.bulmaBond, 3);
    assert.equal(res.save.flags.child_bedtime_seen, true);
  }

  // Tampered zeni must fail checksum verification cleanly
  const tamperedObj = JSON.parse(exported);
  tamperedObj.data.stats.zeni = 999999;
  const tampered = parseAndValidateImportedSave(JSON.stringify(tamperedObj));
  assert.equal(tampered.ok, false);

  // Invalid JSON and empty string must reject safely
  assert.equal(parseAndValidateImportedSave('not-json').ok, false);
  assert.equal(parseAndValidateImportedSave('').ok, false);

  // Legacy v1 raw save without yoruBond migrates cleanly
  const legacy = JSON.parse(exported).data;
  delete legacy.stats.yoruBond;
  legacy.version = 1;
  const { checksum: _c, ...legacyRest } = legacy;
  legacy.checksum = computeSaveChecksum(legacyRest);
  const migrated = parseAndValidateImportedSave(JSON.stringify(legacy));
  assert.equal(migrated.ok, true);
  if (migrated.ok) {
    assert.equal(migrated.migratedFromVersion, 1);
    assert.equal(migrated.save.version, 2);
    assert.equal(migrated.save.stats.yoruBond, 0);
  }
});
