export type GameScreen = 'title' | 'playing' | 'paused' | 'gameover' | 'ending';

export type Direction = 'down' | 'up' | 'left' | 'right';

export type TransformId =
  | 'base'
  | 'ikari'
  | 'kaioken'
  | 'lssj'
  | 'lssj_fp'
  | 'lssj2'
  | 'lssj3'
  | 'ssj_ikari'
  | 'lssj_ikari2'
  | 'ssj4';

export type CharacterId =
  | 'liam'
  | 'liam_baby'
  | 'liam_toddler'
  | 'liam_child'
  | 'liam_teen'
  | 'liam_torn'
  | 'liam_ikari'
  | 'liam_kaioken'
  | 'liam_lssj'
  | 'liam_lssj_fp'
  | 'liam_lssj2'
  | 'liam_lssj3'
  | 'liam_ssj4'
  | 'liam_reborn'
  | 'yoru'
  | 'yoru_holding_baby'
  | 'abel'
  | 'abel_lssj'
  | 'abel_lssj2'
  | 'abel_ssj_ikari'
  | 'liabel'
  | 'liabel_lssj_ikari2'
  | 'goku'
  | 'goku_ssj'
  | 'goku_child'
  | 'piccolo'
  | 'gohan'
  | 'bulma'
  | 'bulma_teen'
  | 'kuririn'
  | 'trunks_kid'
  | 'trunks_future'
  | 'hana'
  | 'raditz'
  | 'nappa'
  | 'vegeta'
  | 'great_ape_vegeta'
  | 'kaiosama'
  | 'kami'
  | 'dende'
  | 'moori'
  | 'frieza_1'
  | 'frieza_2'
  | 'frieza_3'
  | 'frieza_final'
  | 'frieza_wounded'
  | 'mecha_frieza'
  | 'king_cold'
  | 'android_17'
  | 'android_19'
  | 'android_20'
  | 'cell_perfect'
  | 'cell_jr'
  | 'dodoria'
  | 'zarbon'
  | 'ginyu'
  | 'recoome'
  | 'burter'
  | 'jeice'
  | 'guldo'
  | 'frieza_soldier'
  | 'announcer'
  | 'merchant'
  | 'elder'
  | 'fighter_a'
  | 'fighter_b'
  | 'fighter_c'
  | 'fighter_d'
  | 'villager_kid'
  | 'civilian_a'
  | 'civilian_b'
  | 'goten'
  | 'bra'
  | 'ayame'
  | 'renji_kid'
  | 'majin_buu'
  | 'good_buu'
  | 'buutenks'
  | 'buuhan'
  | 'kid_buu'
  | 'vegetto'
  | 'mr_satan'
  | 'junior_fighter_a'
  | 'junior_fighter_b'
  | 'yoru_tourney_rival';

export type Expression =
  | 'neutral'
  | 'happy'
  | 'angry'
  | 'determined'
  | 'shocked'
  | 'sad'
  | 'injured'
  | 'smiling'
  | 'worried'
  | 'tired'
  | 'scared'
  | 'affectionate'
  | 'annoyed'
  | 'emotional'
  | 'crying'
  | 'sleeping';

export type StoryArc =
  | 'prologue'
  | 'arc1_tournament'
  | 'timeskip'
  | 'arc2_raditz'
  | 'arc3_invasion'
  | 'arc4_brothers'
  | 'arc5_great_ape'
  | 'final_rebirth'
  | 'arc1_5_aftermath'
  | 'arc2_king_kai'
  | 'arc2_namek'
  | 'arc2_epilogue'
  | 'arc3_nova_geracao'
  | 'arc3_androids'
  | 'arc3_cell_games'
  | 'arc3_epilogue'
  | 'arc4_seven_years'
  | 'arc4_reunion'
  | 'arc4_tournament_25'
  | 'arc4_brothers_duel'
  | 'arc4_kids_training'
  | 'arc4_majin_buu'
  | 'arc4_abel_ikari'
  | 'arc4_buutenks'
  | 'arc4_buuhan_fusion'
  | 'arc4_kid_buu'
  | 'arc4_epilogue_reborn';

