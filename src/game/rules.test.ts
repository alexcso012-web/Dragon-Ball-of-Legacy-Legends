import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDamage,
  clampDt,
  computeEffectiveStats,
  computeSaveChecksum,
  consumeKi,
  getArcLabel,
  getBossPhase,
  getDifficultyMultiplier,
  grantXp,
  isNarrativePowerMatch,
  isSolidTile,
  LEGACY_SAVE_VERSION,
  pickEnemyPolicy,
  resolveCircleRectCollision,
  SAVE_VERSION,
  spendSkillPoint,
  tickKiRegen,
  validateSaveData,
  xpForLevel,
} from './rules';
import type { PlayerStats, SaveData } from './types';

function makeBaseStats(): PlayerStats {
  return {
    level: 1,
    xp: 0,
    xpToNext: xpForLevel(1),
    hp: 160,
    maxHp: 160,
    ki: 100,
    maxKi: 100,
    str: 18,
    def: 10,
    kiPow: 16,
    spd: 12,
    skillPoints: 2,
    powerLevelNarrative: 180,
    zeni: 250,
    bulmaBond: 0,
    gohanBond: 0,
    abelBond: 0,
  };
}

test('calculateDamage applies combo, crit, counter, and block properly', () => {
  const base = calculateDamage({ attackerPower: 40, defenderDefense: 10, multiplier: 1 });
  const combo3 = calculateDamage({ attackerPower: 40, defenderDefense: 10, multiplier: 1, comboStep: 3 });
  const blocked = calculateDamage({ attackerPower: 40, defenderDefense: 10, multiplier: 1, isBlocking: true });
  const counter = calculateDamage({ attackerPower: 40, defenderDefense: 10, multiplier: 1, isCounter: true });
  const crit = calculateDamage({ attackerPower: 40, defenderDefense: 10, multiplier: 1, isCrit: true });

  assert.ok(combo3 > base, '3rd combo hit should deal more damage than 1st');
  assert.ok(blocked < base * 0.3, 'blocking should sharply reduce damage');
  assert.ok(counter > base * 1.5, 'counterattack should strongly boost damage');
  assert.ok(crit > base, 'crit should boost damage');
  assert.ok(calculateDamage({ attackerPower: 1, defenderDefense: 100, multiplier: 1 }) >= 1);
});

test('grantXp levels up and awards skill points cleanly', () => {
  const s = makeBaseStats();
  const res = grantXp(s, xpForLevel(1) + 10);
  assert.equal(res.levelsGained, 1);
  assert.equal(res.stats.level, 2);
  assert.equal(res.stats.skillPoints, 4);
  assert.equal(res.stats.hp, res.stats.maxHp);
  assert.ok(res.stats.str > s.str);
});

test('spendSkillPoint consumes one point and upgrades stat', () => {
  const s = makeBaseStats();
  const up = spendSkillPoint(s, 'str');
  assert.ok(up !== null);
  assert.equal(up.skillPoints, 1);
  assert.equal(up.str, s.str + 4);
  const empty = spendSkillPoint({ ...s, skillPoints: 0 }, 'hp');
  assert.equal(empty, null);
});

test('consumeKi and tickKiRegen enforce ki limits including Ikari drain', () => {
  assert.deepEqual(consumeKi(50, 30), { ok: true, ki: 20 });
  assert.deepEqual(consumeKi(10, 30), { ok: false, ki: 10 });
  const regen = tickKiRegen(20, 100, 1, true, false);
  assert.ok(regen > 50);
  const drained = tickKiRegen(80, 100, 2, false, true);
  assert.ok(drained < 80);
});

test('computeEffectiveStats applies equipment and Ikari Form multiplier', () => {
  const base = makeBaseStats();
  const normal = computeEffectiveStats(
    base,
    { uniform: 'rebirth_gi', wrist: null, charm: null },
    (id) => (id === 'rebirth_gi' ? { str: 5, def: 4, ki: 3, spd: 2, hp: 20 } : { str: 0, def: 0, ki: 0, spd: 0, hp: 0 }),
    false
  );
  const ikari = computeEffectiveStats(
    base,
    { uniform: 'rebirth_gi', wrist: null, charm: null },
    (id) => (id === 'rebirth_gi' ? { str: 5, def: 4, ki: 3, spd: 2, hp: 20 } : { str: 0, def: 0, ki: 0, spd: 0, hp: 0 }),
    true
  );
  assert.equal(normal.str, base.str + 5);
  assert.ok(ikari.str > normal.str * 2);
  assert.ok(ikari.kiPow > normal.kiPow * 2);
});

