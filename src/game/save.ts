import { computeSaveChecksum, SAVE_VERSION, validateSaveData, xpForLevel } from './rules';
import type { GameSettings, SaveData } from './types';

const SLOT_PREFIX = 'dbl_saiyan_legacy_slot_';
const SETTINGS_KEY = 'dbl_saiyan_legacy_settings';

export const DEFAULT_SETTINGS: GameSettings = {
  musicVolume: 0.42,
  sfxVolume: 0.68,
  muted: false,
  touchOpacity: 0.78,
  touchScale: 1,
  touchSwap: false,
  showTouchControls: 'auto',
  difficulty: 'balanced',
  debugOverlay: false,
};

export function createInitialSave(settings: GameSettings = DEFAULT_SETTINGS): SaveData {
  const base: Omit<SaveData, 'checksum'> = {
    version: SAVE_VERSION,
    slotId: 'autosave',
    savedAt: new Date().toISOString(),
    playTimeSec: 0,
    arc: 'prologue',
    lifeStage: 'child',
    mapId: 'yoru_home',
    x: 11,
    y: 11,
    dir: 'down',
    checkpoint: { mapId: 'yoru_home', x: 11, y: 11, dir: 'down' },
    stats: {
      level: 1,
      xp: 0,
      xpToNext: xpForLevel(1),
      hp: 165,
      maxHp: 165,
      ki: 100,
      maxKi: 100,
      str: 18,
      def: 10,
      kiDef: 9,
      kiPow: 16,
      spd: 12,
      skillPoints: 2,
      powerLevelNarrative: 180,
      zeni: 180,
      bulmaBond: 0,
      gohanBond: 0,
      abelBond: 0,
      yoruBond: 0,
    },
    inventory: {
      herb_tea: 3,
      rice_ball: 2,
      ki_tonic: 1,
      rebirth_gi: 1,
      cloth_wraps: 1,
      yoru_ribbon: 1,
    },
    equipment: {
      uniform: 'rebirth_gi',
      wrist: 'cloth_wraps',
      charm: 'yoru_ribbon',
    },
    unlockedSkills: ['ki_blast'],
    equippedSpecial: 'ki_blast',
    flags: {},
    counters: {
      herbs_gathered: 0,
      coils_gathered: 0,
      enemies_defeated: 0,
      damage_taken: 0,
    },
    openedChests: [],
    collectibles: [],
    discoveredMaps: ['yoru_home'],
    spawnRegistry: {},
    brokenDestructibles: [],
    rewardedQuests: [],
    trackedQuestId: null,
    kaiokenLevel: 0,
    maxKaiokenUnlocked: 0,
    abelZenkaiStage: 0,
    abelPowerLevel: 41000,
    lssjUnlocked: false,
    lssjFpUnlocked: false,
    lssj2Unlocked: false,
    lssj3Unlocked: false,
    abelLssjUnlocked: false,
    abelLssj2Unlocked: false,
    ssjIkariUnlocked: false,
    lssjIkari2Unlocked: false,
    liabelUnlocked: false,
    ssj4Unlocked: false,
    equippedTransform: 'base',
    namekDragonBalls: 0,
    liamDead: false,
    playableCharacter: 'liam',
    datingBulma: false,
    zOrbs: 40,
    skillLevels: {},
    activeMealBuff: null,
    trainingCompleted: [],
    settings: { ...settings },
  };
  return { ...base, checksum: computeSaveChecksum(base) };
}

export function saveToSlot(slotId: string, data: Omit<SaveData, 'checksum' | 'slotId' | 'savedAt'>): SaveData | null {
  try {
    const full: Omit<SaveData, 'checksum'> = {
      ...data,
      version: SAVE_VERSION,
      slotId,
      savedAt: new Date().toISOString(),
    };
    const wrapped: SaveData = { ...full, checksum: computeSaveChecksum(full) };
    localStorage.setItem(SLOT_PREFIX + slotId, JSON.stringify(wrapped));
    return wrapped;
  } catch {
    return null;
  }
}

export function loadFromSlot(slotId: string): SaveData | null {
  try {
    const raw = localStorage.getItem(SLOT_PREFIX + slotId);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return validateSaveData(parsed);
  } catch {
    return null;
  }
}

export function deleteSlot(slotId: string): void {
  try {
    localStorage.removeItem(SLOT_PREFIX + slotId);
  } catch {
    // ignore storage failures
  }
}

export interface SaveSlotSummary {
  slotId: string;
  label: string;
  save: SaveData | null;
}

export function listSaveSlots(): SaveSlotSummary[] {
  const slots = [
    { slotId: 'autosave', label: 'Salvamento Automático' },
    { slotId: 'slot1', label: 'Espaço 1' },
    { slotId: 'slot2', label: 'Espaço 2' },
    { slotId: 'slot3', label: 'Espaço 3' },
  ];
  return slots.map((s) => ({ ...s, save: loadFromSlot(s.slotId) }));
}

export function getMostRecentSave(): SaveData | null {
  const valid = listSaveSlots()
    .map((s) => s.save)
    .filter((s): s is SaveData => s !== null);
  if (valid.length === 0) return null;
  valid.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime());
  return valid[0];
}

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function persistSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}