export type TileType =
  | 'grass'
  | 'grass_flower'
  | 'tall_grass'
  | 'dirt'
  | 'sand'
  | 'stone_floor'
  | 'wood_floor'
  | 'tatami'
  | 'water'
  | 'deep_water'
  | 'cliff'
  | 'wall_wood'
  | 'wall_stone'
  | 'roof_red'
  | 'roof_blue'
  | 'tree'
  | 'bamboo'
  | 'rock'
  | 'arena_floor'
  | 'arena_edge'
  | 'arena_crowd'
  | 'canyon_ground'
  | 'canyon_wall'
  | 'crater'
  | 'bridge'
  | 'shrine'
  | 'fence'
  | 'lamp'
  | 'lab_floor'
  | 'lab_wall'
  | 'namek_grass'
  | 'namek_water'
  | 'namek_tree'
  | 'namek_rock'
  | 'namek_village_floor'
  | 'namek_house'
  | 'frieza_floor'
  | 'frieza_wall'
  | 'kai_grass'
  | 'kai_road'
  | 'snake_way'
  | 'space_floor'
  | 'space_wall';

export interface MapPortal {
  id: string;
  x: number; // tile col
  y: number; // tile row
  w: number;
  h: number;
  targetMap: string;
  targetX: number; // tile col
  targetY: number; // tile row
  direction: Direction;
  label?: string;
  requiredFlag?: string;
  blockedMessage?: string;
}

export interface MapChest {
  id: string;
  x: number; // tile col
  y: number; // tile row
  itemId?: string;
  itemQty?: number;
  zeni?: number;
  collectibleId?: string;
  requiredFlag?: string;
}

export interface MapDestructible {
  id: string;
  x: number; // tile col
  y: number; // tile row
  kind: 'crate' | 'pot' | 'boulder' | 'bush';
  dropType?: 'hp' | 'ki' | 'zeni' | 'herb' | 'part';
}

export interface MapNpcDef {
  id: string;
  character: CharacterId;
  name: string;
  x: number; // tile col
  y: number; // tile row
  dir: Direction;
  visibleWhenFlag?: string;
  hiddenWhenFlag?: string;
  patrol?: { x: number; y: number }[];
  dialogueId?: string;
  shop?: boolean;
  isTrainer?: boolean;
  isTravelShrine?: boolean;
  label?: string;
  ambientLines?: string[];
}

export type SpawnLifecycleStatus = 'alive' | 'defeated' | 'waiting_respawn' | 'eligible';

export interface SpawnRecord {
  status: SpawnLifecycleStatus;
  defeatedAtSec: number;
  respawnAtSec: number;
  lastSeenAtSec: number;
}

export interface MapEnemySpawn {
  id: string;
  kind: EnemyKind;
  x: number; // tile col
  y: number; // tile row
  respawns?: boolean;
  respawnCooldownSec?: number;
  visibleWhenFlag?: string;
  hiddenWhenFlag?: string;
  isBoss?: boolean;
  bossTriggerFlag?: string;
  onDefeatFlag?: string;
  onDefeatCutscene?: string;
}