test('circle-rect collision pushes actor outside solid tile', () => {
  const rect = { x: 100, y: 100, w: 32, h: 32 };
  const hit = resolveCircleRectCollision(95, 116, 12, rect);
  assert.equal(hit.collided, true);
  assert.ok(hit.x <= 88.1);
  const miss = resolveCircleRectCollision(60, 60, 10, rect);
  assert.equal(miss.collided, false);
});

test('save validation migrates v1 saves to v2 and detects tampering', () => {
  const legacyPartial: Omit<SaveData, 'checksum'> = {
    version: LEGACY_SAVE_VERSION,
    slotId: 'slot1',
    savedAt: '2026-12-29T00:00:00.000Z',
    playTimeSec: 120,
    arc: 'arc1_tournament',
    lifeStage: 'teen',
    mapId: 'yoru_home',
    x: 10,
    y: 10,
    dir: 'down',
    checkpoint: { mapId: 'yoru_home', x: 10, y: 10, dir: 'down' },
    stats: { ...makeBaseStats(), hp: 205, maxHp: 160 },
    inventory: { senzu_bean: 2 },
    equipment: { uniform: 'rebirth_gi', wrist: null, charm: null },
    unlockedSkills: ['ki_blast', 'dragon_pulse'],
    equippedSpecial: 'dragon_pulse',
    flags: { prologue_done: true },
    counters: { herbs_found: 2 },
    openedChests: ['chest_1'],
    collectibles: [],
    discoveredMaps: ['yoru_home'],
    settings: {
      musicVolume: 0.5,
      sfxVolume: 0.7,
      muted: false,
      touchOpacity: 0.75,
      touchScale: 1,
      touchSwap: false,
      showTouchControls: 'auto',
      difficulty: 'balanced',
    },
  };
  const validV1: SaveData = { ...legacyPartial, checksum: computeSaveChecksum(legacyPartial) };
  const migrated = validateSaveData(validV1);
  assert.ok(migrated !== null);
  assert.equal(migrated.version, SAVE_VERSION);
  assert.equal(migrated.stats.hp, 205, 'equipment HP headroom should be preserved');
  assert.deepEqual(migrated.spawnRegistry, {});
  assert.deepEqual(migrated.brokenDestructibles, []);
  assert.deepEqual(migrated.rewardedQuests, []);
  assert.equal(migrated.trackedQuestId, null);
  assert.equal(migrated.flags.prologue_done, true);
  assert.equal(migrated.counters.herbs_found, 2);

  const tampered: SaveData = { ...validV1, stats: { ...validV1.stats, zeni: 9999999 } };
  assert.equal(validateSaveData(tampered), null);
});

test('narrative power levels, boss phases, difficulty, tile solidity, PT-BR labels, and AI policies', () => {
  assert.equal(isNarrativePowerMatch('timeskip'), 12800);
  assert.equal(isNarrativePowerMatch('arc4_brothers'), 45300);
  assert.equal(getBossPhase(90, 100, 3), 1);
  assert.equal(getBossPhase(50, 100, 3), 2);
  assert.equal(getBossPhase(20, 100, 3), 3);
  assert.ok(getDifficultyMultiplier('story', 'enemy') < getDifficultyMultiplier('balanced', 'enemy'));
  assert.ok(getDifficultyMultiplier('balanced', 'enemy') < getDifficultyMultiplier('saiyan', 'enemy'));
  assert.ok(getDifficultyMultiplier('story', 'player') > getDifficultyMultiplier('balanced', 'player'));
  assert.equal(isSolidTile('cliff'), true);
  assert.equal(isSolidTile('grass'), false);
  assert.equal(clampDt(5), 0.05);
  assert.equal(pickEnemyPolicy('bandit_blaster', 20, 120, 1), 'retreat');
  assert.equal(pickEnemyPolicy('crater_charger', 90, 80, 1), 'charge');
  assert.equal(pickEnemyPolicy('training_dummy', 10, 40, 1), 'idle');
  assert.equal(pickEnemyPolicy('forest_wolf', 80, 50, 0.5), 'strafe');
  assert.equal(pickEnemyPolicy('abel_return_boss', 110, 100, 0.6), 'charge');
  assert.equal(getArcLabel('prologue'), 'Prólogo · A Criança que Caiu na Terra');
  assert.equal(getArcLabel('final_rebirth'), 'Arco Final · O Sacrifício de Liam');
});