export type EnemyKind =
  | 'training_dummy'
  | 'forest_wolf'
  | 'bandit_brawler'
  | 'bandit_blaster'
  | 'crater_charger'
  | 'saibaman'
  | 'dojo_challenger_1'
  | 'dojo_challenger_2'
  | 'yoru_spar'
  | 'goku_child_spar'
  | 'tourney_speedster'
  | 'tourney_monk'
  | 'tournament_f1'
  | 'tournament_f2'
  | 'abel_tournament'
  | 'raditz_boss'
  | 'gohan_spar'
  | 'nappa_boss'
  | 'abel_return_boss'
  | 'great_ape_vegeta_boss'
  | 'bubbles_trial'
  | 'king_kai_spar'
  | 'frieza_soldier'
  | 'dodoria_boss'
  | 'zarbon_boss'
  | 'guldo_boss'
  | 'recoome_boss'
  | 'burter_boss'
  | 'jeice_boss'
  | 'ginyu_boss'
  | 'frieza_1_boss'
  | 'frieza_2_boss'
  | 'frieza_3_boss'
  | 'frieza_final_boss'
  | 'mecha_frieza_boss'
  | 'king_cold_boss'
  | 'android_17_spar'
  | 'android_19_boss'
  | 'android_20_boss'
  | 'cell_perfect_boss'
  | 'cell_jr_boss'
  | 'cell_super_boss'
  | 'junior_rival_a'
  | 'junior_rival_b'
  | 'yoru_rival_1'
  | 'yoru_rival_2'
  | 'abel_tourney25_base'
  | 'abel_tourney25_lssj'
  | 'abel_tourney25_lssj2'
  | 'majin_buu_boss'
  | 'buutenks_boss'
  | 'buuhan_boss'
  | 'kid_buu_boss';

export interface EnemyArchetype {
  kind: EnemyKind;
  name: string;
  sprite: CharacterId | 'wolf' | 'bandit_brawler' | 'bandit_blaster' | 'crater_charger' | 'saibaman' | 'dummy';
  behavior: 'dummy' | 'chaser' | 'ranged' | 'charger' | 'flanker' | 'boss';
  maxHp: number;
  damage: number;
  defense: number;
  kiDefense?: number;
  speed: number;
  xp: number;
  zeni: number;
  radius: number;
  attackRange: number;
  aggroRange: number;
  attackCooldown: number;
  telegraphTime: number;
  isBoss?: boolean;
  powerLevel?: number;
  phases?: number;
  phaseHpBars?: number[];
  colorTint?: string;
}

export interface WorldMapDef {
  id: string;
  name: string;
  subtitle: string;
  width: number; // tiles
  height: number; // tiles
  music: string;
  ambient: 'leaves' | 'dust' | 'embers' | 'petals' | 'none';
  timeTint?: 'dawn' | 'day' | 'dusk' | 'storm' | 'night';
  fastTravel?: boolean;
  fastTravelFlag?: string;
  tiles: string[]; // row strings mapped to TileType
  portals: MapPortal[];
  npcs: MapNpcDef[];
  chests: MapChest[];
  destructibles: MapDestructible[];
  spawns: MapEnemySpawn[];
  storyTriggers?: StoryTrigger[];
}

export interface StoryTrigger {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  requiredFlag?: string;
  unlessFlag?: string;
  cutsceneId: string;
  setFlag?: string;
}

export type ItemCategory = 'consumable' | 'equipment' | 'key';

export interface ItemDef {
  id: string;
  name: string;
  category: ItemCategory;
  desc: string;
  price: number;
  healHp?: number;
  healKi?: number;
  buffStr?: number;
  slot?: 'uniform' | 'wrist' | 'charm';
  strBonus?: number;
  defBonus?: number;
  kiBonus?: number;
  spdBonus?: number;
  hpBonus?: number;
}

export interface SkillDef {
  id: string;
  name: string;
  jpSub?: string;
  keyLabel: string;
  kiCost: number;
  cooldown: number;
  powerMult: number;
  desc: string;
  unlockFlag?: string;
  unlockLevel?: number;
  type: 'projectile' | 'beam' | 'dash' | 'transform' | 'nova';
  color: string;
}

export interface QuestDef {
  id: string;
  title: string;
  kind: 'main' | 'side';
  arc: StoryArc;
  summary: string;
  objective: string;
  nextStep?: string;
  locationName?: string;
  targetMap?: string;
  targetNpc?: string;
  targetNpcName?: string;
  targetChestId?: string;
  targetSpawnId?: string;
  targetCount?: number;
  progressKey?: string;
  progressFlags?: string[];
  rewardXp: number;
  rewardZeni: number;
  rewardItem?: string;
  visibleWhenFlag?: string;
  completedWhenFlag: string;
  stageId?: string;
  mandatoryForStage?: string;
  involvedCharacters?: string[];
}

export interface DialogueChoice {
  label: string;
  next?: string;
  setFlag?: string;
  giveItem?: string;
  startCutscene?: string;
  affection?: number;
  bondKey?: 'bulmaBond' | 'gohanBond' | 'abelBond' | 'yoruBond';
  action?: 'shop' | 'heal' | 'register_tournament' | 'start_spar' | 'travel';
  trainingChallenge?: string;
}

export interface DialogueContext {
  playableCharacter: 'liam' | 'abel' | 'hana' | 'gohan' | 'yoru' | 'trunks_kid' | 'liabel';
  arc: StoryArc;
  lifeStage: 'child' | 'teen' | 'adult';
  datingBulma: boolean;
  liamDead: boolean;
}

export interface DialogueLine {
  speaker: string;
  character?: CharacterId;
  expression?: Expression;
  text: string;
  useKeyPortrait?: boolean;
  choices?: DialogueChoice[];
}

export type CutsceneEmote = '!' | '?' | 'heart' | 'music' | 'anger' | 'dots' | 'spark' | 'sweat';

export type CutscenePropKind =
  | 'saiyan_pod'
  | 'saiyan_pod_wreck'
  | 'crib'
  | 'blanket'
  | 'bowl'
  | 'toy_ball'
  | 'smoke_plume'
  | 'lantern'
  | 'wood_bundle'
  | 'tea_set'
  | 'training_stick'
  | 'crater_glow'
  | 'capsule_ship'
  | 'frieza_ship'
  | 'dragon_ball'
  | 'namek_dragon_ball'
  | 'porunga'
  | 'shenron'
  | 'genkidama'
  | 'death_beam'
  | 'scouter_crack'
  | 'gravity_ring'
  | 'memorial_stone'
  | 'bubbles_rock'
  | 'healing_pod'
  | 'namek_hut'
  | 'liam_jacket'
  | 'capsule_car'
  | 'road_boulder'
  | 'future_pod'
  | 'tempest_orb'
  | 'family_table'
  | 'flower_bouquet'
  | 'torn_gi'
  | 'cell_ring_pillar';

export type CutsceneAction =
  | { type: 'dialogue'; speaker: string; character?: CharacterId; expression?: Expression; text: string; useKeyPortrait?: boolean }
  | { type: 'move'; actor: string; x: number; y: number; duration: number; dir?: Direction; run?: boolean; async?: boolean }
  | { type: 'face'; actor: string; dir: Direction }
  | { type: 'emote'; actor: string; emote: CutsceneEmote; duration: number }
  | { type: 'spawn'; actor: string; character: CharacterId; x: number; y: number; dir?: Direction; name?: string }
  | { type: 'setCharacter'; actor: string; character: CharacterId }
  | { type: 'remove'; actor: string }
  | {
      type: 'anim';
      actor: string;
      anim:
        | 'attack'
        | 'charge'
        | 'blast'
        | 'hit'
        | 'kneel'
        | 'transform'
        | 'smile'
        | 'idle'
        | 'leap'
        | 'sit'
        | 'stand'
        | 'fall'
        | 'ready'
        | 'bow'
        | 'wave'
        | 'run'
        | 'hold_baby'
        | 'cradle'
        | 'crawl'
        | 'wobble_walk'
        | 'sleep'
        | 'cry'
        | 'reach'
        | 'tired'
        | 'comfort'
        | 'scared'
        | 'laugh';
      duration: number;
      async?: boolean;
      holdPose?: boolean;
    }
  | { type: 'camera'; x: number; y: number; duration: number; zoom?: number; reset?: boolean }
  | {
      type: 'effect';
      kind:
        | 'flash'
        | 'shake'
        | 'aura_burst'
        | 'beam'
        | 'explosion'
        | 'pod_land'
        | 'impact'
        | 'smoke'
        | 'light_burst'
        | 'season_leaves'
        | 'season_snow'
        | 'season_petals'
        | 'fireflies'
        | 'kaioken_burst'
        | 'lssj_lightning'
        | 'genkidama_charge'
        | 'death_beam';
      x?: number;
      y?: number;
      tx?: number;
      ty?: number;
      color?: string;
      duration: number;
      async?: boolean;
    }
  | { type: 'pod_crash'; x: number; y: number; duration: number; async?: boolean }
  | { type: 'prop'; id: string; kind: CutscenePropKind; x: number; y: number; open?: boolean; glow?: boolean; remove?: boolean }
  | { type: 'tint'; tint: 'night' | 'dawn' | 'day' | 'dusk' | 'warm_indoor' | 'storm' | 'namek_day' | 'namek_storm' | 'otherworld' | 'space' | 'crimson' | 'none'; alpha?: number; duration: number; async?: boolean }
  | { type: 'fade'; to: number; color?: string; duration: number; async?: boolean }
  | {
      type: 'sky_cut';
      kind:
        | 'night_sky_pod'
        | 'moonlight_crater'
        | 'home_seasons_spring'
        | 'home_seasons_summer'
        | 'home_seasons_autumn'
        | 'home_seasons_winter'
        | 'space_launch'
        | 'space_voyage'
        | 'namek_orbit'
        | 'namek_explosion'
        | 'porunga_sky'
        | 'shenron_sky'
        | 'otherworld_snake_way'
        | 'lssj_aura_sky'
        | 'sunset_memorial'
        | 'dawn_couple'
        | 'mecha_arrival_sky'
        | 'cell_games_sky'
        | 'genkidama_sky'
        | 'tempest_blast_sky'
        | 'trio_kamehameha_sky'
        | 'liam_sacrifice_sky'
        | 'family_dawn_sky'
        | 'reunion_kiss_sky'
        | 'lssj3_awaken_sky'
        | 'ssj_ikari_sky'
        | 'shine_break_sky'
        | 'liabel_fusion_sky'
        | 'genkidama_struggle_sky'
        | 'ssj4_daima_sky'
        | 'dragon_fist_sky'
        | 'reborn_epilogue_sky'
        | 'none';
      duration: number;
      async?: boolean;
    }
  | { type: 'banner'; title: string; subtitle?: string; duration: number }
  | { type: 'music'; track: string }
  | { type: 'ambience'; kind: 'night_forest' | 'indoor_warm' | 'none' }
  | { type: 'setFlag'; flag: string; value?: boolean }
  | { type: 'setPlayable'; hero: 'liam' | 'abel' | 'hana' | 'gohan' | 'yoru' | 'trunks_kid' | 'liabel' }
  | { type: 'grantZenkai'; stage: number; powerLevel?: number }
  | { type: 'setKaioken'; level: 0 | 2 | 3 | 5 | 10 | 20 | 25; maxUnlocked?: 0 | 2 | 3 | 5 | 10 | 20 | 25 }
  | { type: 'unlockLssj' }
  | { type: 'unlockLssjFp' }
  | { type: 'unlockLssj2' }
  | { type: 'unlockLssj3' }
  | { type: 'unlockAbelLssj' }
  | { type: 'unlockAbelLssj2' }
  | { type: 'unlockAbelSsjIkari' }
  | { type: 'unlockLiabelFusion' }
  | { type: 'unlockSsj4' }
  | { type: 'fly_move'; actor: string; x: number; y: number; duration: number; dir?: Direction; async?: boolean }
  | { type: 'unlockSkill'; skillId: string }
  | { type: 'healFull' }
  | { type: 'timeskip'; stage: 'child' | 'teen' | 'adult'; powerLevel: number; levelBoost?: number }
  | { type: 'teleport'; mapId: string; x: number; y: number; dir?: Direction }
  | { type: 'startBoss'; spawnId: string }
  | { type: 'ending' }
  | { type: 'wait'; duration: number }
  | { type: 'sfx'; id: string };

export interface CutsceneDef {
  id: string;
  title?: string;
  actions: CutsceneAction[];
  onCompleteFlag?: string;
  onCompleteCutscene?: string;
  onCompleteMap?: { mapId: string; x: number; y: number; dir?: Direction };
  noLetterbox?: boolean;
}

export interface PlayerStats {
  level: number;
  xp: number;
  xpToNext: number;
  hp: number;
  maxHp: number;
  ki: number;
  maxKi: number;
  str: number;
  def: number;
  kiDef?: number;
  kiPow: number;
  spd: number;
  skillPoints: number;
  powerLevelNarrative: number;
  zeni: number;
  bulmaBond: number;
  gohanBond: number;
  abelBond: number;
  yoruBond?: number;
}

export interface ActiveMealBuff {
  id: string;
  name: string;
  strMult: number;
  defMult: number;
  kiDefMult: number;
  kiPowMult: number;
  spdMult: number;
  remainingSec: number;
}

export interface EquipmentState {
  uniform: string | null;
  wrist: string | null;
  charm: string | null;
}

export interface GameSettings {
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  touchOpacity: number;
  touchScale: number;
  touchSwap: boolean;
  showTouchControls: 'auto' | 'always' | 'off';
  difficulty: 'story' | 'balanced' | 'saiyan';
  debugOverlay?: boolean;
}

export interface SaveData {
  version: number;
  checksum: number;
  slotId: string;
  savedAt: string;
  playTimeSec: number;
  arc: StoryArc;
  lifeStage: 'child' | 'teen' | 'adult';
  mapId: string;
  x: number;
  y: number;
  dir: Direction;
  checkpoint: { mapId: string; x: number; y: number; dir: Direction };
  stats: PlayerStats;
  inventory: Record<string, number>;
  equipment: EquipmentState;
  unlockedSkills: string[];
  equippedSpecial: string;
  flags: Record<string, boolean>;
  counters: Record<string, number>;
  openedChests: string[];
  collectibles: string[];
  discoveredMaps: string[];
  spawnRegistry?: Record<string, SpawnRecord>;
  brokenDestructibles?: string[];
  rewardedQuests?: string[];
  trackedQuestId?: string | null;
  kaiokenLevel?: 0 | 2 | 3 | 5 | 10 | 20 | 25;
  maxKaiokenUnlocked?: number;
  abelZenkaiStage?: number;
  abelPowerLevel?: number;
  lssjUnlocked?: boolean;
  lssjFpUnlocked?: boolean;
  lssj2Unlocked?: boolean;
  lssj3Unlocked?: boolean;
  abelLssjUnlocked?: boolean;
  abelLssj2Unlocked?: boolean;
  ssjIkariUnlocked?: boolean;
  lssjIkari2Unlocked?: boolean;
  liabelUnlocked?: boolean;
  ssj4Unlocked?: boolean;
  equippedTransform?: TransformId;
  namekDragonBalls?: number;
  liamDead?: boolean;
  playableCharacter?: 'liam' | 'abel' | 'hana' | 'gohan' | 'yoru' | 'trunks_kid' | 'liabel';
  datingBulma?: boolean;
  zOrbs?: number;
  skillLevels?: Record<string, number>;
  activeMealBuff?: ActiveMealBuff | null;
  trainingCompleted?: string[];
  settings: GameSettings;
}

export interface StageGateQuestRef {
  id: string;
  title: string;
  completed: boolean;
  locationName: string;
  targetMap: string;
  targetNpc?: string;
  targetNpcName?: string;
  involvedCharacters: string[];
  objective: string;
}

export interface StageGateSnapshot {
  stageId: string;
  stageNumber: number;
  title: string;
  unlockCondition: string;
  completedCount: number;
  totalCount: number;
  allMandatoryDone: boolean;
  pendingQuests: StageGateQuestRef[];
  completedQuests: StageGateQuestRef[];
  missingSafetyWarnings: string[];
}

export interface HudSnapshot {
  screen: GameScreen;
  mapId: string;
  mapName: string;
  arc: StoryArc;
  arcLabel: string;
  lifeStage: 'child' | 'teen' | 'adult';
  hp: number;
  maxHp: number;
  ghostHp: number;
  ki: number;
  maxKi: number;
  level: number;
  xp: number;
  xpToNext: number;
  powerLevel: number;
  zeni: number;
  skillPoints: number;
  transformed: boolean;
  ikariUnlocked: boolean;
  comboCount: number;
  equippedSpecial: string;
  specialCooldown: number;
  specialMaxCooldown: number;
  dodgeCooldown: number;
  blastCooldown: number;
  unlockedSkills: string[];
  activeQuestId: string | null;
  activeQuestKind: 'main' | 'side';
  activeQuestTitle: string;
  activeQuestObjective: string;
  activeQuestNextStep: string | null;
  activeQuestLocation: string | null;
  activeQuestProgress: { current: number; target: number } | null;
  interactPrompt: string | null;
  areaBanner: { title: string; subtitle: string; alpha: number } | null;
  boss: {
    name: string;
    hp: number;
    maxHp: number;
    phaseMaxHp: number;
    ghostHp: number;
    phase: number;
    phases: number;
    powerLevel?: number;
  } | null;
  toast: string | null;
  dialogue: {
    speaker: string;
    character?: CharacterId;
    expression: Expression;
    text: string;
    fullText: string;
    useKeyPortrait?: boolean;
    choices?: DialogueChoice[];
    isCutscene: boolean;
  } | null;
  beamClash: {
    bossName: string;
    playerSkillName: string;
    bossSkillName: string;
    progress: number;
    timeRemaining: number;
    maxTime: number;
    pressCount: number;
    outcome: 'ongoing' | 'win' | 'lose' | 'draw';
  } | null;
  letterbox: boolean;
  shopOpen: boolean;
  travelOpen: boolean;
  muted: boolean;
  canTransform: boolean;
  isLowHp: boolean;
  saveFlash: boolean;
  enemiesDefeated: number;
  collectiblesCount: number;
  damageTaken: number;
  playTimeSec: number;
  playableCharacter?: 'liam' | 'abel' | 'hana' | 'gohan' | 'yoru' | 'trunks_kid' | 'liabel';
  kaiokenLevel?: number;
  maxKaiokenUnlocked?: number;
  lssjUnlocked?: boolean;
  lssjFpUnlocked?: boolean;
  lssj2Unlocked?: boolean;
  lssj3Unlocked?: boolean;
  abelLssjUnlocked?: boolean;
  abelLssj2Unlocked?: boolean;
  ssjIkariUnlocked?: boolean;
  lssjIkari2Unlocked?: boolean;
  liabelUnlocked?: boolean;
  ssj4Unlocked?: boolean;
  lssjActive?: boolean;
  equippedTransform?: TransformId;
  activeTransform?: TransformId;
  unlockedTransforms?: TransformId[];
  abelZenkaiStage?: number;
  namekDragonBalls?: number;
  datingBulma?: boolean;
  zOrbs?: number;
  kiDef?: number;
  activeMealBuff?: { name: string; remainingSec: number } | null;
  trainingHud?: { title: string; progress: number; target: number; timeLeft: number } | null;
  activeStageGate?: StageGateSnapshot | null;
  buuRegenNotice?: string | null;
  yoruSupportActive?: boolean;
  endingTitle?: string | null;
  canContinueToArc4?: boolean;
  debugStats?: {
    fps: number;
    updateMs: number;
    entities: number;
    particles: number;
    enemies: number;
    stashedEnemies: number;
    cutsceneId: string | null;
    bossActive: boolean;
  } | null;
}
