import { gameAudio } from './audio';
import { ENEMY_ARCHETYPES, getItemBonuses, ITEMS, SHOP_STOCK_CAMP, SHOP_STOCK_TOWN, SKILLS } from './data/characters';
import { decodeTile, FAST_TRAVEL_NODES, WORLD_MAPS } from './data/maps';
import { QUESTS } from './data/quests';
import { CUTSCENES, DIALOGUES } from './data/story';
import {
  canUpgradeSkillNode,
  computeSkillTreeBonuses,
  getBondBonuses,
  getUnlockedTransforms,
  isTransformUnlocked,
  MEAL_BUFFS,
  SKILL_TREE_NODES,
  TRAINING_CHALLENGES,
  TRANSFORMATIONS,
} from './data/progression';
import {
  calculateDamage,
  clampDt,
  computeAttackRecoveryMult,
  computeBlockMitigation,
  computeBossDamageTaken,
  computeDashCooldownMult,
  computeDynamicPowerLevel,
  computeEffectiveStats,
  computeGuardBreakBonus,
  computeKiEfficiencyMult,
  computeStrComboBonus,
  computeStrCritBonus,
  computeTransformDrainMult,
  consumeKi,
  getAbelZenkaiStats,
  getArcLabel,
  getBaseCharacterFamily,
  getBossAiTuning,
  getBossPhase,
  getDifficultyMultiplier,
  getKaiokenProfile,
  getNextKaiokenTier,
  grantXp,
  isSolidTile,
  pickEnemyPolicy,
  resolveCircleRectCollision,
  spendSkillPoint,
  tickKiRegen,
  TILE_SIZE,
  TRANSFORM_PROFILES,
  type KaiokenTier,
  type UpgradableAttr,
} from './rules';
import {
  ARC4_STAGE_GATES,
  getActiveArc4StageGate,
  getBlockingGateForCutscene,
  getBlockingGateForPortal,
} from './stageGates';
import {
  beamsShouldClash,
  type BeamClashState,
  createBeamClash,
  getBeamClashPoint,
  pressBeamClash,
  tickBeamClash,
} from './clash';
import {
  createInitialSave,
  DEFAULT_SETTINGS,
  loadSettings,
  persistSettings,
  saveToSlot,
} from './save';
import {
  findNextPortalToMap,
  makeSpawnKey,
  markSpawnAlive,
  markSpawnDefeated,
  MAX_ACTIVE_ENEMIES_PER_MAP,
  releaseStaleAliveSpawns,
  shouldSpawnEnemy,
  tickRespawnTimers,
} from './spawns';
import {
  drawCharacterSprite,
  drawCutsceneProp,
  drawEmoteBubble,
  drawEnemySprite,
  drawTile,
  type CutscenePropRuntime,
} from './sprites';
import {
  drawTileContactShadow,
  drawWorldProp,
  MAP_PROPS,
  type WorldPropDef,
} from './worldArt';
import type {
  CharacterId,
  CutsceneAction,
  CutsceneDef,
  DialogueChoice,
  DialogueContext,
  DialogueLine,
  Direction,
  EnemyArchetype,
  EnemyKind,
  Expression,
  GameScreen,
  GameSettings,
  HudSnapshot,
  MapEnemySpawn,
  SaveData,
  StoryArc,
  TransformId,
  WorldMapDef,
} from './types';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  big?: boolean;
}

interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  friendly: boolean;
  life: number;
  color: string;
  coreColor: string;
  pierce?: boolean;
  kind?: 'blast' | 'dragon' | 'rock';
  hitIds?: Set<string>;
}

interface ActiveBeam {
  x: number;
  y: number;
  angle: number;
  length: number;
  width: number;
  life: number;
  maxLife: number;
  color: string;
  damage: number;
  friendly: boolean;
  tickTimer: number;
  ownerId?: string;
  skillName?: string;
}

interface Afterimage {
  x: number;
  y: number;
  dir: Direction;
  life: number;
  maxLife: number;
  color: string;
}

interface Pickup {
  id: string;
  x: number;
  y: number;
  kind: 'hp' | 'ki' | 'zeni' | 'herb' | 'part' | 'zorb';
  amount: number;
  life: number;
  bob: number;
}

interface DestructibleState {
  id: string;
  x: number;
  y: number;
  kind: 'crate' | 'pot' | 'boulder' | 'bush';
  hp: number;
  dropType?: 'hp' | 'ki' | 'zeni' | 'herb' | 'part';
  broken: boolean;
  flash: number;
}

interface NpcRuntime {
  id: string;
  character: CharacterId;
  name: string;
  x: number;
  y: number;
  dir: Direction;
  walkPhase: number;
  dialogueId?: string;
  shop?: boolean;
  isTravelShrine?: boolean;
  label?: string;
  patrol?: { x: number; y: number }[];
  patrolIdx: number;
  waitTimer: number;
  visible: boolean;
  temp?: boolean;
  anim?: string;
  animTimer?: number;
  holdPose?: boolean;
  emote?: string;
  emoteTimer?: number;
  ambientLines?: string[];
  ambientTimer?: number;
  ambientActiveText?: string;
  ambientActiveTimer?: number;
  baseDir?: Direction;
  greetCooldown?: number;
  peerCooldown?: number;
}

interface CutsceneMove {
  actor: string;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  elapsed: number;
  dur: number;
  dir?: Direction;
  run?: boolean;
  blocking: boolean;
}

interface CutsceneFx {
  kind: 'beam' | 'pod_land' | 'impact';
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  life: number;
  maxLife: number;
}

type EnemyAttackKind = 'melee' | 'ranged' | 'charge' | 'slam' | 'barrage' | 'beam' | 'guard';

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  damage: number;
  color: string;
  hitPlayer: boolean;
}

interface EnemyRuntime {
  id: string;
  spawnId: string;
  spawnKey: string;
  kind: EnemyKind;
  arch: EnemyArchetype;
  x: number;
  y: number;
  vx: number;
  vy: number;
  dir: Direction;
  hp: number;
  maxHp: number;
  ghostHp: number;
  walkPhase: number;
  state: 'idle' | 'windup' | 'recover' | 'charge' | 'guard' | 'ko';
  stateTimer: number;
  cooldown: number;
  hurtFlash: number;
  invuln: number;
  phase: number;
  telegraphAngle: number;
  chargeDirX: number;
  chargeDirY: number;
  koTimer: number;
  onDefeatFlag?: string;
  onDefeatCutscene?: string;
  strafeSign: number;
  pendingAttack: EnemyAttackKind | null;
  slamRadius: number;
  attackPatternIdx: number;
  spawnDef: MapEnemySpawn;
}

interface AmbientFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

const MAX_PARTICLES = 240;
const MAX_PROJECTILES = 80;
const MAX_FLOATS = 48;
const MAX_AFTERIMAGES = 32;

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private onHudUpdate: (snap: HudSnapshot) => void;
  private rafId: number | null = null;
  private lastTs = 0;
  private time = 0;
  private hudEmitTimer = 0;

  // Game state
  private screen: GameScreen = 'title';
  private settings: GameSettings = loadSettings();
  private save: SaveData = createInitialSave(this.settings);
  private map: WorldMapDef = WORLD_MAPS.yoru_home;
  private mapId = 'yoru_home';
  private viewW = 1280;
  private viewH = 720;
  private zoom = 2.0;

  // Player runtime
  private px = 11 * TILE_SIZE + 16;
  private py = 11 * TILE_SIZE + 16;
  private pvx = 0;
  private pvy = 0;
  private pdir: Direction = 'down';
  private pWalk = 0;
  private pInvuln = 0;
  private pHurtFlash = 0;
  private pBlockTimer = 0;
  private pBlocking = false;
  private pCharging = false;
  private pAttackTimer = 0;
  private pAttackStep = 0;
  private pComboResetTimer = 0;
  private pAttackHitSet = new Set<string>();
  private pDodgeTimer = 0;
  private pDodgeCooldown = 0;
  private pBlastCooldown = 0;
  private pSpecialCooldown = 0;
  private pDashCooldown = 0;
  private pAttackBuffer = 0;
  private pTransformed = false;
  private pLssjActive = false;
  private pActiveTransform: TransformId = 'base';
  private pKaiokenLevel: KaiokenTier = 0;
  private pGhostHp = 165;
  private pKneeling = false;
  private pScaleX = 1;
  private pScaleY = 1;
  private pComboCounter = 0;
  private pComboDisplayTimer = 0;
  private pAnim: string | null = null;
  private pAnimTimer = 0;
  private pEmote: string | null = null;
  private pEmoteTimer = 0;

  // Camera & Juice
  private camX = 0;
  private camY = 0;
  private camOverride: { x: number; y: number } | null = null;
  private camZoomOverride: number | null = null;
  private camZoomCurrent = 2.0;
  private trauma = 0;
  private hitstop = 0;
  private flashAlpha = 0;
  private flashColor = '#ffffff';
  private transitionAlpha = 0;

  // Entities & Pools
  private npcs: NpcRuntime[] = [];
  private enemies: EnemyRuntime[] = [];
  private stashedCommonEnemies: EnemyRuntime[] = [];
  private destructibles: DestructibleState[] = [];
  private projectiles: Projectile[] = [];
  private beams: ActiveBeam[] = [];
  private shockwaves: ShockwaveRing[] = [];
  private pickups: Pickup[] = [];
  private floats: FloatingText[] = [];
  private afterimages: Afterimage[] = [];
  private particles: Particle[] = [];
  private particleIdx = 0;
  private ambient: AmbientFlake[] = [];
  private beamClash: BeamClashState | null = null;
  private attackTokensMax = 3;
  private respawnCheckTimer = 0;
  private pendingCutsceneId: string | null = null;
  private pendingCutsceneTimer = 0;
  private chargeAnimTimer = 0;
  private specialSpamCount = 0;
  private specialSpamDecay = 0;
  private meleeSpamCount = 0;
  private meleeSpamDecay = 0;
  private debugFps = 60;
  private debugUpdateMs = 0;
  private activeTraining: {
    id: string;
    title: string;
    progress: number;
    target: number;
    timeLeft: number;
    rewardXp: number;
    rewardZeni: number;
    rewardZOrbs: number;
    rewardStatBonus?: { maxHp?: number; maxKi?: number; str?: number; def?: number; kiDef?: number; kiPow?: number; spd?: number };
  } | null = null;

  // Narrative / UI overlays
  private activeCutscene: CutsceneDef | null = null;
  private csIndex = 0;
  private csActionTimer = 0;
  private csWaitingForDialogue = false;
  private csMoves: CutsceneMove[] = [];
  private csEffects: CutsceneFx[] = [];
  private csProps: CutscenePropRuntime[] = [];
  private csPodCrash: { x: number; y: number; elapsed: number; dur: number; impacted: boolean } | null = null;
  private csTint: {
    kind: 'night' | 'dawn' | 'day' | 'dusk' | 'warm_indoor' | 'storm' | 'namek_day' | 'namek_storm' | 'otherworld' | 'space' | 'crimson' | 'none';
    alpha: number;
    targetAlpha: number;
    speed: number;
  } = {
    kind: 'none',
    alpha: 0,
    targetAlpha: 0,
    speed: 2,
  };
  private csFadeAlpha = 0;
  private csFadeTarget = 0;
  private csFadeColor = '#090d16';
  private csFadeSpeed = 2;
  private csSkyCut: {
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
      | 'reborn_epilogue_sky';
    elapsed: number;
    dur: number;
  } | null = null;
  private buuRegenTimer = 0;
  private buuRegenNotice: { text: string; timer: number } | null = null;
  private yoruSupportTimer = 0;
  private yoruSupportActive = false;

  private dialogueQueue: DialogueLine[] = [];
  private dialogueIdx = 0;
  private dialogueCharIdx = 0;
  private dialogueCharTimer = 0;
  private dialogueChoicesVisible = false;

  private areaBanner: { title: string; subtitle: string; timer: number; maxTimer: number } | null = null;
  private toast: { text: string; timer: number } | null = null;
  private saveFlashTimer = 0;
  private shopOpen = false;
  private travelOpen = false;
  private shopStock: string[] = SHOP_STOCK_TOWN;

  // Input
  private keysHeld = new Set<string>();
  private touchMoveX = 0;
  private touchMoveY = 0;
  private touchCharging = false;
  private touchBlocking = false;
  private touchJustPressed = new Set<string>();
  private resizeObserver: ResizeObserver | null = null;
  private boundKeyDown: (e: KeyboardEvent) => void;
  private boundKeyUp: (e: KeyboardEvent) => void;
  private boundBlur: () => void;

  constructor(canvas: HTMLCanvasElement, onHudUpdate: (snap: HudSnapshot) => void) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context unavailable');
    this.ctx = context;
    this.onHudUpdate = onHudUpdate;

    // Pre-allocate zero-GC particle pool
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({ active: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 1, size: 3, color: '#fff' });
    }

    this.boundKeyDown = this.handleKeyDown.bind(this);
    this.boundKeyUp = this.handleKeyUp.bind(this);
    this.boundBlur = this.handleBlur.bind(this);

    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('blur', this.boundBlur);
    document.addEventListener('visibilitychange', this.boundBlur);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    if (canvas.parentElement) this.resizeObserver.observe(canvas.parentElement);
    this.handleResize();

    this.initAmbient('petals');
    this.loadMap('yoru_home', 11, 11, 'down', false);
    gameAudio.setSettings(this.settings.musicVolume, this.settings.sfxVolume, this.settings.muted);
    gameAudio.playMusic('title');
    this.syncBodyState();
    this.emitHud();
  }

  startLoop() {
    if (this.rafId !== null) return;
    this.lastTs = performance.now();
    const tick = (ts: number) => {
      const rawDt = (ts - this.lastTs) / 1000;
      this.lastTs = ts;
      const dt = clampDt(rawDt);
      if (rawDt > 0.001 && rawDt < 0.5) {
        const instFps = 1 / rawDt;
        this.debugFps = this.debugFps * 0.9 + instFps * 0.1;
      }
      const u0 = performance.now();
      this.update(dt);
      this.debugUpdateMs = this.debugUpdateMs * 0.85 + (performance.now() - u0) * 0.15;
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  destroy() {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    window.removeEventListener('blur', this.boundBlur);
    document.removeEventListener('visibilitychange', this.boundBlur);
    this.resizeObserver?.disconnect();
    gameAudio.stopMusic();
  }

  private handleResize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    this.viewW = Math.max(320, w);
    this.viewH = Math.max(240, h);
    this.canvas.width = Math.round(this.viewW * dpr);
    this.canvas.height = Math.round(this.viewH * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Responsive GBA-style zoom so mobile & desktop both feel crisp and wide
    this.zoom = this.viewW < 640 ? 1.55 : this.viewW < 1024 ? 1.85 : 2.15;
  }

  private syncBodyState() {
    document.body.dataset.state =
      this.screen === 'ending' ? 'gameover' : this.screen;
  }

  private handleBlur() {
    this.keysHeld.clear();
    this.touchMoveX = 0;
    this.touchMoveY = 0;
    this.touchCharging = false;
    this.touchBlocking = false;
  }

  private handleKeyDown(e: KeyboardEvent) {
    gameAudio.unlock();
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
      e.preventDefault();
    }

    if (this.screen === 'title') {
      if (k === 'enter' || k === ' ') {
        this.startNewGame();
      }
      return;
    }

    if (k === 'm') {
      this.toggleMute();
      return;
    }

    if (k === 'escape' || k === 'p') {
      if (this.shopOpen) {
        this.shopOpen = false;
        this.emitHud();
        return;
      }
      if (this.travelOpen) {
        this.travelOpen = false;
        this.emitHud();
        return;
      }
      if (this.screen === 'playing') {
        this.setPaused(true);
      } else if (this.screen === 'paused') {
        this.setPaused(false);
      }
      return;
    }

    if (this.screen !== 'playing') return;

    // Advance dialogue with Enter / Space / E / J
    if (this.dialogueQueue.length > 0) {
      if (!e.repeat && (k === 'enter' || k === ' ' || k === 'e' || k === 'j' || k === 'z')) {
        this.advanceDialogue();
      }
      return;
    }

    if (this.beamClash && this.beamClash.outcome === 'ongoing') {
      if (!e.repeat && (k === ' ' || k === 'j' || k === 'k' || k === 'enter' || k === 'e' || k === 'i')) {
        this.pressBeamClashInput();
      }
      return;
    }

    this.keysHeld.add(k);
    if (!e.repeat) {
      this.touchJustPressed.add(k);
    }
  }

  private handleKeyUp(e: KeyboardEvent) {
    this.keysHeld.delete(e.key.toLowerCase());
  }

  // Public API for React UI & Touch Controls
  public setTouchVector(dx: number, dy: number) {
    this.touchMoveX = dx;
    this.touchMoveY = dy;
  }

  public triggerTouchAction(action: 'attack' | 'ki' | 'dodge' | 'block_start' | 'block_end' | 'special' | 'transform' | 'interact' | 'charge_start' | 'charge_end') {
    gameAudio.unlock();
    if (this.screen !== 'playing') return;
    if (this.dialogueQueue.length > 0) {
      if (action === 'attack' || action === 'interact') this.advanceDialogue();
      return;
    }
    if (this.beamClash && this.beamClash.outcome === 'ongoing') {
      if (action === 'attack' || action === 'ki' || action === 'special' || action === 'interact') {
        this.pressBeamClashInput();
      }
      return;
    }
    switch (action) {
      case 'attack': this.touchJustPressed.add('j'); break;
      case 'ki': this.touchJustPressed.add('k'); break;
      case 'dodge': this.touchJustPressed.add('shift'); break;
      case 'special': this.touchJustPressed.add('i'); break;
      case 'transform': this.touchJustPressed.add('t'); break;
      case 'interact': this.touchJustPressed.add('e'); break;
      case 'block_start': this.touchBlocking = true; break;
      case 'block_end': this.touchBlocking = false; break;
      case 'charge_start': this.touchCharging = true; break;
      case 'charge_end': this.touchCharging = false; break;
    }
  }

  public pressBeamClashInput() {
    if (!this.beamClash || this.beamClash.outcome !== 'ongoing') return;
    this.beamClash = pressBeamClash(this.beamClash);
    const pt = getBeamClashPoint(this.beamClash);
    this.emitParticles(pt.x, pt.y, 7, '#fef08a', 150, 3.8);
    this.addTrauma(0.18);
    gameAudio.sfx('ki_blast');
    if (this.beamClash.outcome !== 'ongoing') {
      this.resolveBeamClash(this.beamClash);
    }
    this.emitHud();
  }

  public startNewGame() {
    gameAudio.unlock();
    this.keysHeld.clear();
    this.save = createInitialSave(this.settings);
    this.activeCutscene = null;
    this.clearCutsceneVisuals();
    this.beamClash = null;
    this.dialogueQueue = [];
    this.pendingCutsceneId = null;
    this.pendingCutsceneTimer = 0;
    this.chargeAnimTimer = 0;
    this.pTransformed = false;
    this.pLssjActive = false;
    this.pActiveTransform = 'base';
    this.pKaiokenLevel = 0;
    this.pKneeling = false;
    this.shopOpen = false;
    this.travelOpen = false;
    this.loadMap('bamboo_forest', 5, 7, 'right', false);
    const startEff = this.getEffectiveStats();
    this.save.stats.hp = startEff.maxHp;
    this.save.stats.ki = startEff.maxKi;
    this.pGhostHp = startEff.maxHp;
    this.save.checkpoint = { mapId: 'yoru_home', x: 11, y: 11, dir: 'down' };
    this.screen = 'playing';
    this.syncBodyState();
    this.saveGame('autosave', false);
    this.startCutscene('cs_origin_arrival');
    this.emitHud();
  }

  public loadGame(save: SaveData) {
    gameAudio.unlock();
    this.keysHeld.clear();
    this.save = JSON.parse(JSON.stringify(save)) as SaveData;
    this.save.spawnRegistry = this.save.spawnRegistry ?? {};
    this.save.brokenDestructibles = this.save.brokenDestructibles ?? [];
    this.save.rewardedQuests = this.save.rewardedQuests ?? [];
    this.save.trackedQuestId = this.save.trackedQuestId ?? null;
    this.save.stats.yoruBond = this.save.stats.yoruBond ?? 0;
    // Backward compatibility: veteran saves keep progress untouched and skip new origin/childhood gates cleanly
    if (
      this.save.flags.opening_seen ||
      this.save.flags.prologue_talked_yoru ||
      this.save.flags.prologue_done ||
      this.save.flags.arrived_tournament ||
      this.save.playTimeSec > 0
    ) {
      this.save.flags.origin_seen = true;
    }
    if (this.save.flags.arrived_tournament) {
      this.save.flags.yoru_spar_done = true;
      this.save.flags.bulma_child_met = true;
      this.save.flags.goku_child_met = true;
      this.save.flags.goku_child_done = true;
      this.save.flags.childhood_done = true;
    }
    this.settings = { ...this.settings, ...this.save.settings };
    this.activeCutscene = null;
    this.beamClash = null;
    this.csMoves = [];
    this.csEffects = [];
    this.clearCutsceneVisuals();
    this.camOverride = null;
    this.camZoomOverride = null;
    this.dialogueQueue = [];
    this.pendingCutsceneId = null;
    this.pendingCutsceneTimer = 0;
    this.chargeAnimTimer = 0;
    this.pTransformed = false;
    this.pLssjActive = false;
    this.pActiveTransform = 'base';
    this.pKaiokenLevel = 0;
    this.pKneeling = false;
    this.save.kaiokenLevel = 0;
    this.save.maxKaiokenUnlocked = this.save.maxKaiokenUnlocked ?? 0;
    this.save.abelZenkaiStage = this.save.abelZenkaiStage ?? 0;
    this.save.abelPowerLevel = this.save.abelPowerLevel ?? 41000;
    this.save.lssjUnlocked = this.save.lssjUnlocked ?? false;
    this.save.namekDragonBalls = this.save.namekDragonBalls ?? 0;
    this.save.liamDead = this.save.liamDead ?? false;
    this.save.playableCharacter = this.save.playableCharacter ?? 'liam';
    this.save.datingBulma = this.save.datingBulma ?? false;
    let repairedArc3Epilogue = false;
    let repairedArc4Epilogue = false;
    if (
      (this.save.flags.arc3_epilogue_started ||
        (this.save.flags.arc3_cell_super_defeated && this.save.flags.game_completed)) &&
      !this.save.flags.arc3_epilogue_done
    ) {
      this.save.flags.arc3_epilogue_done = true;
      this.updateArcFromFlag('arc3_epilogue_done');
      this.syncQuestCompletions();
      repairedArc3Epilogue = true;
    }
    if (
      this.save.flags.a4_s11_reborn_done &&
      this.save.flags.game_completed &&
      !this.save.flags.arc4_epilogue_done
    ) {
      this.save.flags.arc4_epilogue_done = true;
      this.updateArcFromFlag('arc4_epilogue_done');
      this.syncQuestCompletions();
      repairedArc4Epilogue = true;
    }
    if (this.save.flags.arc5_done && !this.save.flags.aftermath_started) {
      this.save.flags.game_completed = false;
      this.pendingCutsceneId = 'cs_aftermath_battlefield';
      this.pendingCutsceneTimer = 0.6;
    }
    this.pAnim = null;
    this.pAnimTimer = 0;
    this.pEmote = null;
    this.pEmoteTimer = 0;
    this.shopOpen = false;
    this.travelOpen = false;
    this.loadMap(this.save.mapId, this.save.x, this.save.y, this.save.dir, false);
    this.pGhostHp = this.save.stats.hp;
    this.screen = 'playing';
    this.syncBodyState();
    gameAudio.sfx('save');
    if (repairedArc3Epilogue || repairedArc4Epilogue) {
      this.saveGame('autosave', false);
      if (repairedArc3Epilogue && !this.save.flags.arc4_started) {
        this.showToast('Progresso da Saga Cell restaurado! Fale com Bulma ou siga no pátio para iniciar a Saga Buu (Arco 4).');
      }
    }
    this.emitHud();
  }

  public retryFromCheckpoint() {
    gameAudio.unlock();
    const cp = this.save.checkpoint;
    this.pTransformed = false;
    this.pLssjActive = false;
    this.pActiveTransform = 'base';
    this.pKaiokenLevel = 0;
    this.pKneeling = false;
    const eff = this.getEffectiveStats();
    this.save.stats.hp = eff.maxHp;
    this.save.stats.ki = eff.maxKi;
    this.pGhostHp = eff.maxHp;
    this.projectiles = [];
    this.beams = [];
    this.beamClash = null;
    this.shockwaves = [];
    this.dialogueQueue = [];
    this.activeCutscene = null;
    this.clearCutsceneVisuals();
    this.pendingCutsceneId = null;
    this.pendingCutsceneTimer = 0;
    this.chargeAnimTimer = 0;
    this.loadMap(cp.mapId, cp.x, cp.y, cp.dir, false);
    this.screen = 'playing';
    this.syncBodyState();
    this.showToast('Restaurado no último ponto de salvamento.');
    this.emitHud();
  }

  public continuePostGame() {
    this.screen = 'playing';
    this.pKneeling = false;
    this.pTransformed = false;
    this.pLssjActive = false;
    this.pActiveTransform = 'base';
    this.pKaiokenLevel = 0;
    this.save.stats.hp = this.getEffectiveStats().maxHp;
    this.save.stats.ki = this.getEffectiveStats().maxKi;
    this.loadMap('yoru_home', 11, 10, 'down', true);
    this.syncBodyState();
    this.showToast('Exploração livre liberada! Descubra todos os segredos.');
    this.emitHud();
  }

  public continueToArc4() {
    this.screen = 'playing';
    this.pKneeling = false;
    this.pTransformed = false;
    this.pLssjActive = false;
    this.pActiveTransform = 'base';
    this.pKaiokenLevel = 0;
    this.save.playableCharacter = 'liam';
    this.save.flags.arc4_started = true;
    this.save.flags.arc4_unlocked = true;
    this.save.arc = 'arc4_seven_years';
    this.save.stats.hp = this.getEffectiveStats().maxHp;
    this.save.stats.ki = this.getEffectiveStats().maxKi;
    this.loadMap('briefs_home', 11, 10, 'down', true);
    this.syncBodyState();
    this.saveGame('autosave', false);
    this.startCutscene('cs_arc4_01_seven_years_intro');
  }

  public setPaused(paused: boolean) {
    if (this.screen !== 'playing' && this.screen !== 'paused') return;
    this.screen = paused ? 'paused' : 'playing';
    this.keysHeld.clear();
    gameAudio.pauseMusic(paused);
    this.syncBodyState();
    this.emitHud();
  }

  public returnToTitle() {
    this.screen = 'title';
    this.shopOpen = false;
    this.travelOpen = false;
    this.dialogueQueue = [];
    this.activeCutscene = null;
    this.clearCutsceneVisuals();
    this.pendingCutsceneId = null;
    this.pendingCutsceneTimer = 0;
    this.chargeAnimTimer = 0;
    this.enemies = [];
    this.projectiles = [];
    this.beams = [];
    this.beamClash = null;
    this.shockwaves = [];
    gameAudio.pauseMusic(false);
    gameAudio.playMusic('title');
    this.syncBodyState();
    this.emitHud();
  }

  public saveGame(slotId: string, showToast = true) {
    this.save.mapId = this.mapId;
    this.save.x = Math.round((this.px / TILE_SIZE) * 10) / 10;
    this.save.y = Math.round((this.py / TILE_SIZE) * 10) / 10;
    this.save.dir = this.pdir;
    this.save.settings = { ...this.settings };
    const saved = saveToSlot(slotId, this.save);
    if (saved) {
      this.save = saved;
      if (showToast) {
        gameAudio.sfx('save');
        this.saveFlashTimer = 1.4;
        const label =
          slotId === 'autosave'
            ? 'Salvamento Automático'
            : slotId === 'slot1'
              ? 'Espaço 1'
              : slotId === 'slot2'
                ? 'Espaço 2'
                : 'Espaço 3';
        this.showToast(`Jogo salvo em ${label}.`);
      }
      this.emitHud();
    }
  }

  public getSaveSnapshot(): SaveData {
    return {
      ...this.save,
      mapId: this.mapId,
      x: this.px / TILE_SIZE,
      y: this.py / TILE_SIZE,
      dir: this.pdir,
      settings: { ...this.settings },
    };
  }

  public getSettings(): GameSettings {
    return { ...this.settings };
  }

  public updateSettings(partial: Partial<GameSettings>) {
    this.settings = { ...this.settings, ...partial };
    persistSettings(this.settings);
    gameAudio.setSettings(this.settings.musicVolume, this.settings.sfxVolume, this.settings.muted);
    this.emitHud();
  }

  public toggleMute() {
    this.updateSettings({ muted: !this.settings.muted });
  }

  public allocateSkillPoint(attr: UpgradableAttr) {
    const next = spendSkillPoint(this.save.stats, attr);
    if (!next) return;
    this.save.stats = next;
    gameAudio.sfx('pickup');
    this.emitHud();
  }

  public upgradeSkillNode(nodeId: string) {
    const node = SKILL_TREE_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    const zOrbs = this.save.zOrbs ?? 0;
    const levels = this.save.skillLevels ?? {};
    const check = canUpgradeSkillNode(node, levels, zOrbs, this.save.stats.level, this.save.flags);
    if (!check.ok) {
      if (check.reason) this.showToast(check.reason);
      return;
    }
    this.save.zOrbs = Math.max(0, zOrbs - check.cost);
    this.save.skillLevels = { ...levels, [nodeId]: check.nextLevel };
    gameAudio.sfx('levelup');
    this.showToast(`${node.name} aprimorado para Nv.${check.nextLevel}!`);
    this.saveGame('autosave', false);
    this.emitHud();
  }

  public startTrainingChallenge(challengeId: string) {
    const def = TRAINING_CHALLENGES[challengeId];
    if (!def) return;
    if (def.requireFlag && !this.save.flags[def.requireFlag]) {
      this.showToast('Desbloqueie essa etapa da história primeiro.');
      return;
    }
    if (this.activeTraining) {
      this.showToast('Conclua o desafio atual primeiro.');
      return;
    }
    this.activeTraining = {
      id: def.id,
      title: def.title,
      progress: 0,
      target: def.targetKills,
      timeLeft: def.timeLimitSec,
      rewardXp: def.rewardXp,
      rewardZeni: def.rewardZeni,
      rewardZOrbs: def.rewardZOrbs,
      rewardStatBonus: def.rewardStatBonus,
    };
    // Spawn fresh challenge targets right away
    for (let i = 0; i < def.targetKills; i++) {
      const ang = (i / Math.max(1, def.targetKills)) * Math.PI * 2;
      const sx = Math.max(2, Math.min(this.map.width - 3, Math.round(this.px / TILE_SIZE + Math.cos(ang) * 3.5)));
      const sy = Math.max(2, Math.min(this.map.height - 3, Math.round(this.py / TILE_SIZE + Math.sin(ang) * 2.5)));
      this.spawnEnemy({
        id: `train_${def.id}_${Date.now()}_${i}`,
        kind: def.spawnKind,
        x: sx,
        y: sy,
        respawns: false,
      });
    }
    gameAudio.sfx('powerup');
    this.showBanner(def.title.toUpperCase(), def.subtitle, 2.2);
    this.emitHud();
  }

  public useItem(itemId: string) {
    const qty = this.save.inventory[itemId] ?? 0;
    if (qty <= 0) return;
    const item = ITEMS[itemId];
    if (!item || item.category !== 'consumable') return;
    const eff = this.getEffectiveStats();
    const bonds = getBondBonuses(this.save.stats);
    const meal = MEAL_BUFFS[itemId];
    let used = false;
    if (item.healHp && (this.save.stats.hp < eff.maxHp || meal)) {
      const heal = Math.round(item.healHp * bonds.healMult);
      this.save.stats.hp = Math.min(eff.maxHp, this.save.stats.hp + heal);
      this.spawnFloat(this.px, this.py - 28, `+${Math.min(eff.maxHp, heal)} HP`, '#4ade80');
      used = true;
    }
    if (item.healKi && (this.save.stats.ki < eff.maxKi || meal)) {
      this.save.stats.ki = Math.min(eff.maxKi, this.save.stats.ki + item.healKi);
      this.spawnFloat(this.px, this.py - 42, `+${Math.min(eff.maxKi, item.healKi)} KI`, '#38bdf8');
      used = true;
    }
    if (meal) {
      this.save.activeMealBuff = {
        id: meal.id,
        name: meal.name,
        strMult: meal.strMult,
        defMult: meal.defMult,
        kiDefMult: meal.kiDefMult,
        kiPowMult: meal.kiPowMult,
        spdMult: meal.spdMult,
        remainingSec: meal.durationSec,
      };
      if (meal.permHp) {
        this.save.stats.maxHp += meal.permHp;
        this.save.stats.hp = Math.min(this.save.stats.maxHp + bonds.hpBonus, this.save.stats.hp + meal.permHp);
      }
      if (meal.permKi) {
        this.save.stats.maxKi += meal.permKi;
        this.save.stats.ki = Math.min(this.save.stats.maxKi, this.save.stats.ki + meal.permKi);
      }
      if (meal.permStr) this.save.stats.str += meal.permStr;
      if (meal.permDef) this.save.stats.def += meal.permDef;
      if (meal.permKiDef) this.save.stats.kiDef = (this.save.stats.kiDef ?? Math.round(this.save.stats.def * 0.9)) + meal.permKiDef;
      this.showToast(`Refeição: ${meal.name} (${meal.durationSec}s)!`);
      used = true;
    }
    if (!used) {
      this.showToast('Vida e Ki já estão no máximo.');
      return;
    }
    this.save.inventory[itemId] = qty - 1;
    if (this.save.inventory[itemId] <= 0) delete this.save.inventory[itemId];
    gameAudio.sfx('pickup');
    this.emitHud();
  }

  public equipItem(itemId: string) {
    const item = ITEMS[itemId];
    if (!item || item.category !== 'equipment' || !item.slot) return;
    if ((this.save.inventory[itemId] ?? 0) <= 0) return;
    this.save.equipment[item.slot] = itemId;
    gameAudio.sfx('menu');
    this.emitHud();
  }

  public equipSpecial(skillId: string) {
    if (!this.save.unlockedSkills.includes(skillId)) return;
    if (skillId === 'ikari_form') return;
    this.save.equippedSpecial = skillId;
    gameAudio.sfx('menu');
    this.emitHud();
  }

  public trackQuest(questId: string | null) {
    this.save.trackedQuestId = questId;
    gameAudio.sfx('menu');
    this.emitHud();
  }

  public getShopStock() {
    return this.shopStock;
  }

  public buyItem(itemId: string) {
    const item = ITEMS[itemId];
    if (!item) return;
    if (this.save.stats.zeni < item.price) {
      this.showToast('Zeni insuficiente.');
      return;
    }
    this.save.stats.zeni -= item.price;
    this.save.inventory[itemId] = (this.save.inventory[itemId] ?? 0) + 1;
    gameAudio.sfx('pickup');
    this.showToast(`Comprou ${item.name}.`);
    this.emitHud();
  }

  public closeShop() {
    this.shopOpen = false;
    this.emitHud();
  }

  public closeTravel() {
    this.travelOpen = false;
    this.emitHud();
  }

  public fastTravelTo(mapId: string) {
    const node = FAST_TRAVEL_NODES.find((n) => n.mapId === mapId);
    if (!node) return;
    if (!this.save.discoveredMaps.includes(mapId)) {
      this.showToast('Descubra este local primeiro.');
      return;
    }
    this.travelOpen = false;
    this.loadMap(node.mapId, node.x, node.y, 'down', true);
    gameAudio.sfx('dodge');
    this.emitHud();
  }

  public selectDialogueChoice(choice: DialogueChoice) {
    gameAudio.sfx('menu');
    if (choice.setFlag) {
      this.save.flags[choice.setFlag] = true;
      if (choice.setFlag === 'quest_herbs_started') {
        this.save.flags.prologue_done = true;
        this.save.trackedQuestId = 's_herbs';
        this.showToast('Missão Secundária: Ervas de Bambu Prateado');
      }
      if (choice.setFlag === 'tournament_registered') {
        this.showToast('Inscrição confirmada no Torneio!');
      }
      if (choice.setFlag === 'quest_radar_started') {
        this.save.trackedQuestId = 's_radar';
        this.showToast('Missão Secundária: Bobina do Rastreador de Bulma');
      }
    }
    if (choice.giveItem) {
      this.save.inventory[choice.giveItem] = (this.save.inventory[choice.giveItem] ?? 0) + 1;
      const item = ITEMS[choice.giveItem];
      if (item) this.showToast(`Recebeu ${item.name}!`);
    }
    if (choice.affection) {
      const bondKey = choice.bondKey ?? 'bulmaBond';
      const cur = Number(this.save.stats[bondKey] ?? 0);
      this.save.stats[bondKey] = Math.max(0, Math.min(10, cur + choice.affection));
      const labelMap: Record<typeof bondKey, string> = {
        yoruBond: 'Yoru',
        bulmaBond: 'Bulma',
        gohanBond: 'Gohan',
        abelBond: 'Abel',
      };
      if (choice.affection > 0) {
        this.showToast(`Vínculo com ${labelMap[bondKey]} aumentou!`);
      }
    }

    this.dialogueQueue = [];
    this.dialogueChoicesVisible = false;

    if (choice.action === 'heal') {
      const eff = this.getEffectiveStats();
      this.save.stats.hp = eff.maxHp;
      this.save.stats.ki = eff.maxKi;
      this.pGhostHp = eff.maxHp;
      gameAudio.sfx('pickup');
      this.showToast('Vida e Ki totalmente restaurados!');
    } else if (choice.action === 'shop') {
      this.shopStock = this.mapId === 'west_city_outskirts' ? SHOP_STOCK_TOWN : SHOP_STOCK_CAMP;
      this.shopOpen = true;
    } else if (choice.action === 'start_spar') {
      if (choice.setFlag) this.save.flags[choice.setFlag] = true;
      else this.save.flags.gohan_spar_start = true;
    } else if (choice.trainingChallenge) {
      this.startTrainingChallenge(choice.trainingChallenge);
    } else if (choice.startCutscene) {
      this.startCutscene(choice.startCutscene);
    }

    if (
      this.save.flags.met_tsubasa &&
      this.save.flags.met_baku &&
      this.save.flags.met_goro &&
      this.save.flags.met_renji &&
      !this.save.flags.tourney_rivals_done
    ) {
      this.save.flags.tourney_rivals_done = true;
    }

    this.syncQuestCompletions();
    this.refreshMapEntities();
    this.saveGame('autosave', false);
    this.emitHud();
  }

  public advanceDialogue() {
    if (this.dialogueQueue.length === 0) return;
    const line = this.dialogueQueue[this.dialogueIdx];
    if (!line) {
      this.dialogueQueue = [];
      return;
    }
    if (this.dialogueCharIdx < line.text.length) {
      this.dialogueCharIdx = line.text.length;
      if (line.choices && line.choices.length > 0) this.dialogueChoicesVisible = true;
      this.emitHud();
      return;
    }
    if (line.choices && line.choices.length > 0) {
      this.dialogueChoicesVisible = true;
      this.emitHud();
      return;
    }
    this.dialogueIdx += 1;
    while (
      this.dialogueIdx < this.dialogueQueue.length &&
      (!this.dialogueQueue[this.dialogueIdx]?.text || !this.dialogueQueue[this.dialogueIdx].text.trim())
    ) {
      this.dialogueIdx += 1;
    }
    const nextLine = this.dialogueQueue[this.dialogueIdx];
    this.dialogueCharIdx = nextLine ? Math.min(nextLine.text.length, 4) : 0;
    this.dialogueChoicesVisible = false;
    gameAudio.sfx('menu');

    if (this.dialogueIdx >= this.dialogueQueue.length) {
      this.dialogueQueue = [];
      this.dialogueIdx = 0;
      if (this.csWaitingForDialogue) {
        this.csWaitingForDialogue = false;
        this.csIndex += 1;
      }
    }
    this.emitHud();
  }

  private getEffectiveStats() {
    const base = computeEffectiveStats(
      this.save.stats,
      this.save.equipment,
      (id) => getItemBonuses(id),
      this.pTransformed && !this.pLssjActive
    );
    const tree = computeSkillTreeBonuses(this.save.skillLevels);
    const bonds = getBondBonuses(this.save.stats);
    const meal = this.save.activeMealBuff;

    let maxHp = base.maxHp + bonds.hpBonus;
    let maxKi = base.maxKi;
    let str = base.str + bonds.strBonus;
    let def = base.def + tree.defBonus + bonds.defBonus;
    let kiDef = base.kiDef + tree.kiDefBonus + bonds.kiDefBonus;
    let kiPow = base.kiPow;
    let spd = base.spd;

    if (meal && meal.remainingSec > 0) {
      str = Math.round(str * meal.strMult);
      def = Math.round(def * meal.defMult);
      kiDef = Math.round(kiDef * meal.kiDefMult);
      kiPow = Math.round(kiPow * meal.kiPowMult);
      spd = Math.round(spd * meal.spdMult);
    }

    if (this.save.playableCharacter === 'abel') {
      const z = getAbelZenkaiStats(this.save.abelZenkaiStage ?? 0);
      str = Math.round(str * z.statMult);
      kiPow = Math.round(kiPow * z.statMult);
      def = Math.round(def * (0.95 + z.statMult * 0.1));
      kiDef = Math.round(kiDef * (0.95 + z.statMult * 0.1));
      spd = Math.round(spd * (0.95 + z.statMult * 0.08));
    } else if (this.save.playableCharacter === 'hana') {
      // Wild Saiyan base strength matching Android 17 without double-scaling
      str = Math.round(str * 1.18);
      kiPow = Math.round(kiPow * 1.15);
      def = Math.round(def * 1.14);
      kiDef = Math.round(kiDef * 1.12);
      spd = Math.round(spd * 1.14);
    } else if (this.save.playableCharacter === 'gohan') {
      str = Math.round(str * 1.16);
      kiPow = Math.round(kiPow * 1.22);
      def = Math.round(def * 1.12);
      kiDef = Math.round(kiDef * 1.16);
      spd = Math.round(spd * 1.12);
    } else if (this.save.playableCharacter === 'yoru') {
      str = Math.round(str * 1.08);
      kiPow = Math.round(kiPow * 1.12);
      def = Math.round(def * 1.18);
      kiDef = Math.round(kiDef * 1.22);
      spd = Math.round(spd * 1.24);
    } else if (this.save.playableCharacter === 'trunks_kid') {
      str = Math.round(str * 1.12);
      kiPow = Math.round(kiPow * 1.1);
      def = Math.round(def * 1.05);
      kiDef = Math.round(kiDef * 1.05);
      spd = Math.round(spd * 1.22);
    } else if (this.save.playableCharacter === 'liabel') {
      str = Math.round(str * 1.48);
      kiPow = Math.round(kiPow * 1.5);
      def = Math.round(def * 1.35);
      kiDef = Math.round(kiDef * 1.38);
      spd = Math.round(spd * 1.36);
    }
    const activeProfileKey: TransformId =
      this.pActiveTransform !== 'base' && this.pActiveTransform !== 'kaioken'
        ? this.pActiveTransform
        : this.pLssjActive
          ? 'lssj'
          : 'base';
    if (activeProfileKey !== 'base' && activeProfileKey !== 'ikari') {
      const prof = TRANSFORM_PROFILES[activeProfileKey];
      str = Math.round(str * (prof.str + tree.lssjDmgBonus));
      kiPow = Math.round(kiPow * (prof.kiPow + tree.lssjDmgBonus));
      def = Math.round(def * prof.def);
      kiDef = Math.round(kiDef * prof.kiDef);
      spd = Math.round(spd * prof.spd);
    }
    if (this.pKaiokenLevel > 0) {
      const kk = getKaiokenProfile(this.pKaiokenLevel);
      str = Math.round(str * kk.damageMult);
      kiPow = Math.round(kiPow * kk.damageMult);
      spd = Math.round(spd * kk.speedMult);
    }
    return { maxHp, maxKi, str, def, kiDef, kiPow, spd };
  }

  private getPlayerSpriteId(): CharacterId {
    if (this.save.playableCharacter === 'abel') {
      if (this.pActiveTransform === 'ssj_ikari') return 'abel_ssj_ikari';
      if (this.pActiveTransform === 'lssj2') return 'abel_lssj2';
      if (this.pActiveTransform === 'lssj' || this.pActiveTransform === 'lssj_fp' || this.pLssjActive) return 'abel_lssj';
      return 'abel';
    }
    if (this.save.playableCharacter === 'liabel') {
      if (this.pActiveTransform === 'lssj_ikari2' || this.pActiveTransform === 'lssj2' || this.pLssjActive) {
        return 'liabel_lssj_ikari2';
      }
      return 'liabel';
    }
    if (this.save.playableCharacter === 'yoru') return 'yoru';
    if (this.save.playableCharacter === 'trunks_kid') return 'trunks_kid';
    if (this.save.playableCharacter === 'hana') return 'hana';
    if (this.save.playableCharacter === 'gohan') return 'gohan';
    if (this.pActiveTransform === 'ssj4') return 'liam_ssj4';
    if (this.pActiveTransform === 'lssj3') return 'liam_lssj3';
    if (this.pActiveTransform === 'lssj2') return 'liam_lssj2';
    if (this.pActiveTransform === 'lssj_fp') return 'liam_lssj_fp';
    if (this.pLssjActive || this.pActiveTransform === 'lssj') return 'liam_lssj';
    if (this.pTransformed || this.pActiveTransform === 'ikari') return 'liam_ikari';
    if (this.pKaiokenLevel > 0) return 'liam_kaioken';
    if (this.save.flags.a4_s11_reborn_done || this.save.flags.arc4_epilogue_done) return 'liam_reborn';
    if (this.save.flags.liam_kimono_torn && !this.save.flags.arc3_started) return 'liam_torn';
    if (this.save.lifeStage === 'child') return 'liam_child';
    if (this.save.lifeStage === 'teen') return 'liam_teen';
    return 'liam';
  }

  private loadMap(mapId: string, tx: number, ty: number, dir: Direction, setCheckpoint: boolean) {
    const def = WORLD_MAPS[mapId];
    if (!def) return;

    // Release alive markers from previous map before clearing runtime enemies
    const prevMapId = this.mapId;
    this.save.spawnRegistry = releaseStaleAliveSpawns(
      this.save.spawnRegistry ?? {},
      prevMapId,
      new Set()
    );

    // Strictly isolate runtime entities on every map transition
    this.enemies = [];
    this.stashedCommonEnemies = [];
    this.npcs = [];
    this.projectiles = [];
    this.beams = [];
    this.shockwaves = [];
    this.pickups = [];
    this.floats = [];
    this.afterimages = [];
    this.pendingCutsceneId = null;
    this.pendingCutsceneTimer = 0;
    this.chargeAnimTimer = 0;
    this.specialSpamCount = 0;
    this.specialSpamDecay = 0;
    this.activeTraining = null;
    this.pAttackTimer = 0;
    this.pAttackBuffer = 0;
    this.pDodgeTimer = 0;
    this.pCharging = false;
    this.pBlocking = false;
    this.pAttackHitSet.clear();

    this.mapId = mapId;
    this.map = def;
    this.px = tx * TILE_SIZE + 16;
    this.py = ty * TILE_SIZE + 16;
    this.pdir = dir;
    this.pvx = 0;
    this.pvy = 0;
    this.transitionAlpha = 0.85;

    if (!this.save.discoveredMaps.includes(mapId)) {
      this.save.discoveredMaps.push(mapId);
    }
    if (mapId === 'raditz_plains' && this.save.flags.arc1_done) {
      this.save.flags.arrived_raditz_plains = true;
    }
    if (setCheckpoint) {
      this.save.checkpoint = { mapId, x: tx, y: ty, dir };
    }

    const brokenSet = new Set(this.save.brokenDestructibles ?? []);
    this.destructibles = def.destructibles.map((d) => {
      const key = `${mapId}:${d.id}`;
      const isUniqueQuestDrop = d.dropType === 'herb' || d.dropType === 'part';
      return {
        id: d.id,
        x: d.x * TILE_SIZE + 16,
        y: d.y * TILE_SIZE + 16,
        kind: d.kind,
        hp: d.kind === 'boulder' ? 35 : 15,
        dropType: d.dropType,
        broken: isUniqueQuestDrop && brokenSet.has(key),
        flash: 0,
      };
    });

    this.syncQuestCompletions();
    this.refreshMapEntities();
    this.initAmbient(def.ambient);
    this.snapCamera();
    gameAudio.playMusic(this.pTransformed ? 'ikari' : def.music);
    this.showBanner(def.name.toUpperCase(), def.subtitle, 2.2);
  }

  private refreshMapEntities() {
    const flags = this.save.flags;
    const nowSec = this.save.playTimeSec;
    this.save.spawnRegistry = tickRespawnTimers(this.save.spawnRegistry ?? {}, nowSec);

    // Preserve temp cutscene actors
    const tempNpcs = this.npcs.filter((n) => n.temp);
    const mappedNpcs: NpcRuntime[] = this.map.npcs
      .filter((n) => {
        if (n.visibleWhenFlag && !flags[n.visibleWhenFlag]) return false;
        if (n.hiddenWhenFlag && flags[n.hiddenWhenFlag]) return false;
        // Systemic spar-NPC guard: hide standing spar NPCs ONLY while their boss counterpart is actively alive!
        if (n.id === 'yoru_home_npc' && flags.yoru_spar_start && !flags.yoru_spar_done) return false;
        if (n.id === 'gohan_lt' && flags.gohan_spar_start && !flags.gohan_spar_done && !flags.arc2_done) return false;
        if (n.id === 'goku_child_bf' && flags.goku_child_spar_start && !flags.goku_child_spar_done && !flags.goku_child_done) return false;
        // Hide earlier-arc Hana in Residência Briefs once her Epilogue version spawns (arc4_s10_done)
        if (n.id === 'hana_bh' && flags.arc4_s10_done) return false;
        return true;
      })
      .map((n) => ({
        id: n.id,
        character: n.character,
        name: n.name,
        x: n.x * TILE_SIZE + 16,
        y: n.y * TILE_SIZE + 16,
        dir: n.dir,
        baseDir: n.dir,
        walkPhase: 0,
        dialogueId: n.dialogueId,
        shop: n.shop,
        isTravelShrine: n.isTravelShrine,
        label: n.label,
        patrol: n.patrol?.map((p) => ({ x: p.x * TILE_SIZE + 16, y: p.y * TILE_SIZE + 16 })),
        patrolIdx: 0,
        waitTimer: 0.6,
        visible: true,
        ambientLines: n.ambientLines,
        ambientTimer: 3.5 + Math.random() * 5.5,
      }));
    this.npcs = mappedNpcs.concat(tempNpcs);

    // Track ALL active enemies on this map (including KO animation still fading)
    // so a dying enemy can NEVER immediately spawn a duplicate!
    const activeSpawnKeys = new Set(this.enemies.map((e) => e.spawnKey));
    this.save.spawnRegistry = releaseStaleAliveSpawns(
      this.save.spawnRegistry,
      this.mapId,
      activeSpawnKeys
    );

    // Remove any active enemy whose visibility flags explicitly hid it
    // (keep KO enemies fading out cleanly)
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.state === 'ko') continue;
      if (e.spawnDef.hiddenWhenFlag && flags[e.spawnDef.hiddenWhenFlag]) {
        this.enemies.splice(i, 1);
        activeSpawnKeys.delete(e.spawnKey);
      }
    }

    // Check if a boss is currently alive or eligible to spawn on this map
    const hasActiveBoss = this.enemies.some((e) => e.arch.isBoss && e.state !== 'ko');
    const willSpawnBoss = this.map.spawns.some((sp) => {
      if (!sp.isBoss) return false;
      const key = makeSpawnKey(this.mapId, sp.id);
      return shouldSpawnEnemy(sp, this.mapId, this.save.spawnRegistry ?? {}, flags, activeSpawnKeys, nowSec) && !activeSpawnKeys.has(key);
    });
    const bossArenaActive = hasActiveBoss || willSpawnBoss;

    // Boss Arena Isolation: stash common non-boss enemies WITHOUT marking them defeated in spawnRegistry
    if (bossArenaActive) {
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.arch.isBoss || e.state === 'ko' || e.spawnId.startsWith('train_')) continue;
        this.stashedCommonEnemies.push(e);
        this.enemies.splice(i, 1);
        activeSpawnKeys.delete(e.spawnKey);
      }
    } else if (this.stashedCommonEnemies.length > 0) {
      // Restore stashed common enemies once boss fight ends (respecting flags & duplicates)
      const toRestore = this.stashedCommonEnemies;
      this.stashedCommonEnemies = [];
      for (const e of toRestore) {
        if (e.spawnDef.hiddenWhenFlag && flags[e.spawnDef.hiddenWhenFlag]) continue;
        if (activeSpawnKeys.has(e.spawnKey)) continue;
        this.enemies.push(e);
        activeSpawnKeys.add(e.spawnKey);
      }
    }

    for (const sp of this.map.spawns) {
      if (this.enemies.length >= MAX_ACTIVE_ENEMIES_PER_MAP) break;
      // Suspend common spawns while any boss fight is active
      if (bossArenaActive && !sp.isBoss) continue;
      const key = makeSpawnKey(this.mapId, sp.id);
      if (!shouldSpawnEnemy(sp, this.mapId, this.save.spawnRegistry, flags, activeSpawnKeys, nowSec)) {
        continue;
      }
      this.spawnEnemy(sp);
      activeSpawnKeys.add(key);
    }
  }

  private spawnEnemy(sp: MapEnemySpawn) {
    const arch = ENEMY_ARCHETYPES[sp.kind];
    if (!arch) return;
    const key = makeSpawnKey(this.mapId, sp.id);
    if (this.enemies.some((e) => e.spawnKey === key)) return;
    if (this.enemies.length >= MAX_ACTIVE_ENEMIES_PER_MAP) return;

    this.save.spawnRegistry = markSpawnAlive(
      this.save.spawnRegistry ?? {},
      this.mapId,
      sp.id,
      this.save.playTimeSec
    );

    const initialPhaseMaxHp = arch.phaseHpBars?.[0] ?? arch.maxHp;

    this.enemies.push({
      id: key,
      spawnId: sp.id,
      spawnKey: key,
      kind: sp.kind,
      arch,
      x: sp.x * TILE_SIZE + 16,
      y: sp.y * TILE_SIZE + 16,
      vx: 0,
      vy: 0,
      dir: 'down',
      hp: initialPhaseMaxHp,
      maxHp: initialPhaseMaxHp,
      ghostHp: initialPhaseMaxHp,
      walkPhase: 0,
      state: 'idle',
      stateTimer: 0,
      cooldown: 0.65 + Math.random() * 0.35,
      hurtFlash: 0,
      invuln: 0,
      phase: 1,
      telegraphAngle: 0,
      chargeDirX: 0,
      chargeDirY: 1,
      koTimer: 0,
      onDefeatFlag: sp.onDefeatFlag,
      onDefeatCutscene: sp.onDefeatCutscene,
      strafeSign: Math.random() > 0.5 ? 1 : -1,
      pendingAttack: null,
      slamRadius: 0,
      attackPatternIdx: 0,
      spawnDef: sp,
    });
  }

  private initAmbient(kind: WorldMapDef['ambient']) {
    this.ambient = [];
    if (kind === 'none') return;
    const count = kind === 'embers' ? 28 : 22;
    for (let i = 0; i < count; i++) {
      this.ambient.push({
        x: Math.random() * (this.map.width * TILE_SIZE),
        y: Math.random() * (this.map.height * TILE_SIZE),
        vx: kind === 'leaves' || kind === 'petals' ? 14 + Math.random() * 14 : (Math.random() - 0.5) * 18,
        vy: kind === 'embers' ? -(22 + Math.random() * 24) : 10 + Math.random() * 14,
        size: kind === 'dust' ? 2 : 3,
        alpha: 0.38 + Math.random() * 0.4,
      });
    }
  }

  private showBanner(title: string, subtitle: string, duration: number) {
    this.areaBanner = { title, subtitle, timer: duration, maxTimer: duration };
  }

  private showToast(text: string) {
    this.toast = { text, timer: 2.6 };
  }

  private spawnFloat(x: number, y: number, text: string, color: string, big = false) {
    if (this.floats.length >= MAX_FLOATS) this.floats.shift();
    this.floats.push({ x, y, vy: big ? -48 : -34, text, color, life: big ? 0.95 : 0.72, maxLife: big ? 0.95 : 0.72, big });
  }

  private emitParticles(x: number, y: number, count: number, color: string, speed = 95, size = 3.5) {
    for (let i = 0; i < count; i++) {
      const p = this.particles[this.particleIdx];
      this.particleIdx = (this.particleIdx + 1) % MAX_PARTICLES;
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(ang) * spd;
      p.vy = Math.sin(ang) * spd;
      p.maxLife = 0.22 + Math.random() * 0.34;
      p.life = p.maxLife;
      p.size = size * (0.7 + Math.random() * 0.7);
      p.color = color;
    }
  }

  private addTrauma(amount: number) {
    this.trauma = Math.min(1, this.trauma + amount);
  }

  private triggerFlash(color: string, alpha = 0.55) {
    this.flashColor = color;
    this.flashAlpha = Math.max(this.flashAlpha, alpha);
  }

  private syncQuestCompletions() {
    const flags = this.save.flags;
    const rewarded = new Set(this.save.rewardedQuests ?? []);
    let changed = false;

    for (const q of QUESTS) {
      if (rewarded.has(q.id)) continue;
      if (!flags[q.completedWhenFlag]) continue;

      rewarded.add(q.id);
      changed = true;

      // Clear tracked quest if it was just completed
      if (this.save.trackedQuestId === q.id) {
        this.save.trackedQuestId = null;
      }

      const bonds = getBondBonuses(this.save.stats);
      const scaledXp = Math.round(q.rewardXp * bonds.xpMult);
      const orbReward = Math.max(15, Math.round((q.rewardXp * 0.25 + q.rewardZeni * 0.15) * bonds.zOrbBonusMult));
      const prevHp = this.save.stats.hp;
      const res = grantXp(this.save.stats, scaledXp);
      this.save.stats = { ...res.stats, zeni: res.stats.zeni + q.rewardZeni };
      this.save.zOrbs = (this.save.zOrbs ?? 0) + orbReward;
      if (q.rewardItem && !this.save.inventory[q.rewardItem]) {
        this.save.inventory[q.rewardItem] = 1;
      }
      if (res.levelsGained > 0) {
        const effAfter = this.getEffectiveStats();
        this.save.stats.hp = Math.max(prevHp, effAfter.maxHp);
        this.save.stats.ki = effAfter.maxKi;
        this.pGhostHp = effAfter.maxHp;
        gameAudio.sfx('levelup');
        this.spawnFloat(this.px, this.py - 44, `NÍVEL ${res.stats.level}!`, '#fbbf24', true);
        this.showToast(`Missão concluída: ${q.title}! +${scaledXp} XP · +${orbReward} Z-Orbs · Nv.${res.stats.level}`);
      } else {
        gameAudio.sfx('pickup');
        this.showToast(`Missão concluída: ${q.title}! +${scaledXp} XP · +${q.rewardZeni} Zeni · +${orbReward} Z-Orbs`);
      }
    }

    if (changed) {
      this.save.rewardedQuests = Array.from(rewarded);
    }
    this.syncArc4StageExitFlags();
  }

  private syncArc4StageExitFlags() {
    const flags = this.save.flags;
    if (!flags.arc4_started) return;
    for (const gate of ARC4_STAGE_GATES) {
      if (gate.entryFlag && !flags[gate.entryFlag]) continue;
      if (flags[gate.exitFlag]) continue;
      const allMandatoryDone = gate.mandatoryQuestIds.every((qid) => {
        const q = QUESTS.find((item) => item.id === qid);
        return q ? Boolean(flags[q.completedWhenFlag]) : false;
      });
      if (allMandatoryDone) {
        flags[gate.exitFlag] = true;
        this.updateArcFromFlag(gate.exitFlag);
      }
    }
  }

  private clearCutsceneVisuals() {
    this.csProps = [];
    this.csPodCrash = null;
    this.csTint = { kind: 'none', alpha: 0, targetAlpha: 0, speed: 3 };
    this.csFadeAlpha = 0;
    this.csFadeTarget = 0;
    this.csSkyCut = null;
    // Always purge any leftover temporary cutscene actors so no duplicates ever leak into gameplay
    this.npcs = this.npcs.filter((n) => !n.temp);
    gameAudio.setAmbience('none');
  }

  private prepareForCutscene() {
    // Clear leftover combat visuals & input buffers so fights never bleed into cutscenes
    this.floats = [];
    this.projectiles = [];
    this.beams = [];
    this.shockwaves = [];
    this.afterimages = [];
    this.beamClash = null;
    this.pAttackTimer = 0;
    this.pAttackBuffer = 0;
    this.pAttackHitSet.clear();
    this.pDodgeTimer = 0;
    this.pCharging = false;
    this.pBlocking = false;
    this.pComboCounter = 0;
    this.pComboDisplayTimer = 0;
    this.pvx = 0;
    this.pvy = 0;
    this.touchCharging = false;
    this.touchBlocking = false;
    this.keysHeld.clear();

    // Deterministically keep player inside safe visible map bounds (never off-screen!)
    const pad = TILE_SIZE * 1.5;
    const maxW = Math.max(pad + 1, this.map.width * TILE_SIZE - pad);
    const maxH = Math.max(pad + 1, this.map.height * TILE_SIZE - pad);
    this.px = Math.max(pad, Math.min(maxW, this.px));
    this.py = Math.max(pad, Math.min(maxH, this.py));
    this.snapCamera();
  }

  private startCutscene(id: string) {
    const cs = CUTSCENES[id];
    if (!cs) return;
    const blocking = getBlockingGateForCutscene(id, this.save.flags, QUESTS);
    if (blocking) {
      this.showToast(
        `Bloqueado! Conclua as missões obrigatórias da ${blocking.gate.title} (${blocking.status.completedCount}/${blocking.status.totalCount}) antes de avançar.`
      );
      this.emitHud();
      return;
    }
    this.prepareForCutscene();
    this.activeCutscene = cs;
    this.csIndex = 0;
    this.csActionTimer = 0;
    this.csWaitingForDialogue = false;
    this.csMoves = [];
    this.csEffects = [];
    this.csPodCrash = null;
    this.csSkyCut = null;
    this.camOverride = null;
    this.camZoomOverride = null;
    this.pAnim = null;
    this.pAnimTimer = 0;
    this.pEmote = null;
    this.pEmoteTimer = 0;
    if (
      id === 'cs_arc3_34_epilogue_grief' ||
      id === 'cs_arc3_12_earth_customs' ||
      id === 'cs_arc3_01_family_dawn' ||
      id === 'cs_arc3_02_liam_bulma_trunks' ||
      id === 'cs_arc3_03_yoru_peace'
    ) {
      this.pActiveTransform = 'base';
      this.pLssjActive = false;
      this.pTransformed = false;
      this.pKaiokenLevel = 0;
    }
    this.emitHud();
  }

  private getDirToward(dx: number, dy: number): Direction {
    if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'right' : 'left';
    return dy >= 0 ? 'down' : 'up';
  }

  private updateCutscene(dt: number) {
    const cs = this.activeCutscene;
    if (!cs) return;

    // Tick active cutscene visual effects (beams, pods, impacts)
    for (let i = this.csEffects.length - 1; i >= 0; i--) {
      const fx = this.csEffects[i];
      fx.life -= dt;
      if (fx.life <= 0) this.csEffects.splice(i, 1);
    }

    // Tick animated pod crash sequence
    if (this.csPodCrash) {
      this.csPodCrash.elapsed += dt;
      const prog = Math.min(1, this.csPodCrash.elapsed / Math.max(0.2, this.csPodCrash.dur));
      if (prog >= 0.58 && !this.csPodCrash.impacted) {
        this.csPodCrash.impacted = true;
        this.triggerFlash('#fef3c7', 0.85);
        this.addTrauma(0.95);
        gameAudio.sfx('pod_crash');
        this.emitParticles(this.csPodCrash.x, this.csPodCrash.y, 48, '#f97316', 230, 5.5);
        this.emitParticles(this.csPodCrash.x, this.csPodCrash.y, 32, '#fef08a', 170, 4.5);
        this.emitParticles(this.csPodCrash.x, this.csPodCrash.y - 8, 28, '#94a3b8', 110, 6);
        this.csProps = this.csProps.filter((p) => p.id !== 'pod_active');
        this.csProps.push({
          id: 'pod_active',
          kind: 'saiyan_pod_wreck',
          x: this.csPodCrash.x,
          y: this.csPodCrash.y,
          open: false,
          glow: true,
        });
      }
      if (prog >= 1) this.csPodCrash = null;
    }

    // Tick smooth tint, fade, and sky cut overlays
    const td = this.csTint.targetAlpha - this.csTint.alpha;
    if (Math.abs(td) > 0.005) {
      this.csTint.alpha += Math.sign(td) * Math.min(Math.abs(td), dt * this.csTint.speed);
    } else {
      this.csTint.alpha = this.csTint.targetAlpha;
      if (this.csTint.alpha === 0 && this.csTint.kind !== 'none') this.csTint.kind = 'none';
    }
    const fd = this.csFadeTarget - this.csFadeAlpha;
    if (Math.abs(fd) > 0.005) {
      this.csFadeAlpha += Math.sign(fd) * Math.min(Math.abs(fd), dt * this.csFadeSpeed);
    } else {
      this.csFadeAlpha = this.csFadeTarget;
    }
    if (this.csSkyCut) {
      this.csSkyCut.elapsed += dt;
      if (this.csSkyCut.elapsed >= this.csSkyCut.dur) {
        this.csSkyCut = null;
      }
    }

    // Tick player & NPC cutscene animations/emotes (respecting holdPose for fallen actors!)
    if (this.pAnimTimer > 0) {
      this.pAnimTimer -= dt;
      if (this.pAnimTimer <= 0 && this.pAnim !== 'kneel' && this.pAnim !== 'sleep') {
        this.pAnim = null;
      }
    }
    if (this.pEmoteTimer > 0) {
      this.pEmoteTimer -= dt;
      if (this.pEmoteTimer <= 0) this.pEmote = null;
    }
    for (const npc of this.npcs) {
      if (npc.animTimer && npc.animTimer > 0) {
        npc.animTimer -= dt;
        if (npc.animTimer <= 0 && !npc.holdPose) {
          npc.anim = undefined;
        }
      }
      if (npc.emoteTimer && npc.emoteTimer > 0) {
        npc.emoteTimer -= dt;
        if (npc.emoteTimer <= 0) npc.emote = undefined;
      }
    }

    // Tick all parallel & blocking cutscene moves
    let hasBlockingMove = false;
    for (let i = this.csMoves.length - 1; i >= 0; i--) {
      const m = this.csMoves[i];
      m.elapsed += dt;
      const t = Math.min(1, m.elapsed / Math.max(0.05, m.dur));
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const nx = m.sx + (m.tx - m.sx) * ease;
      const ny = m.sy + (m.ty - m.sy) * ease;
      const moveDir = m.dir ?? this.getDirToward(m.tx - m.sx, m.ty - m.sy);
      const walkSpeed = m.run ? 7.8 : 4.5;
      if (m.run && Math.random() < dt * 16) {
        this.emitParticles(nx, ny + 4, 1, '#d6c3a5', 22, 3);
      }
      if (m.actor === 'player') {
        this.px = nx;
        this.py = ny;
        this.pWalk += dt * walkSpeed;
        this.pdir = moveDir;
      } else {
        const npc = this.npcs.find((n) => n.id === m.actor);
        if (npc) {
          npc.x = nx;
          npc.y = ny;
          npc.walkPhase += dt * walkSpeed;
          npc.dir = moveDir;
          if (m.run) {
            npc.anim = 'run';
            npc.animTimer = Math.max(npc.animTimer ?? 0, 0.12);
          }
        }
      }
      if (t >= 1) {
        this.csMoves.splice(i, 1);
      } else if (m.blocking) {
        hasBlockingMove = true;
      }
    }

    if (this.csWaitingForDialogue) return;
    if (hasBlockingMove) return;

    if (this.csActionTimer > 0) {
      this.csActionTimer -= dt;
      return;
    }

    if (this.csIndex >= cs.actions.length) {
      // Finish cutscene safely and always restore player control
      const flag = cs.onCompleteFlag;
      const nextCs = cs.onCompleteCutscene;
      const nextMap = cs.onCompleteMap;
      this.activeCutscene = null;
      this.csMoves = [];
      this.csEffects = [];
      this.camOverride = null;
      this.camZoomOverride = null;
      this.pCharging = false;
      this.pAnim = null;
      this.pAnimTimer = 0;
      this.pEmote = null;
      this.pEmoteTimer = 0;
      this.npcs = this.npcs.filter((n) => !n.temp);
      if (!nextCs) {
        this.clearCutsceneVisuals();
      }
      if (flag) {
        this.save.flags[flag] = true;
        this.updateArcFromFlag(flag);
      }
      this.syncQuestCompletions();
      if (nextMap) {
        this.loadMap(nextMap.mapId, nextMap.x, nextMap.y, nextMap.dir ?? 'down', true);
      } else if (!nextCs) {
        this.refreshMapEntities();
      }
      this.saveGame('autosave', false);
      if (nextCs) {
        this.startCutscene(nextCs);
      }
      this.emitHud();
      return;
    }

    const action: CutsceneAction = cs.actions[this.csIndex];
    switch (action.type) {
      case 'dialogue':
        if (!action.text || !action.text.trim()) {
          this.csIndex += 1;
          break;
        }
        this.dialogueQueue = [
          {
            speaker: action.speaker,
            character: action.character,
            expression: action.expression ?? 'neutral',
            text: action.text,
            useKeyPortrait: action.useKeyPortrait,
          },
        ];
        this.dialogueIdx = 0;
        this.dialogueCharIdx = Math.min(action.text.length, 4);
        this.dialogueCharTimer = 0;
        this.csWaitingForDialogue = true;
        this.emitHud();
        break;
      case 'move':
      case 'fly_move': {
        let sx = this.px;
        let sy = this.py;
        if (action.actor !== 'player') {
          const n = this.npcs.find((a) => a.id === action.actor);
          if (n) {
            sx = n.x;
            sy = n.y;
          }
        }
        this.csMoves.push({
          actor: action.actor,
          sx,
          sy,
          tx: action.x * TILE_SIZE + 16,
          ty: action.y * TILE_SIZE + 16,
          elapsed: 0,
          dur: action.duration,
          dir: action.dir,
          run: action.type === 'fly_move' ? true : action.run,
          blocking: !action.async,
        });
        if (action.type === 'fly_move') {
          this.emitParticles(sx, sy - 8, 10, '#e0f2fe', 110, 3);
        }
        this.csIndex += 1;
        break;
      }
      case 'face':
        if (action.actor === 'player') {
          this.pdir = action.dir;
        } else {
          const npc = this.npcs.find((n) => n.id === action.actor);
          if (npc) npc.dir = action.dir;
        }
        this.csIndex += 1;
        break;
      case 'emote':
        if (action.actor === 'player') {
          this.pEmote = action.emote;
          this.pEmoteTimer = action.duration;
        } else {
          const npc = this.npcs.find((n) => n.id === action.actor);
          if (npc) {
            npc.emote = action.emote;
            npc.emoteTimer = action.duration;
          }
        }
        this.csIndex += 1;
        break;
      case 'spawn':
        this.npcs = this.npcs.filter((n) => n.id !== action.actor);
        this.npcs.push({
          id: action.actor,
          character: action.character,
          name: action.name ?? action.actor,
          x: action.x * TILE_SIZE + 16,
          y: action.y * TILE_SIZE + 16,
          dir: action.dir ?? 'down',
          walkPhase: 0,
          patrolIdx: 0,
          waitTimer: 0,
          visible: true,
          temp: true,
        });
        this.csIndex += 1;
        break;
      case 'setCharacter': {
        const npc = this.npcs.find((n) => n.id === action.actor);
        if (npc) npc.character = action.character;
        this.csIndex += 1;
        break;
      }
      case 'remove':
        this.npcs = this.npcs.filter((n) => n.id !== action.actor);
        this.csIndex += 1;
        break;
      case 'anim':
        if (action.actor === 'player') {
          this.pAnim = action.anim;
          this.pAnimTimer = action.holdPose ? 999 : action.duration;
          if (action.anim === 'charge') {
            this.pCharging = true;
            this.chargeAnimTimer = action.duration;
          }
          if (action.anim === 'kneel') this.pKneeling = true;
          if (action.anim === 'idle' || action.anim === 'stand') this.pKneeling = false;
          if (action.anim === 'hit') this.pHurtFlash = Math.min(0.25, action.duration);
          if (action.anim === 'transform') {
            this.pTransformed = true;
            this.emitParticles(this.px, this.py - 12, 36, '#4ade80', 185, 4.5);
          }
        } else {
          const npc = this.npcs.find((n) => n.id === action.actor);
          if (npc) {
            npc.anim = action.anim;
            npc.holdPose = Boolean(action.holdPose);
            npc.animTimer = action.holdPose ? 999 : action.duration;
            if (action.anim === 'charge') {
              this.emitParticles(npc.x, npc.y - 12, 16, '#fbbf24', 120, 3.5);
            }
            if (action.anim === 'attack' || action.anim === 'blast') {
              this.emitParticles(npc.x, npc.y - 10, 12, '#38bdf8', 110, 3.5);
            }
          }
        }
        if (!action.async) this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'camera':
        if (action.reset) {
          this.camOverride = null;
          this.camZoomOverride = null;
        } else {
          this.camOverride = { x: action.x * TILE_SIZE + 16, y: action.y * TILE_SIZE + 16 };
          if (action.zoom !== undefined) this.camZoomOverride = action.zoom;
        }
        this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'effect':
        if (action.kind === 'flash') this.triggerFlash(action.color ?? '#ffffff', 0.72);
        if (action.kind === 'shake') this.addTrauma(0.68);
        if (action.kind === 'aura_burst') {
          const ax = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const ay = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py - 14;
          this.emitParticles(ax, ay, 36, action.color ?? '#fbbf24', 190, 4.5);
          this.addTrauma(0.5);
        }
        if (action.kind === 'explosion') {
          const ex = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const ey = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py;
          this.emitParticles(ex, ey, 40, '#f97316', 210, 5);
          this.emitParticles(ex, ey, 20, '#fef08a', 140, 4);
          this.addTrauma(0.65);
        }
        if (action.kind === 'beam') {
          const bx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const by = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py - 12;
          const tx = action.tx !== undefined ? action.tx * TILE_SIZE + 16 : bx + 120;
          const ty = action.ty !== undefined ? action.ty * TILE_SIZE + 16 : by;
          this.csEffects.push({
            kind: 'beam',
            x: bx,
            y: by,
            tx,
            ty,
            color: action.color ?? '#fbbf24',
            life: action.duration,
            maxLife: Math.max(0.1, action.duration),
          });
          this.emitParticles(tx, ty, 24, action.color ?? '#fbbf24', 175, 4);
          this.addTrauma(0.45);
        }
        if (action.kind === 'pod_land') {
          const lx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const ly = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py;
          this.csEffects.push({
            kind: 'pod_land',
            x: lx,
            y: ly,
            tx: lx,
            ty: ly,
            color: action.color ?? '#fef08a',
            life: action.duration,
            maxLife: Math.max(0.1, action.duration),
          });
          this.emitParticles(lx, ly, 36, '#d6b48c', 185, 5);
          this.addTrauma(0.72);
        }
        if (action.kind === 'impact') {
          const ix = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const iy = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py - 10;
          this.csEffects.push({
            kind: 'impact',
            x: ix,
            y: iy,
            tx: ix,
            ty: iy,
            color: action.color ?? '#fef08a',
            life: action.duration,
            maxLife: Math.max(0.1, action.duration),
          });
          this.emitParticles(ix, iy, 18, action.color ?? '#fde047', 165, 4);
          this.addTrauma(0.32);
        }
        if (action.kind === 'smoke') {
          const sx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const sy = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py;
          this.emitParticles(sx, sy, 22, action.color ?? '#94a3b8', 75, 6.5);
        }
        if (action.kind === 'light_burst') {
          const lx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const ly = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py;
          this.emitParticles(lx, ly, 30, action.color ?? '#fef08a', 210, 5);
          this.triggerFlash(action.color ?? '#fef3c7', 0.52);
        }
        if (action.kind === 'season_petals' || action.kind === 'season_leaves' || action.kind === 'season_snow' || action.kind === 'fireflies') {
          const col =
            action.kind === 'season_petals'
              ? '#fbcfe8'
              : action.kind === 'season_leaves'
                ? '#f97316'
                : action.kind === 'season_snow'
                  ? '#e0f2fe'
                  : '#fef08a';
          for (let i = 0; i < 24; i++) {
            this.emitParticles(
              this.camX + (Math.random() - 0.5) * 320,
              this.camY + (Math.random() - 0.5) * 180,
              1,
              col,
              action.kind === 'fireflies' ? 18 : 42,
              action.kind === 'season_snow' ? 3 : 4
            );
          }
        }
        if (action.kind === 'kaioken_burst') {
          const kx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const ky = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py - 12;
          this.emitParticles(kx, ky, 42, action.color ?? '#ef4444', 220, 4.8);
          this.triggerFlash('#fca5a5', 0.42);
          this.addTrauma(0.62);
          gameAudio.sfx('kaioken');
        }
        if (action.kind === 'lssj_lightning') {
          const lx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const ly = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py - 14;
          this.emitParticles(lx, ly, 46, '#34d399', 240, 5);
          this.emitParticles(lx, ly, 24, '#fef08a', 190, 3.8);
          this.triggerFlash('#a7f3d0', 0.65);
          this.addTrauma(0.82);
          gameAudio.sfx('power_up_lssj');
        }
        if (action.kind === 'genkidama_charge') {
          const gx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const gy = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py - 32;
          this.emitParticles(gx, gy, 44, '#38bdf8', 175, 4.6);
          this.emitParticles(gx, gy, 20, '#e0f2fe', 120, 3.8);
          this.triggerFlash('#bae6fd', 0.38);
          gameAudio.sfx('genkidama');
        }
        if (action.kind === 'death_beam') {
          const bx = action.x !== undefined ? action.x * TILE_SIZE + 16 : this.px;
          const by = action.y !== undefined ? action.y * TILE_SIZE + 16 : this.py - 12;
          const tx = action.tx !== undefined ? action.tx * TILE_SIZE + 16 : bx + 140;
          const ty = action.ty !== undefined ? action.ty * TILE_SIZE + 16 : by;
          this.csEffects.push({
            kind: 'beam',
            x: bx,
            y: by,
            tx,
            ty,
            color: action.color ?? '#f43f5e',
            life: action.duration,
            maxLife: Math.max(0.1, action.duration),
          });
          this.emitParticles(tx, ty, 30, '#fda4af', 195, 4.2);
          this.triggerFlash('#fecdd3', 0.55);
          this.addTrauma(0.75);
          gameAudio.sfx('death_beam');
        }
        if (!action.async) this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'pod_crash': {
        const cx = action.x * TILE_SIZE + 16;
        const cy = action.y * TILE_SIZE + 16;
        this.csPodCrash = { x: cx, y: cy, elapsed: 0, dur: Math.max(0.8, action.duration), impacted: false };
        gameAudio.sfx('pod_whistle');
        if (!action.async) this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      }
      case 'prop': {
        this.csProps = this.csProps.filter((p) => p.id !== action.id);
        if (!action.remove) {
          this.csProps.push({
            id: action.id,
            kind: action.kind,
            x: action.x * TILE_SIZE + 16,
            y: action.y * TILE_SIZE + 16,
            open: action.open,
            glow: action.glow,
          });
        }
        this.csIndex += 1;
        break;
      }
      case 'tint': {
        this.csTint.kind = action.tint;
        const defaultAlpha =
          action.tint === 'night'
            ? 0.58
            : action.tint === 'warm_indoor'
              ? 0.22
              : action.tint === 'space'
                ? 0.45
                : action.tint === 'crimson'
                  ? 0.32
                  : action.tint === 'namek_storm'
                    ? 0.44
                    : action.tint === 'namek_day'
                      ? 0.16
                      : action.tint === 'otherworld'
                        ? 0.22
                        : 0.28;
        this.csTint.targetAlpha = action.tint === 'none' ? 0 : (action.alpha ?? defaultAlpha);
        this.csTint.speed = action.duration > 0 ? 1 / action.duration : 10;
        if (!action.async) this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      }
      case 'fade': {
        this.csFadeTarget = Math.max(0, Math.min(1, action.to));
        this.csFadeColor = action.color ?? '#090d16';
        this.csFadeSpeed = action.duration > 0 ? 1 / action.duration : 10;
        if (!action.async) this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      }
      case 'sky_cut': {
        if (action.kind === 'none') {
          this.csSkyCut = null;
        } else {
          this.csSkyCut = { kind: action.kind, elapsed: 0, dur: Math.max(0.2, action.duration) };
        }
        if (!action.async) this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      }
      case 'banner':
        this.showBanner(action.title, action.subtitle ?? '', action.duration);
        this.csActionTimer = Math.min(1.4, action.duration);
        this.csIndex += 1;
        break;
      case 'music':
        gameAudio.playMusic(action.track);
        this.csIndex += 1;
        break;
      case 'ambience':
        gameAudio.setAmbience(action.kind);
        this.csIndex += 1;
        break;
      case 'setFlag':
        this.save.flags[action.flag] = action.value ?? true;
        this.updateArcFromFlag(action.flag);
        this.syncQuestCompletions();
        this.refreshMapEntities();
        this.csIndex += 1;
        break;
      case 'unlockSkill':
        if (!this.save.unlockedSkills.includes(action.skillId)) {
          this.save.unlockedSkills.push(action.skillId);
        }
        if (action.skillId !== 'ikari_form') {
          this.save.equippedSpecial = action.skillId;
        }
        this.save.flags[`skill_${action.skillId}`] = true;
        this.csIndex += 1;
        break;
      case 'healFull': {
        const eff = this.getEffectiveStats();
        this.save.stats.hp = eff.maxHp;
        this.save.stats.ki = eff.maxKi;
        this.pGhostHp = eff.maxHp;
        this.csIndex += 1;
        break;
      }
      case 'timeskip': {
        this.save.lifeStage = action.stage;
        this.save.stats.powerLevelNarrative = action.powerLevel;
        if (action.levelBoost) {
          for (let i = 0; i < action.levelBoost; i++) {
            const res = grantXp(this.save.stats, this.save.stats.xpToNext);
            this.save.stats = res.stats;
          }
        }
        const eff = this.getEffectiveStats();
        this.save.stats.hp = eff.maxHp;
        this.save.stats.ki = eff.maxKi;
        this.pGhostHp = eff.maxHp;
        this.csIndex += 1;
        break;
      }
      case 'teleport':
        this.csProps = [];
        this.csPodCrash = null;
        this.loadMap(action.mapId, action.x, action.y, action.dir ?? 'down', true);
        this.csIndex += 1;
        break;
      case 'startBoss': {
        const sp = this.map.spawns.find((s) => s.id === action.spawnId);
        const key = sp ? makeSpawnKey(this.mapId, sp.id) : '';
        const rec = key ? this.save.spawnRegistry?.[key] : undefined;
        const alreadyDefeated =
          !sp ||
          rec?.status === 'defeated' ||
          Boolean(sp.onDefeatFlag && this.save.flags[sp.onDefeatFlag]) ||
          Boolean(sp.hiddenWhenFlag && this.save.flags[sp.hiddenWhenFlag]);
        if (sp && !alreadyDefeated && !this.enemies.some((e) => e.spawnKey === key)) {
          this.spawnEnemy(sp);
        }
        this.csIndex += 1;
        break;
      }
      case 'ending': {
        const endFlag = this.activeCutscene?.onCompleteFlag;
        this.activeCutscene = null;
        if (endFlag) {
          this.save.flags[endFlag] = true;
          this.updateArcFromFlag(endFlag);
        }
        this.syncQuestCompletions();
        this.refreshMapEntities();
        this.save.flags.game_completed = true;
        this.saveGame('autosave', false);
        this.screen = 'ending';
        this.syncBodyState();
        this.emitHud();
        return;
      }
      case 'wait':
        this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'setPlayable':
        this.save.playableCharacter = action.hero;
        this.pLssjActive = false;
        this.pActiveTransform = 'base';
        this.pKaiokenLevel = 0;
        this.pTransformed = false;
        if (action.hero === 'abel') {
          this.showBanner('AGORA JOGÁVEL: ABEL', 'Defendendo o Legado Saiyajin', 2.4);
        } else if (action.hero === 'hana') {
          this.showBanner('AGORA JOGÁVEL: HANA', 'Instinto Selvagem Saiyajin', 2.4);
        } else if (action.hero === 'gohan') {
          this.showBanner('AGORA JOGÁVEL: GOHAN', 'Herdeiro da Força', 2.4);
        } else if (action.hero === 'yoru') {
          this.showBanner('AGORA JOGÁVEL: YORU', 'A Despedida da Mestra no 25º Torneio', 2.6);
        } else if (action.hero === 'trunks_kid') {
          this.showBanner('AGORA JOGÁVEL: TRUNKS', 'Final do Torneio Infantil', 2.6);
        } else if (action.hero === 'liabel') {
          this.showBanner('AGORA JOGÁVEL: LIABEL', 'A Fusão Metamoru dos Irmãos!', 2.8);
          this.save.liabelUnlocked = true;
          this.save.flags.liabel_unlocked = true;
        } else {
          this.showBanner('AGORA JOGÁVEL: LIAM', 'Retorno do Guerreiro', 2.4);
        }
        this.csIndex += 1;
        break;
      case 'grantZenkai': {
        const nextStage = Math.max(this.save.abelZenkaiStage ?? 0, Math.min(4, action.stage));
        const z = getAbelZenkaiStats(nextStage);
        this.save.abelZenkaiStage = z.stage;
        this.save.abelPowerLevel = z.powerLevel;
        this.emitParticles(this.px, this.py - 12, 34, '#c084fc', 190, 4.5);
        this.triggerFlash('#e9d5ff', 0.45);
        this.showToast(`Zenkai de Abel ${z.stage}/4 — PL ${z.powerLevel.toLocaleString('pt-BR')}!`);
        this.csIndex += 1;
        break;
      }
      case 'setKaioken': {
        const lvl = action.level as KaiokenTier;
        this.pKaiokenLevel = lvl;
        this.save.kaiokenLevel = lvl;
        if (lvl > 0) {
          this.pActiveTransform = 'kaioken';
          if (!this.save.equippedTransform || this.save.equippedTransform === 'base') {
            this.save.equippedTransform = 'kaioken';
          }
        }
        if (lvl > (this.save.maxKaiokenUnlocked ?? 0)) {
          this.save.maxKaiokenUnlocked = lvl;
        }
        if (action.maxUnlocked !== undefined && action.maxUnlocked > (this.save.maxKaiokenUnlocked ?? 0)) {
          this.save.maxKaiokenUnlocked = action.maxUnlocked;
        }
        if (lvl > 0) {
          this.emitParticles(this.px, this.py - 12, 32, getKaiokenProfile(lvl).auraColor, 185, 4.2);
          gameAudio.sfx('kaioken');
        }
        this.csIndex += 1;
        break;
      }
      case 'unlockLssj':
        this.save.lssjUnlocked = true;
        this.save.flags.lssj_unlocked = true;
        this.save.equippedTransform = 'lssj';
        this.pActiveTransform = 'lssj';
        this.pLssjActive = true;
        this.pTransformed = true;
        this.pKaiokenLevel = 0;
        if (!this.save.unlockedSkills.includes('lssj_form')) {
          this.save.unlockedSkills.push('lssj_form');
        }
        if (!this.save.unlockedSkills.includes('rebirth_nova')) {
          this.save.unlockedSkills.push('rebirth_nova');
        }
        this.save.equippedSpecial = 'rebirth_nova';
        this.save.stats.powerLevelNarrative = 185000000;
        this.emitParticles(this.px, this.py - 12, 54, '#34d399', 260, 5.2);
        this.triggerFlash('#a7f3d0', 0.72);
        this.addTrauma(0.88);
        gameAudio.sfx('power_up_lssj');
        gameAudio.playMusic('lssj');
        this.showBanner('LENDÁRIO SUPER SAIYAJIN', 'O Poder Além dos Limites!', 3.0);
        this.csIndex += 1;
        break;
      case 'unlockLssjFp':
        this.save.lssjFpUnlocked = true;
        this.save.flags.lssj_fp_unlocked = true;
        this.save.equippedTransform = 'lssj_fp';
        this.pActiveTransform = 'lssj_fp';
        this.pLssjActive = true;
        this.pTransformed = true;
        this.pKaiokenLevel = 0;
        if (!this.save.unlockedSkills.includes('tempest_100')) {
          this.save.unlockedSkills.push('tempest_100');
        }
        this.emitParticles(this.px, this.py - 12, 60, '#86efac', 270, 5.5);
        this.triggerFlash('#dcfce7', 0.72);
        this.addTrauma(0.85);
        gameAudio.sfx('power_up_lssj');
        this.showBanner('LSSJ PODER TOTAL', 'Energia Perfeitamente Dominada!', 3.0);
        this.csIndex += 1;
        break;
      case 'unlockLssj2':
        this.save.lssj2Unlocked = true;
        this.save.flags.lssj2_unlocked = true;
        this.save.equippedTransform = 'lssj2';
        this.pActiveTransform = 'lssj2';
        this.pLssjActive = true;
        this.pTransformed = true;
        this.pKaiokenLevel = 0;
        this.emitParticles(this.px, this.py - 12, 70, '#bef264', 290, 5.8);
        this.triggerFlash('#fef9c3', 0.78);
        this.addTrauma(0.92);
        gameAudio.sfx('power_up_lssj');
        this.showBanner('LENDÁRIO SUPER SAIYAJIN 2', 'A Ira Que Rompe o Céu!', 3.2);
        this.csIndex += 1;
        break;
      case 'unlockAbelLssj':
        this.save.abelLssjUnlocked = true;
        this.save.flags.abel_lssj_unlocked = true;
        if (this.save.playableCharacter === 'abel') {
          this.save.equippedTransform = 'lssj';
          this.pActiveTransform = 'lssj';
          this.pLssjActive = true;
          this.pTransformed = true;
        }
        this.emitParticles(this.px, this.py - 12, 56, '#6ee7b7', 260, 5.2);
        this.triggerFlash('#a7f3d0', 0.68);
        gameAudio.sfx('power_up_lssj');
        this.showBanner('ABEL · LSSJ DESPERTO', 'O Orgulho do Irmão Mais Novo!', 3.0);
        this.csIndex += 1;
        break;
      case 'unlockAbelLssj2':
        this.save.abelLssj2Unlocked = true;
        this.save.flags.abel_lssj2_unlocked = true;
        if (this.save.playableCharacter === 'abel') {
          this.save.equippedTransform = 'lssj2';
          this.pActiveTransform = 'lssj2';
          this.pLssjActive = true;
          this.pTransformed = true;
        }
        this.emitParticles(this.px, this.py - 12, 74, '#bef264', 300, 6.0);
        this.triggerFlash('#e0f2fe', 0.8);
        this.addTrauma(0.95);
        gameAudio.sfx('power_up_lssj');
        this.showBanner('ABEL · LSSJ 2', 'Raios da Fúria Protetora!', 3.2);
        this.csIndex += 1;
        break;
      case 'unlockLssj3':
        this.save.lssj3Unlocked = true;
        this.save.flags.lssj3_unlocked = true;
        this.save.equippedTransform = 'lssj3';
        this.pActiveTransform = 'lssj3';
        this.pLssjActive = true;
        this.pTransformed = true;
        this.pKaiokenLevel = 0;
        this.save.stats.powerLevelNarrative = Math.max(this.save.stats.powerLevelNarrative, 980000000);
        this.emitParticles(this.px, this.py - 12, 80, '#fde047', 310, 6.2);
        this.triggerFlash('#fef9c3', 0.85);
        this.addTrauma(0.95);
        gameAudio.sfx('power_up_lssj');
        gameAudio.playMusic('lssj');
        this.showBanner('LENDÁRIO SUPER SAIYAJIN 3', 'Poder Ofensivo Supremo · Dreno Elevado!', 3.4);
        this.csIndex += 1;
        break;
      case 'unlockAbelSsjIkari':
        this.save.ssjIkariUnlocked = true;
        this.save.flags.ssj_ikari_unlocked = true;
        if (this.save.playableCharacter === 'abel') {
          this.save.equippedTransform = 'ssj_ikari';
          this.pActiveTransform = 'ssj_ikari';
          this.pLssjActive = true;
          this.pTransformed = true;
        }
        this.emitParticles(this.px, this.py - 12, 84, '#f59e0b', 320, 6.4);
        this.triggerFlash('#fef3c7', 0.88);
        this.addTrauma(0.96);
        gameAudio.sfx('power_up_lssj');
        this.showBanner('ABEL · SSJ IKARI', 'SSJ Poder Total + Ikari — Além do LSSJ3!', 3.4);
        this.csIndex += 1;
        break;
      case 'unlockLiabelFusion':
        this.save.liabelUnlocked = true;
        this.save.lssjIkari2Unlocked = true;
        this.save.flags.liabel_unlocked = true;
        this.save.flags.lssj_ikari2_unlocked = true;
        this.save.playableCharacter = 'liabel';
        this.save.equippedTransform = 'lssj_ikari2';
        this.pActiveTransform = 'lssj_ikari2';
        this.pLssjActive = true;
        this.pTransformed = true;
        this.pKaiokenLevel = 0;
        this.emitParticles(this.px, this.py - 12, 88, '#ef4444', 330, 6.5);
        this.triggerFlash('#fecaca', 0.9);
        this.addTrauma(0.98);
        gameAudio.sfx('power_up_lssj');
        this.showBanner('LIABEL · LSSJ IKARI 2', 'A Fusão Suprema de Liam e Abel!', 3.4);
        this.csIndex += 1;
        break;
      case 'unlockSsj4':
        this.save.ssj4Unlocked = true;
        this.save.flags.ssj4_unlocked = true;
        this.save.playableCharacter = 'liam';
        this.save.equippedTransform = 'ssj4';
        this.pActiveTransform = 'ssj4';
        this.pLssjActive = true;
        this.pTransformed = true;
        this.pKaiokenLevel = 0;
        this.save.stats.powerLevelNarrative = Math.max(this.save.stats.powerLevelNarrative, 2500000000);
        for (const sk of ['dragon_pulse_ssj4', 'tempest_barrage_ssj4', 'dragon_fist_ssj4']) {
          if (!this.save.unlockedSkills.includes(sk)) this.save.unlockedSkills.push(sk);
        }
        this.save.equippedSpecial = 'dragon_fist_ssj4';
        this.emitParticles(this.px, this.py - 12, 96, '#dc2626', 350, 6.8);
        this.triggerFlash('#fee2e2', 0.92);
        this.addTrauma(1.0);
        gameAudio.sfx('power_up_lssj');
        gameAudio.playMusic('final_battle');
        this.showBanner('SUPER SAIYAJIN 4', 'O Poder Instintivo Carmesim Desperta!', 3.6);
        this.csIndex += 1;
        break;
      case 'sfx':
        gameAudio.sfx(action.id);
        this.csIndex += 1;
        break;
    }
  }

  private updateArcFromFlag(flag: string) {
    if (flag === 'childhood_done') {
      this.save.lifeStage = 'teen';
      this.save.stats.powerLevelNarrative = 320;
    } else if (flag === 'arrived_tournament') {
      this.save.arc = 'arc1_tournament';
      this.save.lifeStage = 'teen';
      this.save.stats.powerLevelNarrative = 490;
    } else if (flag === 'arc1_done') {
      this.save.arc = 'timeskip';
    } else if (flag === 'timeskip_seen') {
      this.save.arc = 'arc2_raditz';
      this.save.lifeStage = 'adult';
      this.save.stats.powerLevelNarrative = 12800;
    } else if (flag === 'arc2_done') {
      this.save.arc = 'arc3_invasion';
    } else if (flag === 'arc3_done') {
      this.save.arc = 'arc4_brothers';
      this.save.stats.powerLevelNarrative = 45300;
    } else if (flag === 'arc4_done') {
      this.save.arc = 'arc5_great_ape';
    } else if (flag === 'arc5_done') {
      this.save.arc = 'final_rebirth';
    } else if (flag === 'aftermath_started') {
      this.save.arc = 'arc1_5_aftermath';
    } else if (flag === 'otherworld_arrived') {
      this.save.arc = 'arc2_king_kai';
      this.save.liamDead = true;
    } else if (flag === 'namek_arrived') {
      this.save.arc = 'arc2_namek';
    } else if (flag === 'liam_resurrected') {
      this.save.liamDead = false;
      this.save.stats.powerLevelNarrative = 3800000;
    } else if (flag === 'namek_epilogue_started') {
      this.save.arc = 'arc2_epilogue';
      this.save.datingBulma = true;
    } else if (flag === 'arc3_started') {
      this.save.arc = 'arc3_nova_geracao';
      this.save.datingBulma = true;
    } else if (flag === 'arc3_androids_started') {
      this.save.arc = 'arc3_androids';
    } else if (flag === 'arc3_cell_games_started') {
      this.save.arc = 'arc3_cell_games';
    } else if (flag === 'arc3_epilogue_started') {
      this.save.arc = 'arc3_epilogue';
    } else if (flag === 'namek_dragon_balls_gathered') {
      this.save.namekDragonBalls = 7;
    } else if (flag === 'arc4_started') {
      this.save.arc = 'arc4_seven_years';
    } else if (flag === 'arc4_s01_done') {
      this.save.arc = 'arc4_reunion';
    } else if (flag === 'arc4_s02_done') {
      this.save.arc = 'arc4_tournament_25';
    } else if (flag === 'arc4_s03_done') {
      this.save.arc = 'arc4_brothers_duel';
    } else if (flag === 'arc4_s04_done') {
      this.save.arc = 'arc4_kids_training';
    } else if (flag === 'arc4_s05_done') {
      this.save.arc = 'arc4_majin_buu';
    } else if (flag === 'arc4_s06_done') {
      this.save.arc = 'arc4_abel_ikari';
    } else if (flag === 'arc4_s07_done') {
      this.save.arc = 'arc4_buutenks';
    } else if (flag === 'arc4_s08_done') {
      this.save.arc = 'arc4_buuhan_fusion';
    } else if (flag === 'arc4_s09_done') {
      this.save.arc = 'arc4_kid_buu';
    } else if (flag === 'arc4_s10_done') {
      this.save.arc = 'arc4_epilogue_reborn';
    }
  }

  private update(dt: number) {
    this.time += dt;
    this.transitionAlpha = Math.max(0, this.transitionAlpha - dt * 2.2);
    this.flashAlpha = Math.max(0, this.flashAlpha - dt * 2.4);
    this.trauma = Math.max(0, this.trauma - dt * 1.9);
    if (this.saveFlashTimer > 0) this.saveFlashTimer -= dt;

    if (this.areaBanner) {
      this.areaBanner.timer -= dt;
      if (this.areaBanner.timer <= 0) this.areaBanner = null;
    }
    if (this.toast) {
      this.toast.timer -= dt;
      if (this.toast.timer <= 0) this.toast = null;
    }
    if (this.buuRegenNotice) {
      this.buuRegenNotice.timer -= dt;
      if (this.buuRegenNotice.timer <= 0) this.buuRegenNotice = null;
    }

    // Typewriter reveal ticks smoothly even during pause? No, only playing.
    if (this.screen === 'playing' && this.dialogueQueue.length > 0) {
      const line = this.dialogueQueue[this.dialogueIdx];
      if (line && this.dialogueCharIdx < line.text.length) {
        this.dialogueCharTimer += dt;
        const step = 0.018;
        while (this.dialogueCharTimer >= step && this.dialogueCharIdx < line.text.length) {
          this.dialogueCharTimer -= step;
          this.dialogueCharIdx += 1;
          if (this.dialogueCharIdx % 3 === 0) gameAudio.sfx('dialogue');
        }
        if (this.dialogueCharIdx >= line.text.length && line.choices?.length) {
          this.dialogueChoicesVisible = true;
        }
      }
    }

    // Update ambient flakes regardless of title/playing
    this.updateAmbient(dt);

    if (this.screen === 'title') {
      // Gentle panoramic drift on title background canvas underneath art
      this.camX = Math.sin(this.time * 0.14) * 40 + (this.map.width * TILE_SIZE) * 0.5;
      this.camY = Math.cos(this.time * 0.1) * 18 + (this.map.height * TILE_SIZE) * 0.5;
      return;
    }

    if (this.screen !== 'playing' || this.shopOpen || this.travelOpen) return;

    this.save.playTimeSec += dt;

    // Tick destructible hit flashes in update() instead of mutating inside render()
    for (const d of this.destructibles) {
      if (d.flash > 0) d.flash = Math.max(0, d.flash - dt);
    }

    // Tick meal buff timer
    if (this.save.activeMealBuff) {
      this.save.activeMealBuff.remainingSec -= dt;
      if (this.save.activeMealBuff.remainingSec <= 0) {
        this.save.activeMealBuff = null;
        this.showToast('O efeito da refeição passou.');
      }
    }

    // Decay boss anti-spam counters
    if (this.specialSpamDecay > 0) {
      this.specialSpamDecay -= dt;
      if (this.specialSpamDecay <= 0) {
        this.specialSpamCount = 0;
      }
    }
    if (this.meleeSpamDecay > 0) {
      this.meleeSpamDecay -= dt;
      if (this.meleeSpamDecay <= 0) {
        this.meleeSpamCount = 0;
      }
    }

    // Tick active training challenge timer
    if (this.activeTraining && !this.activeCutscene && this.dialogueQueue.length === 0) {
      this.activeTraining.timeLeft -= dt;
      if (this.activeTraining.timeLeft <= 0) {
        this.showToast(`Tempo esgotado em ${this.activeTraining.title}. Tente novamente!`);
        // Clear leftover training spawns
        this.enemies = this.enemies.filter((e) => !e.spawnId.startsWith('train_'));
        this.activeTraining = null;
      }
    }

    if (this.chargeAnimTimer > 0) {
      this.chargeAnimTimer -= dt;
      if (this.chargeAnimTimer <= 0 && this.activeCutscene) {
        this.pCharging = false;
      }
    }

    if (this.pendingCutsceneId) {
      this.pendingCutsceneTimer -= dt;
      if (this.pendingCutsceneTimer <= 0) {
        const nextCs = this.pendingCutsceneId;
        this.pendingCutsceneId = null;
        this.startCutscene(nextCs);
      }
    }

    // Hitstop pauses sim physics while effects/camera still decay
    if (this.hitstop > 0) {
      this.hitstop = Math.max(0, this.hitstop - dt);
      this.updateParticles(dt * 0.45);
      return;
    }

    // Smooth ghost HP bar
    this.pGhostHp += (this.save.stats.hp - this.pGhostHp) * Math.min(1, dt * 4.5);

    if (this.activeCutscene) {
      this.updateCutscene(dt);
      this.updateParticles(dt);
      this.updateCamera(dt);
      this.hudEmitTimer += dt;
      if (this.hudEmitTimer >= 0.08) {
        this.hudEmitTimer = 0;
        this.emitHud();
      }
      return;
    }

    if (this.beamClash) {
      this.updateBeamClash(dt);
      this.updateParticles(dt);
      this.updateFloats(dt);
      this.updateCamera(dt);
      this.touchJustPressed.clear();
      this.hudEmitTimer += dt;
      if (this.hudEmitTimer >= 0.05) {
        this.hudEmitTimer = 0;
        this.emitHud();
      }
      return;
    }

    if (this.dialogueQueue.length === 0) {
      this.updatePlayer(dt);
      this.updateEnemies(dt);
      this.updateProjectiles(dt);
      this.updateBeams(dt);
      this.updateShockwaves(dt);
      this.updatePickups(dt);
      this.checkPortalsAndTriggers();

      // Periodic respawn check using monotonic playTimeSec cooldowns
      this.respawnCheckTimer += dt;
      if (this.respawnCheckTimer >= 0.5) {
        this.respawnCheckTimer = 0;
        this.refreshMapEntities();
      }

      // Active Yoru support during Buuhan & Kid Buu battles (Arco 4)
      const supportFight = this.enemies.some(
        (e) => (e.kind === 'buuhan_boss' || e.kind === 'kid_buu_boss') && e.state !== 'ko'
      );
      this.yoruSupportActive =
        supportFight && Boolean(this.save.flags.a4_yoru_support_enabled || this.save.flags.a4_s10_yoru_done);
      if (this.yoruSupportActive) {
        this.yoruSupportTimer += dt;
        if (this.yoruSupportTimer >= 5.5) {
          this.yoruSupportTimer = 0;
          const eff = this.getEffectiveStats();
          const hpHeal = Math.max(12, Math.round(eff.maxHp * 0.08));
          const kiHeal = Math.max(12, Math.round(eff.maxKi * 0.14));
          this.save.stats.hp = Math.min(eff.maxHp, this.save.stats.hp + hpHeal);
          this.save.stats.ki = Math.min(eff.maxKi, this.save.stats.ki + kiHeal);
          this.emitParticles(this.px, this.py - 12, 14, '#86efac', 110, 3.6);
          this.spawnFloat(this.px, this.py - 36, `SUPORTE YORU +${hpHeal} HP`, '#86efac', false);
        }
      } else {
        this.yoruSupportTimer = 0;
      }
    }

    this.updateNpcs(dt);
    this.updateParticles(dt);
    this.updateFloats(dt);
    this.updateAfterimages(dt);
    this.updateCamera(dt);

    this.touchJustPressed.clear();
    this.hudEmitTimer += dt;
    if (this.hudEmitTimer >= 0.06) {
      this.hudEmitTimer = 0;
      this.emitHud();
    }
  }

  private dirVector(dir: Direction): { x: number; y: number } {
    switch (dir) {
      case 'up': return { x: 0, y: -1 };
      case 'down': return { x: 0, y: 1 };
      case 'left': return { x: -1, y: 0 };
      case 'right': return { x: 1, y: 0 };
    }
  }

  private updatePlayer(dt: number) {
    const eff = this.getEffectiveStats();

    // Cooldowns & timers
    this.pInvuln = Math.max(0, this.pInvuln - dt);
    this.pHurtFlash = Math.max(0, this.pHurtFlash - dt);
    this.pDodgeCooldown = Math.max(0, this.pDodgeCooldown - dt);
    this.pBlastCooldown = Math.max(0, this.pBlastCooldown - dt);
    this.pSpecialCooldown = Math.max(0, this.pSpecialCooldown - dt);
    this.pDashCooldown = Math.max(0, this.pDashCooldown - dt);
    this.pAttackBuffer = Math.max(0, this.pAttackBuffer - dt);
    if (this.pComboDisplayTimer > 0) {
      this.pComboDisplayTimer -= dt;
      if (this.pComboDisplayTimer <= 0) this.pComboCounter = 0;
    }
    if (this.pComboResetTimer > 0) {
      this.pComboResetTimer -= dt;
      if (this.pComboResetTimer <= 0) this.pAttackStep = 0;
    }
    this.pScaleX += (1 - this.pScaleX) * Math.min(1, dt * 14);
    this.pScaleY += (1 - this.pScaleY) * Math.min(1, dt * 14);

    // Input direction
    let ix = this.touchMoveX;
    let iy = this.touchMoveY;
    if (this.keysHeld.has('arrowleft') || this.keysHeld.has('a')) ix -= 1;
    if (this.keysHeld.has('arrowright') || this.keysHeld.has('d')) ix += 1;
    if (this.keysHeld.has('arrowup') || this.keysHeld.has('w')) iy -= 1;
    if (this.keysHeld.has('arrowdown') || this.keysHeld.has('s')) iy += 1;

    const ilen = Math.hypot(ix, iy);
    if (ilen > 1) {
      ix /= ilen;
      iy /= ilen;
    }

    // Consume justPressed actions
    if (this.touchJustPressed.has('j') || this.touchJustPressed.has(' ') || this.touchJustPressed.has('z')) {
      this.pAttackBuffer = 0.14;
    }
    if (this.touchJustPressed.has('e') || this.touchJustPressed.has('f')) {
      if (this.tryInteract()) return;
    }
    if (this.touchJustPressed.has('t')) {
      this.toggleIkari();
    }
    if (this.touchJustPressed.has('v')) {
      this.cycleKaioken();
    }
    if (this.touchJustPressed.has('k') || this.touchJustPressed.has('x')) {
      this.tryKiBlast(eff.kiPow);
    }
    if (this.touchJustPressed.has('i')) {
      this.trySpecial(eff.kiPow);
    }
    if (this.touchJustPressed.has('u')) {
      this.tryBurstDash(eff.str);
    }
    if (this.touchJustPressed.has('shift') || this.touchJustPressed.has('l')) {
      this.tryDodge(ix, iy);
    }

    // Hold charging / blocking
    this.pCharging = this.keysHeld.has('c') || this.touchCharging;
    const wantBlock = this.keysHeld.has('b') || this.keysHeld.has('q') || this.touchBlocking;
    if (wantBlock && !this.pBlocking) {
      this.pBlockTimer = 0.24; // parry window!
    }
    this.pBlocking = wantBlock;
    this.pBlockTimer = Math.max(0, this.pBlockTimer - dt);

    // Ki regen / charge / Ikari / LSSJ / Kaioken drain & recoil (with Skill Tree + Bond bonuses!)
    const tree = computeSkillTreeBonuses(this.save.skillLevels);
    const bonds = getBondBonuses(this.save.stats);
    const prevKi = this.save.stats.ki;
    const isTransformed = this.pTransformed || this.pLssjActive || this.pActiveTransform !== 'base';
    const activeTransformKey: TransformId =
      this.pActiveTransform !== 'base' && this.pActiveTransform !== 'kaioken'
        ? this.pActiveTransform
        : this.pLssjActive
          ? 'lssj'
          : this.pTransformed
            ? 'ikari'
            : 'base';
    const tProfile = TRANSFORM_PROFILES[activeTransformKey];
    const kiDrainMult = computeTransformDrainMult(eff.kiPow);
    if (isTransformed && !this.pCharging) {
      const drainAmt = (eff.maxKi * (tProfile.kiDrainPerSec / 100)) * tree.ikariDrainMult * kiDrainMult * dt;
      this.save.stats.ki = Math.max(0, Math.min(eff.maxKi, prevKi - drainAmt));
    } else {
      const rawRegen = tickKiRegen(this.save.stats.ki, eff.maxKi, dt, this.pCharging, false);
      const deltaKi = Math.max(0, rawRegen - prevKi);
      this.save.stats.ki = Math.max(0, Math.min(eff.maxKi, prevKi + deltaKi * tree.kiRegenMult * bonds.kiRegenMult));
    }
    if (isTransformed && tProfile.hpRecoilPerSec > 0) {
      const floorHp = eff.maxHp * 0.1;
      if (this.save.stats.hp > floorHp) {
        this.save.stats.hp = Math.max(floorHp, this.save.stats.hp - eff.maxHp * tProfile.hpRecoilPerSec * dt);
      }
    }
    if (this.pKaiokenLevel > 0) {
      if (this.save.playableCharacter !== 'liam') {
        this.pKaiokenLevel = 0;
        this.save.kaiokenLevel = 0;
      } else {
        const kk = getKaiokenProfile(this.pKaiokenLevel);
        this.save.stats.ki = Math.max(0, this.save.stats.ki - kk.kiDrainPerSec * tree.kiCostMult * kiDrainMult * dt);
        if (kk.hpRecoilPerSec > 0) {
          this.save.stats.hp = Math.max(1, this.save.stats.hp - kk.hpRecoilPerSec * tree.kaiokenRecoilMult * eff.maxHp * dt);
        }
        if (Math.random() < 0.35) {
          this.emitParticles(this.px + (Math.random() - 0.5) * 18, this.py - 12, 1, kk.auraColor, 65, 3);
        }
        if (this.save.stats.ki <= 0.5 || this.save.stats.hp <= eff.maxHp * 0.06) {
          this.pKaiokenLevel = 0;
          this.save.kaiokenLevel = 0;
          this.showToast('Kaioken desativado — limite físico atingido!');
        }
      }
    }
    if (this.pActiveTransform === 'lssj3' && Math.random() < 0.42) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 24, this.py - 12, 1, '#fde047', 95, 3.6);
    } else if (this.pActiveTransform === 'lssj2' && Math.random() < 0.34) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 22, this.py - 10, 1, '#86efac', 82, 3.0);
    } else if (this.pActiveTransform === 'ssj_ikari' && Math.random() < 0.38) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 22, this.py - 10, 1, Math.random() < 0.5 ? '#facc15' : '#4ade80', 92, 3.3);
    } else if (this.pActiveTransform === 'lssj_ikari2' && Math.random() < 0.44) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 24, this.py - 12, 1, Math.random() < 0.5 ? '#f87171' : '#86efac', 105, 3.6);
    } else if (this.pActiveTransform === 'ssj4' && Math.random() < 0.46) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 26, this.py - 10, 1, Math.random() < 0.5 ? '#dc2626' : '#facc15', 108, 3.8);
    } else if ((this.pLssjActive || this.pActiveTransform === 'lssj' || this.pActiveTransform === 'lssj_fp') && Math.random() < 0.25) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 20, this.py - 8, 1, '#34d399', 70, 2.8);
    } else if (this.pTransformed && Math.random() < 0.2) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 18, this.py - 8, 1, '#4ade80', 60, 2.5);
    }
    if (isTransformed && this.save.stats.ki <= 0.5) {
      this.pTransformed = false;
      this.pLssjActive = false;
      this.pActiveTransform = 'base';
      this.showToast('Transformação desativada (Ki esgotado).');
      gameAudio.playMusic(this.map.music);
    }
    const auraColor =
      this.pActiveTransform === 'ssj4'
        ? '#dc2626'
        : this.pActiveTransform === 'lssj_ikari2'
          ? '#f87171'
          : this.pActiveTransform === 'ssj_ikari'
            ? '#f59e0b'
            : this.pActiveTransform === 'lssj3'
              ? '#fde047'
              : this.pLssjActive
                ? '#34d399'
                : this.pKaiokenLevel > 0
                  ? '#ef4444'
                  : this.pTransformed
                    ? '#4ade80'
                    : '#7dd3fc';
    if (this.pCharging && this.save.stats.ki > prevKi && Math.random() < 0.35) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 20, this.py - 8, 1, auraColor, 35, 3);
    }

    // Dodge movement override
    if (this.pDodgeTimer > 0) {
      this.pDodgeTimer -= dt;
      if (this.afterimages.length >= MAX_AFTERIMAGES) this.afterimages.shift();
      this.afterimages.push({
        x: this.px,
        y: this.py,
        dir: this.pdir,
        life: 0.2,
        maxLife: 0.2,
        color: auraColor,
      });
    } else if (this.pAttackTimer > 0) {
      this.pAttackTimer -= dt;
      this.pvx *= Math.pow(0.05, dt);
      this.pvy *= Math.pow(0.05, dt);
      this.checkMeleeHits(eff.str);
    } else {
      // Buffered melee combo attack
      if (this.pAttackBuffer > 0 && !this.pCharging) {
        this.pAttackBuffer = 0;
        this.startMeleeAttack();
      }
      const speed = (122 + eff.spd * 2.4) * (this.pBlocking ? 0.35 : this.pCharging ? 0.15 : 1);
      this.pvx = ix * speed;
      this.pvy = iy * speed;
      if (ilen > 0.15) {
        if (Math.abs(ix) >= Math.abs(iy)) this.pdir = ix > 0 ? 'right' : 'left';
        else this.pdir = iy > 0 ? 'down' : 'up';
        this.pWalk += dt * (ilen * 3.8);
      }
    }

    this.moveActorWithCollisions(this.pvx * dt, this.pvy * dt);
  }

  private moveActorWithCollisions(dx: number, dy: number) {
    const radius = 10;
    let nx = this.px + dx;
    let ny = this.py + dy;

    const minX = radius + 2;
    const minY = radius + 2;
    const maxX = this.map.width * TILE_SIZE - radius - 2;
    const maxY = this.map.height * TILE_SIZE - radius - 2;
    nx = Math.max(minX, Math.min(maxX, nx));
    ny = Math.max(minY, Math.min(maxY, ny));

    const resolved = this.collideTiles(nx, ny, radius);
    this.px = resolved.x;
    this.py = resolved.y;

    // Collide unbroken solid destructibles
    for (const d of this.destructibles) {
      if (d.broken || d.kind === 'bush') continue;
      const r = resolveCircleRectCollision(this.px, this.py, radius, { x: d.x - 11, y: d.y - 11, w: 22, h: 22 });
      this.px = r.x;
      this.py = r.y;
    }
  }

  private collideTiles(cx: number, cy: number, radius: number): { x: number; y: number } {
    let x = cx;
    let y = cy;
    const minTx = Math.max(0, Math.floor((x - radius) / TILE_SIZE) - 1);
    const maxTx = Math.min(this.map.width - 1, Math.floor((x + radius) / TILE_SIZE) + 1);
    const minTy = Math.max(0, Math.floor((y - radius) / TILE_SIZE) - 1);
    const maxTy = Math.min(this.map.height - 1, Math.floor((y + radius) / TILE_SIZE) + 1);

    for (let ty = minTy; ty <= maxTy; ty++) {
      const row = this.map.tiles[ty] ?? '';
      for (let tx = minTx; tx <= maxTx; tx++) {
        const tile = decodeTile(row[tx] ?? '.');
        if (!isSolidTile(tile)) continue;
        const r = resolveCircleRectCollision(x, y, radius, {
          x: tx * TILE_SIZE,
          y: ty * TILE_SIZE,
          w: TILE_SIZE,
          h: TILE_SIZE,
        });
        x = r.x;
        y = r.y;
      }
    }
    return { x, y };
  }

  private startMeleeAttack() {
    const eff = this.getEffectiveStats();
    const recMult = computeAttackRecoveryMult(eff.spd);
    this.pAttackStep = (this.pAttackStep % 3) + 1;
    this.pAttackTimer = (this.pAttackStep === 3 ? 0.24 : 0.17) * recMult;
    this.pComboResetTimer = Math.max(0.45, 0.58 * recMult);
    this.pAttackHitSet.clear();
    const dv = this.dirVector(this.pdir);
    this.pvx = dv.x * (this.pAttackStep === 3 ? 170 : 105);
    this.pvy = dv.y * (this.pAttackStep === 3 ? 170 : 105);
    this.pScaleX = 1.12;
    this.pScaleY = 0.9;
    gameAudio.sfx('swing');
  }

  private checkMeleeHits(str: number) {
    const dv = this.dirVector(this.pdir);
    const hitX = this.px + dv.x * 24;
    const hitY = this.py - 8 + dv.y * 22;
    const hitR = this.pAttackStep === 3 ? 30 : 24;
    const diffMult = getDifficultyMultiplier(this.settings.difficulty, 'player');

    // Hit destructibles
    for (const d of this.destructibles) {
      if (d.broken || this.pAttackHitSet.has(d.id)) continue;
      if (Math.hypot(d.x - hitX, d.y - hitY) <= hitR + 12) {
        this.pAttackHitSet.add(d.id);
        this.damageDestructible(d, 20);
      }
    }

    // Hit enemies
    const tree = computeSkillTreeBonuses(this.save.skillLevels);
    const bonds = getBondBonuses(this.save.stats);
    const critChance = 0.14 + tree.critChanceBonus + bonds.critBonus + computeStrCritBonus(str);
    const comboStrMult = computeStrComboBonus(str, this.pAttackStep);
    const breaksGuardOnFinisher = this.pAttackStep === 3 && str >= 48;
    for (const e of this.enemies) {
      if (e.state === 'ko' || e.invuln > 0 || this.pAttackHitSet.has(e.id)) continue;
      if (Math.hypot(e.x - hitX, e.y - 8 - hitY) <= hitR + e.arch.radius) {
        this.pAttackHitSet.add(e.id);
        const isCrit = Math.random() < critChance;
        const dmg = calculateDamage({
          attackerPower: str,
          defenderDefense: e.arch.defense,
          // Transform scaling is already applied inside computeEffectiveStats (avoid double-multiplier)
          multiplier: tree.meleeMult * comboStrMult,
          comboStep: this.pAttackStep,
          isCrit,
          difficultyScale: diffMult,
          variance: 0.94 + Math.random() * 0.12,
        });
        this.damageEnemy(e, dmg, dv.x, dv.y, this.pAttackStep === 3 ? 210 : 110, this.pAttackStep === 3 || isCrit, breaksGuardOnFinisher, false);
      }
    }
  }

  private damageDestructible(d: DestructibleState, dmg: number) {
    d.hp -= dmg;
    d.flash = 0.12;
    gameAudio.sfx('hit');
    this.emitParticles(d.x, d.y, 6, d.kind === 'bush' ? '#4ade80' : '#d6a066', 85, 3);
    if (d.hp <= 0) {
      d.broken = true;
      this.emitParticles(d.x, d.y, 12, d.kind === 'boulder' ? '#94a3b8' : d.kind === 'bush' ? '#22c55e' : '#b45309', 120, 4);
      if (d.dropType === 'herb') {
        const key = `${this.mapId}:${d.id}`;
        this.save.brokenDestructibles = this.save.brokenDestructibles ?? [];
        if (!this.save.brokenDestructibles.includes(key)) this.save.brokenDestructibles.push(key);
        this.save.counters.herbs_gathered = Math.min(3, (this.save.counters.herbs_gathered ?? 0) + 1);
        this.save.inventory.mountain_herb = (this.save.inventory.mountain_herb ?? 0) + 1;
        this.showToast(`Colheu Erva de Bambu Prateado (${this.save.counters.herbs_gathered}/3)!`);
        gameAudio.sfx('pickup');
      } else if (d.dropType === 'part') {
        const key = `${this.mapId}:${d.id}`;
        this.save.brokenDestructibles = this.save.brokenDestructibles ?? [];
        if (!this.save.brokenDestructibles.includes(key)) this.save.brokenDestructibles.push(key);
        this.save.counters.coils_gathered = Math.min(2, (this.save.counters.coils_gathered ?? 0) + 1);
        this.save.inventory.radar_part = (this.save.inventory.radar_part ?? 0) + 1;
        this.showToast(`Encontrou Bobina de Rastreador (${this.save.counters.coils_gathered}/2)!`);
        gameAudio.sfx('pickup');
      } else if (d.dropType) {
        this.pickups.push({
          id: Math.random().toString(36).slice(2),
          x: d.x,
          y: d.y,
          kind: d.dropType,
          amount: d.dropType === 'zeni' ? 35 : d.dropType === 'hp' ? 40 : 28,
          life: 16,
          bob: Math.random() * 6,
        });
      }
      if (d.dropType !== 'herb' && d.dropType !== 'part' && Math.random() < 0.45) {
        const zAmt = 8 + Math.floor(Math.random() * 10);
        this.pickups.push({
          id: Math.random().toString(36).slice(2),
          x: d.x + (Math.random() - 0.5) * 14,
          y: d.y + (Math.random() - 0.5) * 10,
          kind: 'zorb',
          amount: zAmt,
          life: 18,
          bob: Math.random() * 6,
        });
      }
    }
  }

  private damageEnemy(
    e: EnemyRuntime,
    dmg: number,
    kx: number,
    ky: number,
    knockback: number,
    heavy: boolean,
    breaksGuard = false,
    isSpecial = false
  ) {
    if (e.state === 'guard' && !breaksGuard) {
      const reduced = Math.max(1, Math.round(dmg * 0.25));
      e.hp = Math.max(0, e.hp - reduced);
      e.hurtFlash = 0.06;
      this.spawnFloat(e.x, e.y - 28, `${reduced} DEF`, '#cbd5e1', false);
      this.emitParticles(e.x, e.y - 12, 6, '#94a3b8', 80, 3);
      gameAudio.sfx('block');
      return;
    }

    if (e.state === 'guard' && breaksGuard) {
      e.state = 'recover';
      e.stateTimer = 0.55;
      e.pendingAttack = null;
      this.spawnFloat(e.x, e.y - 34, 'GUARDA QUEBRADA!', '#fbbf24', true);
      this.addTrauma(0.38);
    }

    // Boss phase-transition invulnerability guard so players cannot melt 2 phases in 1 second
    if (e.arch.isBoss && e.invuln > 0.12) {
      this.spawnFloat(e.x, e.y - 30, 'ESCUDO!', '#fbbf24', false);
      this.emitParticles(e.x, e.y - 12, 5, '#fef08a', 75, 2.5);
      return;
    }

    // Tactical anti-regeneration mechanic: Ki/Special attacks shatter Majin Buu's regen cycle!
    const isBuuBoss =
      e.kind === 'majin_buu_boss' ||
      e.kind === 'buutenks_boss' ||
      e.kind === 'buuhan_boss' ||
      e.kind === 'kid_buu_boss';
    if (isBuuBoss && isSpecial && this.buuRegenTimer > 0.4) {
      this.buuRegenTimer = 0;
      e.state = 'recover';
      e.stateTimer = Math.max(e.stateTimer, 0.42);
      e.pendingAttack = null;
      this.spawnFloat(e.x, e.y - 44, 'REGEN QUEBRADA!', '#38bdf8', true);
      this.emitParticles(e.x, e.y - 14, 18, '#38bdf8', 150, 3.6);
      this.buuRegenNotice = { text: `Técnica de Ki interrompeu a regeneração de ${e.arch.name}!`, timer: 2.2 };
      this.addTrauma(0.28);
    }

    // Phase-scaled damage cap, independent full phase bars, kiDefense, and anti-spam resistance for bosses
    let appliedDmg = dmg;
    const totalPhases = e.arch.phases ?? 1;
    const hasIndependentBars = Boolean(e.arch.phaseHpBars && e.arch.phaseHpBars.length > 0);
    if (e.arch.isBoss) {
      // Track consecutive light melee hits on bosses to punish mindless button-mashing
      if (!isSpecial && !breaksGuard && !heavy) {
        this.meleeSpamCount += 1;
        this.meleeSpamDecay = 1.6;
        const spamThreshold =
          e.kind === 'android_19_boss' || e.kind === 'android_20_boss' || e.kind === 'cell_super_boss'
            ? 4
            : 5;
        if (this.meleeSpamCount >= spamThreshold && e.state !== 'windup' && e.state !== 'recover') {
          this.meleeSpamCount = 0;
          e.state = 'guard';
          e.stateTimer = e.kind === 'android_19_boss' || e.kind === 'android_20_boss' ? 1.15 : 0.85;
          this.spawnFloat(e.x, e.y - 36, 'CONTRA-GUARDA!', '#c084fc', true);
          this.emitParticles(e.x, e.y - 12, 16, '#c084fc', 155, 3.8);
          this.pvx += -kx * 190;
          this.pvy += -ky * 190;
          this.addTrauma(0.24);
          gameAudio.sfx('block');
          return;
        }
      } else if (breaksGuard || isSpecial) {
        this.meleeSpamCount = 0;
      }

      let adjustedRaw = dmg;
      if (isSpecial && e.arch.kiDefense) {
        adjustedRaw = Math.max(8, dmg - e.arch.kiDefense * 0.42);
      }
      const res = computeBossDamageTaken({
        rawDamage: adjustedRaw,
        currentHp: e.hp,
        maxHp: e.maxHp,
        phase: e.phase,
        phases: totalPhases,
        isSpecial,
        specialSpamCount: isSpecial ? this.specialSpamCount : 0,
        isWindupArmor: e.state === 'windup' && (e.pendingAttack === 'slam' || e.pendingAttack === 'beam'),
        difficulty: this.settings.difficulty,
        independentPhaseBars: hasIndependentBars,
      });
      appliedDmg = res.damage;
      e.hp = res.newHp;
      if (isSpecial && res.spamPenalty < 0.8) {
        this.spawnFloat(e.x, e.y - 42, 'RESISTÊNCIA!', '#93c5fd', false);
      }
    } else {
      e.hp = Math.max(0, e.hp - appliedDmg);
    }
    e.hurtFlash = 0.09;
    e.invuln = 0.07;
    if (e.arch.behavior !== 'dummy') {
      e.vx += kx * knockback * (e.arch.isBoss ? 0.28 : 1);
      e.vy += ky * knockback * (e.arch.isBoss ? 0.28 : 1);
    }
    this.pComboCounter += 1;
    this.pComboDisplayTimer = 2.6;

    this.spawnFloat(e.x + (Math.random() - 0.5) * 14, e.y - 26, String(appliedDmg), heavy ? '#fde047' : '#ffffff', heavy);
    this.emitParticles(e.x, e.y - 12, heavy ? 16 : 8, heavy ? '#fde047' : '#fb923c', heavy ? 165 : 105, heavy ? 4.2 : 3);
    gameAudio.sfx(heavy ? 'heavy_hit' : 'hit');
    if (heavy) {
      this.hitstop = 0.045;
      this.addTrauma(0.28);
    }

    // Independent FULL HP bar refill on boss phase transition!
    if (e.arch.isBoss && hasIndependentBars && e.hp <= 0 && e.phase < totalPhases) {
      e.phase += 1;
      const nextMax = e.arch.phaseHpBars![e.phase - 1] ?? e.arch.maxHp;
      e.maxHp = nextMax;
      e.hp = nextMax;
      e.ghostHp = nextMax;
      e.invuln = 0.9;
      e.cooldown = 0.3;
      e.pendingAttack = null;
      e.state = 'recover';
      e.stateTimer = 0.45;
      this.shockwaves.push({
        x: e.x,
        y: e.y,
        radius: 16,
        maxRadius: 112,
        life: 0.48,
        maxLife: 0.48,
        damage: 0,
        color: '#f97316',
        hitPlayer: true,
      });
      const pdx = this.px - e.x;
      const pdy = this.py - e.y;
      const pdist = Math.hypot(pdx, pdy) || 1;
      if (pdist < 125) {
        this.pvx += (pdx / pdist) * 240;
        this.pvy += (pdy / pdist) * 240;
      }
      this.emitParticles(e.x, e.y - 16, 40, '#f97316', 215, 5);
      this.triggerFlash('#fef3c7', 0.42);
      this.addTrauma(0.55);
      this.hitstop = 0.068;
      this.spawnFloat(e.x, e.y - 46, `FASE ${e.phase}/${totalPhases}!`, '#fde047', true);
      this.showToast(`${e.arch.name} — Fase ${e.phase}/${totalPhases}! Barra restaurada!`);
      return;
    }

    // Legacy single-bar boss phase transition fallback
    if (e.arch.isBoss && !hasIndependentBars && e.hp > 0) {
      const nextPhase = getBossPhase(e.hp, e.maxHp, totalPhases);
      if (nextPhase > e.phase) {
        e.phase = nextPhase;
        e.invuln = 0.65;
        e.cooldown = 0.35;
        e.pendingAttack = null;
        e.state = 'recover';
        e.stateTimer = 0.42;
        this.shockwaves.push({
          x: e.x,
          y: e.y,
          radius: 16,
          maxRadius: 96,
          life: 0.42,
          maxLife: 0.42,
          damage: 0,
          color: '#fbbf24',
          hitPlayer: true,
        });
        const pdx = this.px - e.x;
        const pdy = this.py - e.y;
        const pdist = Math.hypot(pdx, pdy) || 1;
        if (pdist < 110) {
          this.pvx += (pdx / pdist) * 210;
          this.pvy += (pdy / pdist) * 210;
        }
        this.emitParticles(e.x, e.y - 16, 30, '#f97316', 195, 4.5);
        this.triggerFlash('#fef3c7', 0.34);
        this.addTrauma(0.48);
        this.hitstop = 0.058;
        this.spawnFloat(e.x, e.y - 44, `FASE ${e.phase}!`, '#fde047', true);
        this.showToast(`${e.arch.name} — Fase ${e.phase}!`);
      }
    }

    if (e.hp <= 0) {
      e.state = 'ko';
      e.pendingAttack = null;
      e.koTimer = 0.45;
      this.hitstop = 0.06;
      this.addTrauma(e.arch.isBoss ? 0.6 : 0.25);
      this.emitParticles(e.x, e.y - 12, e.arch.isBoss ? 36 : 16, '#fbbf24', 180, 4.5);
      this.save.counters.enemies_defeated = (this.save.counters.enemies_defeated ?? 0) + 1;
      gameAudio.sfx(e.arch.isBoss ? 'explosion' : 'ko');

      // Record persistent defeat / respawn cooldown in the spawn registry IMMEDIATELY.
      // Do NOT call refreshMapEntities() right here — that prevents instant respawn!
      this.save.spawnRegistry = markSpawnDefeated(
        this.save.spawnRegistry ?? {},
        this.mapId,
        e.spawnDef,
        this.save.playTimeSec
      );

      const bonds = getBondBonuses(this.save.stats);
      const scaledXp = Math.round(e.arch.xp * bonds.xpMult);
      const zOrbAmt = Math.max(6, Math.round((e.arch.isBoss ? 48 + e.arch.xp * 0.08 : 8 + e.arch.xp * 0.09) * bonds.zOrbBonusMult));
      const prevHpKill = this.save.stats.hp;
      const res = grantXp(this.save.stats, scaledXp);
      this.save.stats = { ...res.stats, zeni: res.stats.zeni + e.arch.zeni };
      this.pickups.push({
        id: Math.random().toString(36).slice(2),
        x: e.x,
        y: e.y,
        kind: 'zorb',
        amount: zOrbAmt,
        life: 18,
        bob: Math.random() * 6,
      });
      this.spawnFloat(e.x, e.y - 36, `+${scaledXp} XP`, '#a7f3d0');
      if (res.levelsGained > 0) {
        const effAfter = this.getEffectiveStats();
        this.save.stats.hp = Math.max(prevHpKill, effAfter.maxHp);
        this.save.stats.ki = effAfter.maxKi;
        this.pGhostHp = effAfter.maxHp;
        gameAudio.sfx('levelup');
        this.spawnFloat(this.px, this.py - 46, `NÍVEL ${res.stats.level}!`, '#fbbf24', true);
        this.showToast(`Subiu de nível! Agora Nv.${res.stats.level} (+2 Pontos de Atributo)`);
      }

      // Check active training challenge progress
      if (this.activeTraining && e.spawnId.startsWith(`train_${this.activeTraining.id}_`)) {
        this.activeTraining.progress += 1;
        if (this.activeTraining.progress >= this.activeTraining.target) {
          const tr = this.activeTraining;
          this.activeTraining = null;
          const prevHpTr = this.save.stats.hp;
          const trRes = grantXp(this.save.stats, tr.rewardXp);
          this.save.stats = { ...trRes.stats, zeni: trRes.stats.zeni + tr.rewardZeni };
          this.save.zOrbs = (this.save.zOrbs ?? 0) + tr.rewardZOrbs;
          if (tr.rewardStatBonus) {
            if (tr.rewardStatBonus.maxHp) this.save.stats.maxHp += tr.rewardStatBonus.maxHp;
            if (tr.rewardStatBonus.maxKi) this.save.stats.maxKi += tr.rewardStatBonus.maxKi;
            if (tr.rewardStatBonus.str) this.save.stats.str += tr.rewardStatBonus.str;
            if (tr.rewardStatBonus.def) this.save.stats.def += tr.rewardStatBonus.def;
            if (tr.rewardStatBonus.kiDef) this.save.stats.kiDef = (this.save.stats.kiDef ?? Math.round(this.save.stats.def * 0.9)) + tr.rewardStatBonus.kiDef;
            if (tr.rewardStatBonus.spd) this.save.stats.spd += tr.rewardStatBonus.spd;
          }
          if (trRes.levelsGained > 0 || tr.rewardStatBonus?.maxHp) {
            const effAfterTr = this.getEffectiveStats();
            this.save.stats.hp = Math.max(prevHpTr, effAfterTr.maxHp);
            this.save.stats.ki = effAfterTr.maxKi;
            this.pGhostHp = effAfterTr.maxHp;
          }
          const done = new Set(this.save.trainingCompleted ?? []);
          done.add(tr.id);
          this.save.trainingCompleted = Array.from(done);
          gameAudio.sfx('levelup');
          this.showToast(`${tr.title} concluído! +${tr.rewardXp} XP · +${tr.rewardZOrbs} Z-Orbs!`);
          this.saveGame('autosave', false);
        }
      }

      if (e.onDefeatFlag) {
        this.save.flags[e.onDefeatFlag] = true;
        if (e.onDefeatFlag === 'arc2_done') {
          this.save.flags.gohan_spar_done = true;
        }
        if (e.onDefeatFlag === 'goku_child_done') {
          this.save.flags.goku_child_spar_done = true;
        }
        this.updateArcFromFlag(e.onDefeatFlag);
        this.syncQuestCompletions();
        if (e.onDefeatFlag === 'dojo_1_done' || e.arch.isBoss) {
          this.refreshMapEntities();
        }
      }
      if (e.onDefeatCutscene) {
        this.pendingCutsceneId = e.onDefeatCutscene;
        this.pendingCutsceneTimer = 0.42;
      }
    }
  }

  private tryKiBlast(kiPow: number) {
    if (this.pBlastCooldown > 0) return;
    const eff = this.getEffectiveStats();
    const tree = computeSkillTreeBonuses(this.save.skillLevels);
    const kiEff = computeKiEfficiencyMult(eff.kiPow, eff.maxKi);
    const cost = Math.max(3, Math.round(SKILLS.ki_blast.kiCost * tree.kiCostMult * kiEff));
    const check = consumeKi(this.save.stats.ki, cost);
    if (!check.ok) {
      this.spawnFloat(this.px, this.py - 30, 'KI BAIXO', '#38bdf8');
      return;
    }
    this.save.stats.ki = check.ki;
    this.pBlastCooldown = SKILLS.ki_blast.cooldown * computeAttackRecoveryMult(eff.spd);
    const dv = this.dirVector(this.pdir);
    const diffMult = getDifficultyMultiplier(this.settings.difficulty, 'player');
    if (this.projectiles.length >= MAX_PROJECTILES) this.projectiles.shift();
    this.projectiles.push({
      x: this.px + dv.x * 16,
      y: this.py - 10 + dv.y * 14,
      vx: dv.x * 340,
      vy: dv.y * 340,
      radius: this.pTransformed ? 8 : 6,
      // kiPow already includes transform scaling from computeEffectiveStats
      damage: Math.round(kiPow * tree.kiPowMult * 1.12 * diffMult),
      friendly: true,
      life: 1.4,
      color: this.pTransformed ? '#22c55e' : '#38bdf8',
      coreColor: '#f8fafc',
      kind: 'blast',
    });
    gameAudio.sfx('ki_blast');
  }

  private tryBurstDash(str: number) {
    if (this.pDashCooldown > 0 || (!this.save.unlockedSkills.includes('solar_dash') && this.save.stats.level < 2)) {
      if (this.save.stats.level < 2) this.showToast('Investida Explosiva desbloqueia no Nível 2.');
      return;
    }
    const eff = this.getEffectiveStats();
    const tree = computeSkillTreeBonuses(this.save.skillLevels);
    const kiEff = computeKiEfficiencyMult(eff.kiPow, eff.maxKi);
    const cost = Math.max(8, Math.round(SKILLS.solar_dash.kiCost * tree.kiCostMult * kiEff));
    const check = consumeKi(this.save.stats.ki, cost);
    if (!check.ok) return;
    this.save.stats.ki = check.ki;
    this.pDashCooldown = SKILLS.solar_dash.cooldown * tree.dashCdMult * computeDashCooldownMult(eff.spd);
    const dv = this.dirVector(this.pdir);
    this.pDodgeTimer = 0.22;
    this.pInvuln = 0.3;
    this.pvx = dv.x * 340;
    this.pvy = dv.y * 340;
    gameAudio.sfx('dodge');
    this.emitParticles(this.px, this.py - 10, 14, '#f59e0b', 140, 4);
    const guardBreakMult = computeGuardBreakBonus(str);
    for (const e of this.enemies) {
      if (e.state === 'ko') continue;
      if (Math.hypot(e.x - (this.px + dv.x * 48), e.y - (this.py + dv.y * 48)) < 72) {
        this.damageEnemy(e, Math.round(str * 1.9 * tree.dashMult * guardBreakMult), dv.x, dv.y, 240, true, true, false);
      }
    }
  }

  private trySpecial(kiPow: number) {
    if (this.pSpecialCooldown > 0) return;
    const eff = this.getEffectiveStats();
    const tree = computeSkillTreeBonuses(this.save.skillLevels);
    const kiEff = computeKiEfficiencyMult(eff.kiPow, eff.maxKi);
    const scaledKiPow = kiPow * tree.kiPowMult;
    const eq = this.save.equippedSpecial;
    if (
      (eq === 'shine_break_cannon' ||
        eq === 'liabel_ikari_combo' ||
        eq === 'dragon_pulse_ssj4' ||
        eq === 'tempest_barrage_ssj4' ||
        eq === 'dragon_fist_ssj4') &&
      this.save.unlockedSkills.includes(eq)
    ) {
      const sk = SKILLS[eq];
      const check = consumeKi(this.save.stats.ki, Math.max(14, Math.round(sk.kiCost * tree.kiCostMult * kiEff)));
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'KI INSUFICIENTE', sk.color);
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = sk.cooldown * tree.specialCdMult;
      this.specialSpamCount = Math.min(6, this.specialSpamCount + 1);
      this.specialSpamDecay = 4.6;
      const dv = this.dirVector(this.pdir);
      const angle = Math.atan2(dv.y, dv.x);
      const diffPlayer = getDifficultyMultiplier(this.settings.difficulty, 'player');
      if (eq === 'tempest_barrage_ssj4') {
        for (let idx = -2; idx <= 2; idx++) {
          const ang = angle + idx * 0.12;
          this.projectiles.push({
            x: this.px + Math.cos(ang) * 18,
            y: this.py - 10 + Math.sin(ang) * 14,
            vx: Math.cos(ang) * 440,
            vy: Math.sin(ang) * 440,
            radius: 11,
            damage: Math.round(scaledKiPow * 1.18 * diffPlayer),
            friendly: true,
            life: 1.0,
            color: sk.color,
            coreColor: '#fef08a',
            kind: 'dragon',
          });
        }
        this.triggerFlash('#fecaca', 0.45);
        this.addTrauma(0.68);
      } else if (eq === 'dragon_pulse_ssj4') {
        this.projectiles.push({
          x: this.px + dv.x * 20,
          y: this.py - 10 + dv.y * 14,
          vx: dv.x * 460,
          vy: dv.y * 460,
          radius: 18,
          damage: Math.round(scaledKiPow * 2.85 * diffPlayer),
          friendly: true,
          life: 1.15,
          color: sk.color,
          coreColor: '#fee2e2',
          kind: 'dragon',
        });
        this.triggerFlash('#fee2e2', 0.52);
        this.addTrauma(0.75);
      } else {
        this.beams.push({
          x: this.px + dv.x * 16,
          y: this.py - 10 + dv.y * 12,
          angle,
          length: eq === 'dragon_fist_ssj4' ? 430 : 395,
          width: eq === 'dragon_fist_ssj4' ? 54 : 44,
          life: 0.92,
          maxLife: 0.92,
          color: sk.color,
          damage: Math.round(scaledKiPow * (eq === 'dragon_fist_ssj4' ? 3.25 : 2.75) * diffPlayer),
          friendly: true,
          tickTimer: 0,
          skillName: sk.name,
        });
        this.shockwaves.push({
          x: this.px,
          y: this.py,
          radius: 16,
          maxRadius: eq === 'dragon_fist_ssj4' ? 140 : 112,
          life: 0.46,
          maxLife: 0.46,
          damage: 0,
          color: eq === 'shine_break_cannon' ? '#facc15' : '#ef4444',
          hitPlayer: true,
        });
        this.triggerFlash(eq === 'shine_break_cannon' ? '#fef08a' : '#fecaca', 0.62);
        this.addTrauma(eq === 'dragon_fist_ssj4' ? 0.9 : 0.76);
      }
      this.emitParticles(this.px, this.py - 12, 42, sk.color, 250, 5.2);
      this.spawnFloat(this.px, this.py - 44, `${sk.name.toUpperCase()}!`, sk.color, true);
      gameAudio.sfx('power_up_lssj');
      return;
    }
    if (eq === 'rebirth_nova' && this.save.unlockedSkills.includes('rebirth_nova')) {
      const check = consumeKi(this.save.stats.ki, Math.max(16, Math.round(SKILLS.rebirth_nova.kiCost * tree.kiCostMult * kiEff)));
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'KI INSUFICIENTE', '#6ee7b7');
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = SKILLS.rebirth_nova.cooldown * tree.specialCdMult;
      this.specialSpamCount = Math.min(6, this.specialSpamCount + 1);
      this.specialSpamDecay = 4.6;
      const dv = this.dirVector(this.pdir);
      const angle = Math.atan2(dv.y, dv.x);
      this.beams.push({
        x: this.px + dv.x * 16,
        y: this.py - 10 + dv.y * 12,
        angle,
        length: 410,
        width: 48,
        life: 0.85,
        maxLife: 0.85,
        color: '#10b981',
        damage: Math.round(scaledKiPow * 2.65 * getDifficultyMultiplier(this.settings.difficulty, 'player')),
        friendly: true,
        tickTimer: 0,
        skillName: 'Nova do Renascimento',
      });
      this.shockwaves.push({
        x: this.px,
        y: this.py,
        radius: 18,
        maxRadius: 120,
        life: 0.45,
        maxLife: 0.45,
        damage: 0,
        color: '#fde047',
        hitPlayer: true,
      });
      this.emitParticles(this.px, this.py - 12, 42, '#34d399', 240, 5);
      this.triggerFlash('#a7f3d0', 0.56);
      this.addTrauma(0.76);
      this.spawnFloat(this.px, this.py - 38, 'NOVA DO RENASCIMENTO!', '#6ee7b7', true);
      gameAudio.sfx('power_up_lssj');
      return;
    }
    if (eq === 'crimson_breaker' && this.save.unlockedSkills.includes('crimson_breaker')) {
      const check = consumeKi(this.save.stats.ki, Math.max(14, Math.round(SKILLS.crimson_breaker.kiCost * tree.kiCostMult * kiEff)));
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'KI INSUFICIENTE', '#fda4af');
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = SKILLS.crimson_breaker.cooldown * tree.specialCdMult;
      this.specialSpamCount = Math.min(6, this.specialSpamCount + 1);
      this.specialSpamDecay = 4.6;
      const dv = this.dirVector(this.pdir);
      const angle = Math.atan2(dv.y, dv.x);
      this.beams.push({
        x: this.px + dv.x * 16,
        y: this.py - 10 + dv.y * 12,
        angle,
        length: 365,
        width: 34,
        life: 0.72,
        maxLife: 0.72,
        color: '#f43f5e',
        damage: Math.round(scaledKiPow * 2.35 * getDifficultyMultiplier(this.settings.difficulty, 'player')),
        friendly: true,
        tickTimer: 0,
        skillName: 'Destruidor Carmesim',
      });
      this.triggerFlash('#fecdd3', 0.42);
      this.addTrauma(0.65);
      this.spawnFloat(this.px, this.py - 38, 'DESTRUIDOR CARMESIM!', '#fb7185', true);
      gameAudio.sfx('kaioken');
      return;
    }
    if ((eq === 'tempest_100' && this.save.unlockedSkills.includes('tempest_100')) || (eq === 'trio_kamehameha' && this.save.unlockedSkills.includes('trio_kamehameha'))) {
      const sk = SKILLS[eq];
      const check = consumeKi(this.save.stats.ki, Math.max(18, Math.round(sk.kiCost * tree.kiCostMult * kiEff)));
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'KI INSUFICIENTE', sk.color);
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = sk.cooldown * tree.specialCdMult;
      this.specialSpamCount = Math.min(6, this.specialSpamCount + 1);
      this.specialSpamDecay = 4.6;
      const dv = this.dirVector(this.pdir);
      const angle = Math.atan2(dv.y, dv.x);
      this.beams.push({
        x: this.px + dv.x * 18,
        y: this.py - 10 + dv.y * 12,
        angle,
        length: 400,
        width: eq === 'trio_kamehameha' ? 46 : 42,
        life: 0.9,
        maxLife: 0.9,
        color: sk.color,
        damage: Math.round(scaledKiPow * (eq === 'trio_kamehameha' ? 2.9 : 2.65) * getDifficultyMultiplier(this.settings.difficulty, 'player')),
        friendly: true,
        tickTimer: 0,
        skillName: sk.name,
      });
      this.triggerFlash(eq === 'trio_kamehameha' ? '#bae6fd' : '#a7f3d0', 0.55);
      this.addTrauma(0.8);
      this.spawnFloat(this.px, this.py - 42, `${sk.name.toUpperCase()}!`, sk.color, true);
      gameAudio.sfx('tempest_blast');
      return;
    }
    if (eq === 'tempest_blast' && this.save.unlockedSkills.includes('tempest_blast')) {
      const check = consumeKi(this.save.stats.ki, Math.max(14, Math.round(SKILLS.tempest_blast.kiCost * tree.kiCostMult * kiEff)));
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'KI INSUFICIENTE', '#60a5fa');
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = SKILLS.tempest_blast.cooldown * tree.specialCdMult;
      this.specialSpamCount = Math.min(6, this.specialSpamCount + 1);
      this.specialSpamDecay = 4.6;
      const dv = this.dirVector(this.pdir);
      const angle = Math.atan2(dv.y, dv.x);
      this.beams.push({
        x: this.px + dv.x * 16,
        y: this.py - 10 + dv.y * 12,
        angle,
        length: 345,
        width: this.pTransformed ? 36 : 26,
        life: 0.72,
        maxLife: 0.72,
        color: this.pTransformed ? '#22c55e' : '#3b82f6',
        damage: Math.round(scaledKiPow * 2.1 * getDifficultyMultiplier(this.settings.difficulty, 'player')),
        friendly: true,
        tickTimer: 0,
        skillName: this.pTransformed ? 'Tempestade Ikari' : 'Tempest Blast',
      });
      this.triggerFlash('#bae6fd', 0.42);
      this.addTrauma(0.62);
      this.spawnFloat(this.px, this.py - 36, 'TEMPEST BLAST!', '#93c5fd', true);
      gameAudio.sfx('tempest_blast');
      return;
    }

    if (this.save.unlockedSkills.includes('dragon_pulse')) {
      const check = consumeKi(this.save.stats.ki, Math.max(12, Math.round(SKILLS.dragon_pulse.kiCost * tree.kiCostMult * kiEff)));
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'KI INSUFICIENTE', '#fbbf24');
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = SKILLS.dragon_pulse.cooldown * tree.specialCdMult;
      this.specialSpamCount = Math.min(6, this.specialSpamCount + 1);
      this.specialSpamDecay = 4.6;
      const dv = this.dirVector(this.pdir);
      for (const offset of [-0.22, 0, 0.22]) {
        const ang = Math.atan2(dv.y, dv.x) + offset;
        if (this.projectiles.length >= MAX_PROJECTILES) this.projectiles.shift();
        this.projectiles.push({
          x: this.px + dv.x * 16,
          y: this.py - 10 + dv.y * 14,
          vx: Math.cos(ang) * 320,
          vy: Math.sin(ang) * 320,
          radius: 14,
          damage: Math.round(scaledKiPow * 1.95 * getDifficultyMultiplier(this.settings.difficulty, 'player')),
          friendly: true,
          life: 1.1,
          color: offset === 0 ? '#fbbf24' : '#22c55e',
          coreColor: '#fef9c3',
          pierce: true,
          kind: 'dragon',
          hitIds: new Set<string>(),
        });
      }
      this.emitParticles(this.px, this.py - 10, 26, '#fbbf24', 175, 4.5);
      this.addTrauma(0.45);
      this.spawnFloat(this.px, this.py - 36, 'DRAGON PULSE!', '#fde047', true);
      gameAudio.sfx('dragon_pulse');
      return;
    }

    this.tryKiBlast(kiPow);
  }

  private tryDodge(ix: number, iy: number) {
    if (this.pDodgeCooldown > 0) return;
    const eff = this.getEffectiveStats();
    const tree = computeSkillTreeBonuses(this.save.skillLevels);
    this.pDodgeCooldown = 0.5 * tree.dodgeCdMult * computeDashCooldownMult(eff.spd);
    this.pDodgeTimer = 0.19;
    this.pInvuln = 0.27;
    const len = Math.hypot(ix, iy);
    const dv = len > 0.1 ? { x: ix / len, y: iy / len } : this.dirVector(this.pdir);
    this.pvx = dv.x * 325;
    this.pvy = dv.y * 325;
    this.pScaleX = 1.2;
    this.pScaleY = 0.82;
    gameAudio.sfx('dodge');
  }

  private cycleKaioken() {
    if (this.save.playableCharacter !== 'liam') {
      this.showToast('Apenas Liam domina a técnica Kaioken.');
      return;
    }
    if (
      this.pActiveTransform === 'lssj' ||
      this.pActiveTransform === 'lssj_fp' ||
      this.pActiveTransform === 'lssj2' ||
      this.pActiveTransform === 'lssj3' ||
      this.pActiveTransform === 'ssj_ikari' ||
      this.pActiveTransform === 'lssj_ikari2' ||
      this.pActiveTransform === 'ssj4'
    ) {
      this.showToast('Esta transformação não comporta Kaioken simultâneo.');
      return;
    }
    const maxK = this.save.maxKaiokenUnlocked ?? 0;
    if (maxK <= 0) {
      this.showToast('O Kaioken é aprendido no Planeta do Senhor Kaioh.');
      return;
    }
    const next = getNextKaiokenTier(this.pKaiokenLevel, maxK);
    if (next > 0 && this.save.stats.ki < 20) {
      this.showToast('Ki insuficiente para ativar o Kaioken.');
      return;
    }
    this.pKaiokenLevel = next;
    this.save.kaiokenLevel = next;
    if (next === 0) {
      this.showToast('Kaioken desativado.');
    } else {
      const prof = getKaiokenProfile(next);
      this.emitParticles(this.px, this.py - 12, 28, prof.auraColor, 180, 4.2);
      this.triggerFlash('#fca5a5', 0.28);
      this.addTrauma(0.36);
      this.spawnFloat(this.px, this.py - 40, prof.label.toUpperCase(), prof.auraColor, true);
      this.showToast(`${prof.label} ativo!${prof.hpRecoilPerSec > 0 ? ' (Recuo físico ativo)' : ''}`);
      gameAudio.sfx('kaioken');
    }
    this.emitHud();
  }

  public equipTransform(id: TransformId) {
    if (!isTransformUnlocked(id, this.save)) {
      this.showToast('Essa transformação ainda não foi desbloqueada.');
      return;
    }
    this.save.equippedTransform = id;
    if (id === 'base') {
      this.pActiveTransform = 'base';
      this.pTransformed = false;
      this.pLssjActive = false;
      this.pKaiokenLevel = 0;
      this.save.kaiokenLevel = 0;
      gameAudio.playMusic(this.map.music);
      this.showToast('Forma Base equipada.');
    } else {
      const def = TRANSFORMATIONS[id];
      this.showToast(`${def.name} equipada! Use [T] ou o botão de transformação.`);
      gameAudio.sfx('menu');
    }
    this.saveGame('autosave', false);
    this.emitHud();
  }

  private toggleIkari() {
    const equipped: TransformId = this.save.equippedTransform && isTransformUnlocked(this.save.equippedTransform, this.save)
      ? this.save.equippedTransform
      : this.save.lssjUnlocked
        ? 'lssj'
        : this.save.unlockedSkills.includes('ikari_form')
          ? 'ikari'
          : (this.save.maxKaiokenUnlocked ?? 0) >= 2
            ? 'kaioken'
            : 'base';

    if (equipped === 'base') {
      const unlocked = getUnlockedTransforms(this.save).filter((t) => t !== 'base');
      if (unlocked.length === 0) {
        this.showToast('Nenhuma transformação desbloqueada ainda.');
        return;
      }
      this.save.equippedTransform = unlocked[unlocked.length - 1];
      this.toggleIkari();
      return;
    }

    if (equipped === 'kaioken') {
      this.cycleKaioken();
      this.pActiveTransform = this.pKaiokenLevel > 0 ? 'kaioken' : 'base';
      this.emitHud();
      return;
    }

    // Toggle off if already in the equipped transform
    if (this.pActiveTransform === equipped) {
      this.pActiveTransform = 'base';
      this.pLssjActive = false;
      this.pTransformed = false;
      gameAudio.playMusic(this.map.music);
      this.showToast('Retornou à forma base.');
      this.emitHud();
      return;
    }

    const minKi =
      equipped === 'lssj3'
        ? 50
        : equipped === 'ssj4'
          ? 44
          : equipped === 'lssj_ikari2'
            ? 46
            : equipped === 'ssj_ikari'
              ? 40
              : equipped === 'lssj2'
                ? 42
                : equipped === 'lssj_fp'
                  ? 32
                  : equipped === 'lssj'
                    ? 35
                    : 25;
    if (this.save.stats.ki < minKi) {
      this.showToast(`Precisa de pelo menos ${minKi} de Ki para ${TRANSFORMATIONS[equipped].name}.`);
      return;
    }

    this.pActiveTransform = equipped;
    this.pKaiokenLevel = 0;
    this.save.kaiokenLevel = 0;
    this.pTransformed = true;
    this.pLssjActive =
      equipped === 'lssj' ||
      equipped === 'lssj_fp' ||
      equipped === 'lssj2' ||
      equipped === 'lssj3' ||
      equipped === 'ssj_ikari' ||
      equipped === 'lssj_ikari2' ||
      equipped === 'ssj4';
    const def = TRANSFORMATIONS[equipped];
    const intense = equipped === 'lssj2' || equipped === 'lssj3' || equipped === 'ssj_ikari' || equipped === 'lssj_ikari2' || equipped === 'ssj4';
    this.triggerFlash(def.auraColor, intense ? 0.72 : 0.5);
    this.addTrauma(intense ? 0.88 : 0.65);
    this.emitParticles(this.px, this.py - 12, intense ? 64 : 42, def.auraColor, 250, 5.4);
    if (this.pLssjActive) {
      this.emitParticles(this.px, this.py - 12, 22, def.accentColor, 195, 4);
      gameAudio.sfx('power_up_lssj');
      gameAudio.playMusic('lssj');
    } else {
      gameAudio.sfx('transform');
      gameAudio.playMusic('ikari');
    }
    this.spawnFloat(this.px, this.py - 44, `${def.shortLabel}!`, def.auraColor, true);
    this.showToast(`${def.name} ativada!`);
    this.emitHud();
  }

  private tryInteract(): boolean {
    // 1. Check nearby chest
    for (const ch of this.map.chests) {
      if (this.save.openedChests.includes(ch.id)) continue;
      const cx = ch.x * TILE_SIZE + 16;
      const cy = ch.y * TILE_SIZE + 16;
      if (Math.hypot(cx - this.px, cy - this.py) < 42) {
        this.save.openedChests.push(ch.id);
        gameAudio.sfx('levelup');
        this.emitParticles(cx, cy, 18, '#fbbf24', 120, 3.5);
        const parts: string[] = [];
        if (ch.itemId) {
          const q = ch.itemQty ?? 1;
          this.save.inventory[ch.itemId] = (this.save.inventory[ch.itemId] ?? 0) + q;
          parts.push(`${ITEMS[ch.itemId]?.name ?? ch.itemId} x${q}`);
        }
        if (ch.zeni) {
          this.save.stats.zeni += ch.zeni;
          parts.push(`${ch.zeni} Zeni`);
        }
        const orbBonus = Math.round((ch.collectibleId ? 45 : 22) * getBondBonuses(this.save.stats).zOrbBonusMult);
        this.save.zOrbs = (this.save.zOrbs ?? 0) + orbBonus;
        parts.push(`${orbBonus} Z-Orbs`);
        if (ch.collectibleId && !this.save.collectibles.includes(ch.collectibleId)) {
          this.save.collectibles.push(ch.collectibleId);
          parts.push('Novo Pergaminho!');
          if (ch.collectibleId === 'relic_pod_core') {
            this.save.flags.quest_crater_done = true;
            this.syncQuestCompletions();
          }
        }
        if (ch.id === 'chest_taro_charm') {
          this.save.flags.taro_charm_found = true;
          this.showToast('Encontrou o Amuleto de Madeira de Taro! Volte até ele perto da ponte.');
        }
        if (ch.id === 'chest_lake_broth') {
          this.save.flags.namek_lake_chest_opened = true;
          this.syncQuestCompletions();
        }
        if (ch.id === 'chest_outpost_feast') {
          this.save.flags.namek_outpost_chest_opened = true;
          this.syncQuestCompletions();
        }
        if (ch.id === 'chest_canyon_broth') {
          this.save.flags.namek_canyon_chest_opened = true;
          this.syncQuestCompletions();
        }
        this.showToast(`Baú aberto: ${parts.join(', ')}`);
        this.saveGame('autosave', false);
        this.emitHud();
        return true;
      }
    }

    // 2. Check nearby NPC / shrine
    for (const npc of this.npcs) {
      if (!npc.visible) continue;
      if (Math.hypot(npc.x - this.px, npc.y - this.py) < 46) {
        if (npc.isTravelShrine) {
          this.travelOpen = true;
          gameAudio.sfx('menu');
          this.emitHud();
          return true;
        }
        if (npc.dialogueId && DIALOGUES[npc.dialogueId]) {
          // Track tournament rival introductions for side quest "Vozes da Praça"
          if (npc.id === 'fighter_c_tg') this.save.flags.met_tsubasa = true;
          if (npc.id === 'fighter_d_tg') this.save.flags.met_baku = true;
          if (npc.id === 'fighter_a_tg') this.save.flags.met_goro = true;
          if (npc.id === 'fighter_b_tg') this.save.flags.met_renji = true;
          if (
            this.save.flags.met_tsubasa &&
            this.save.flags.met_baku &&
            this.save.flags.met_goro &&
            this.save.flags.met_renji &&
            !this.save.flags.tourney_rivals_done
          ) {
            this.save.flags.tourney_rivals_done = true;
            this.syncQuestCompletions();
          }
          const dlgCtx: DialogueContext = {
            playableCharacter: this.save.playableCharacter ?? 'liam',
            arc: this.save.arc,
            lifeStage: this.save.lifeStage,
            datingBulma: Boolean(this.save.datingBulma),
            liamDead: Boolean(this.save.liamDead),
          };
          const lines = DIALOGUES[npc.dialogueId](this.save.flags, this.save.counters, dlgCtx).filter(
            (l) => Boolean(l.text && l.text.trim())
          );
          if (lines.length > 0) {
            // Turn NPC toward Liam politely during conversation
            npc.dir = this.getDirToward(this.px - npc.x, this.py - npc.y);
            this.dialogueQueue = lines;
            this.dialogueIdx = 0;
            this.dialogueCharIdx = Math.min(lines[0].text.length, 4);
            this.dialogueChoicesVisible = false;
            gameAudio.sfx('menu');
            this.emitHud();
            return true;
          }
        }
      }
    }
    // 3. Optional interactive world props (never shadows chests or NPCs)
    const prop = this.getNearbyInteractiveProp();
    if (prop?.interact) {
      const inter = prop.interact;
      if (inter.action === 'heal_full') {
        const eff = this.getEffectiveStats();
        this.save.stats.hp = eff.maxHp;
        this.save.stats.ki = eff.maxKi;
        this.pGhostHp = eff.maxHp;
        gameAudio.sfx('pickup');
        this.emitParticles(this.px, this.py - 10, 14, '#4ade80', 95, 2.8);
        this.spawnFloat(this.px, this.py - 32, 'HP & KI CHEIOS!', '#4ade80', true);
        this.showToast('Você descansou e recuperou totalmente HP e Ki.');
        this.emitHud();
        return true;
      }
      if (inter.action === 'heal_ki') {
        const eff = this.getEffectiveStats();
        this.save.stats.ki = eff.maxKi;
        gameAudio.sfx('pickup');
        this.emitParticles(this.px, this.py - 10, 12, '#38bdf8', 90, 2.6);
        this.spawnFloat(this.px, this.py - 32, 'KI RESTAURADO!', '#38bdf8', true);
        this.showToast('Você recuperou o fôlego e restaurou o Ki.');
        this.emitHud();
        return true;
      }
      if (inter.action === 'computer_info') {
        const eff = this.getEffectiveStats();
        const pl = computeDynamicPowerLevel(eff, this.save.stats.level, this.save.stats.powerLevelNarrative);
        const mapsCount = this.save.discoveredMaps.length;
        const arcText = getArcLabel(this.save.arc);
        this.dialogueQueue = [
          {
            speaker: 'Terminal Capsule Corp',
            text: `Registro ativo: Nv. ${this.save.stats.level} · PL ${pl.toLocaleString('pt-BR')} · ${arcText}.`,
          },
          {
            speaker: 'Terminal Capsule Corp',
            text: `Recursos: ${this.save.stats.zeni.toLocaleString('pt-BR')} Zeni · ${(this.save.zOrbs ?? 0).toLocaleString('pt-BR')} Z-Orbs · ${mapsCount} áreas mapeadas.`,
          },
        ];
        this.dialogueIdx = 0;
        this.dialogueCharIdx = Math.min(this.dialogueQueue[0].text.length, 6);
        this.dialogueChoicesVisible = false;
        gameAudio.sfx('menu');
        this.emitHud();
        return true;
      }
      if (inter.action === 'dialogue' && inter.text) {
        this.dialogueQueue = [
          {
            speaker: inter.speaker ?? 'Ambiente',
            text: inter.text,
          },
        ];
        this.dialogueIdx = 0;
        this.dialogueCharIdx = Math.min(inter.text.length, 6);
        this.dialogueChoicesVisible = false;
        gameAudio.sfx('menu');
        this.emitHud();
        return true;
      }
    }
    return false;
  }

  private getNearbyInteractiveProp(): WorldPropDef | null {
    const props = MAP_PROPS[this.map.id];
    if (!props) return null;
    for (const p of props) {
      if (!p.interact) continue;
      const cx = (p.x + (p.w ?? 1) * 0.5) * TILE_SIZE;
      const cy = (p.y + (p.h ?? 1) * 0.5) * TILE_SIZE;
      if (Math.hypot(cx - this.px, cy - this.py) < 40) return p;
    }
    return null;
  }

  private getInteractPrompt(): string | null {
    if (this.dialogueQueue.length > 0 || this.activeCutscene) return null;
    for (const ch of this.map.chests) {
      if (this.save.openedChests.includes(ch.id)) continue;
      if (Math.hypot(ch.x * TILE_SIZE + 16 - this.px, ch.y * TILE_SIZE + 16 - this.py) < 42) {
        return '[E] Abrir Baú';
      }
    }
    for (const npc of this.npcs) {
      if (!npc.visible) continue;
      if (Math.hypot(npc.x - this.px, npc.y - this.py) < 46) {
        return npc.isTravelShrine ? '[E] Viagem Rápida' : `[E] Falar com ${npc.name}`;
      }
    }
    const prop = this.getNearbyInteractiveProp();
    return prop?.interact?.label ?? null;
  }

  private chooseBossAttack(e: EnemyRuntime, dist: number): EnemyAttackKind {
    e.attackPatternIdx = (e.attackPatternIdx + 1) % 4;
    const p = e.phase;

    switch (e.kind) {
      case 'yoru_spar':
        if (p >= 2 && e.attackPatternIdx === 2) return 'guard';
        return dist > 78 ? 'charge' : 'melee';
      case 'goku_child_spar':
        if (e.attackPatternIdx === 0) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 2) return 'charge';
        return dist > 70 ? 'charge' : 'melee';
      case 'tourney_speedster':
        if (e.attackPatternIdx === 1) return 'barrage';
        if (e.attackPatternIdx === 3 && p >= 2) return 'barrage';
        return dist > 62 ? 'charge' : 'melee';
      case 'tourney_monk':
        if (e.attackPatternIdx === 0) return 'guard';
        if (p >= 2 && e.attackPatternIdx === 2) return 'slam';
        return dist > 72 ? 'slam' : 'melee';
      case 'tournament_f1':
        if (e.attackPatternIdx === 0) return 'slam';
        if (p >= 2 && e.attackPatternIdx === 2) return 'guard';
        return dist > 68 ? 'charge' : 'melee';
      case 'tournament_f2':
        if (p >= 2 && e.attackPatternIdx % 2 === 0) return 'barrage';
        if (e.attackPatternIdx === 3) return 'guard';
        return dist > 86 ? 'charge' : 'melee';
      case 'abel_tournament':
        if (p >= 3 && e.attackPatternIdx === 0) return 'beam';
        if (p >= 2 && e.attackPatternIdx === 1) return 'barrage';
        if (e.attackPatternIdx === 2) return 'charge';
        return dist > 82 ? 'ranged' : 'melee';
      case 'raditz_boss':
        if (e.attackPatternIdx === 0) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 2) return 'charge';
        return dist > 90 ? 'ranged' : 'melee';
      case 'gohan_spar':
        if (p >= 2 && e.attackPatternIdx === 0) return 'barrage';
        return dist > 75 ? 'charge' : 'melee';
      case 'nappa_boss':
        if (e.attackPatternIdx === 0) return 'slam';
        if (p >= 2 && e.attackPatternIdx === 1) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 3) return 'guard';
        return dist > 75 ? 'charge' : 'melee';
      case 'abel_return_boss':
        if (p >= 3 && e.attackPatternIdx === 0) return 'beam';
        if (p >= 2 && e.attackPatternIdx === 1) return 'guard';
        if (e.attackPatternIdx === 2) return 'barrage';
        return dist > 80 ? 'charge' : 'melee';
      case 'great_ape_vegeta_boss':
        if (e.attackPatternIdx === 0) return 'slam';
        if (p >= 2 && e.attackPatternIdx === 2) return 'beam';
        if (e.attackPatternIdx === 1) return 'barrage';
        return dist > 105 ? 'ranged' : 'slam';
      case 'king_kai_spar':
        if (e.attackPatternIdx === 0) return 'guard';
        if (p >= 2 && e.attackPatternIdx === 2) return 'barrage';
        return dist > 78 ? 'charge' : 'melee';
      case 'dodoria_boss':
        if (e.attackPatternIdx === 0) return 'slam';
        if (e.attackPatternIdx === 2) return 'charge';
        return dist > 90 ? 'ranged' : 'melee';
      case 'zarbon_boss':
        if (e.attackPatternIdx === 1) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 3) return 'beam';
        return dist > 84 ? 'charge' : 'melee';
      case 'guldo_boss':
        if (e.attackPatternIdx === 0) return 'guard';
        return dist > 70 ? 'barrage' : 'ranged';
      case 'recoome_boss':
        if (e.attackPatternIdx === 0) return 'slam';
        if (p >= 2 && e.attackPatternIdx === 2) return 'beam';
        return dist > 80 ? 'charge' : 'melee';
      case 'burter_boss':
        if (e.attackPatternIdx === 0 || e.attackPatternIdx === 2) return 'charge';
        return 'barrage';
      case 'jeice_boss':
        if (e.attackPatternIdx === 1) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 3) return 'beam';
        return dist > 85 ? 'ranged' : 'melee';
      case 'ginyu_boss':
        if (p >= 3 && e.attackPatternIdx === 0) return 'beam';
        if (p >= 2 && e.attackPatternIdx === 2) return 'guard';
        return dist > 82 ? 'barrage' : 'charge';
      case 'frieza_1_boss':
        if (p >= 2 && e.attackPatternIdx === 0) return 'barrage';
        return dist > 88 ? 'ranged' : 'melee';
      case 'frieza_2_boss':
        if (e.attackPatternIdx === 0) return 'slam';
        if (p >= 2 && e.attackPatternIdx === 2) return 'beam';
        return dist > 84 ? 'charge' : 'melee';
      case 'frieza_3_boss':
        if (e.attackPatternIdx === 1 || e.attackPatternIdx === 3) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 0) return 'beam';
        return 'charge';
      case 'frieza_final_boss':
        if (p >= 3 && e.attackPatternIdx === 0) return 'beam';
        if (e.attackPatternIdx === 1) return 'barrage';
        if (e.attackPatternIdx === 2) return 'slam';
        return dist > 92 ? 'beam' : 'charge';
      case 'mecha_frieza_boss':
        if (e.attackPatternIdx === 0) return 'beam';
        if (e.attackPatternIdx === 2) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 3) return 'charge';
        return dist > 86 ? 'ranged' : 'melee';
      case 'king_cold_boss':
        if (e.attackPatternIdx === 0) return 'slam';
        if (e.attackPatternIdx === 2) return 'guard';
        if (p >= 2 && e.attackPatternIdx === 1) return 'beam';
        return dist > 80 ? 'charge' : 'melee';
      case 'android_17_spar':
        if (e.attackPatternIdx === 0 || e.attackPatternIdx === 2) return 'charge';
        if (p >= 2 && e.attackPatternIdx === 1) return 'guard';
        return dist > 78 ? 'barrage' : 'melee';
      case 'android_19_boss':
        if (e.attackPatternIdx === 0 || (p >= 2 && e.attackPatternIdx === 2)) return 'guard';
        if (e.attackPatternIdx === 3) return 'beam';
        return dist > 72 ? 'ranged' : 'melee';
      case 'android_20_boss':
        if (e.attackPatternIdx === 0) return 'beam';
        if (e.attackPatternIdx === 1) return 'guard';
        if (p >= 2 && e.attackPatternIdx === 2) return 'barrage';
        return dist > 84 ? 'ranged' : 'charge';
      case 'cell_jr_boss':
        if (e.attackPatternIdx === 0 || e.attackPatternIdx === 2) return 'charge';
        if (e.attackPatternIdx === 1) return 'barrage';
        return 'slam';
      case 'cell_perfect_boss':
        if (e.attackPatternIdx === 0) return 'beam';
        if (e.attackPatternIdx === 1) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 2) return 'slam';
        return p >= 3 ? 'guard' : dist > 90 ? 'charge' : 'melee';
      case 'cell_super_boss':
        if (e.attackPatternIdx === 0) return 'beam';
        if (e.attackPatternIdx === 1) return 'barrage';
        if (e.attackPatternIdx === 2) return 'slam';
        return p >= 2 ? 'guard' : 'charge';
      case 'junior_rival_a':
      case 'junior_rival_b':
        return e.attackPatternIdx % 2 === 0 ? 'charge' : 'melee';
      case 'yoru_rival_1':
      case 'yoru_rival_2':
        if (e.attackPatternIdx === 1) return 'guard';
        return dist > 78 ? 'ranged' : 'charge';
      case 'abel_tourney25_base':
      case 'abel_tourney25_lssj':
      case 'abel_tourney25_lssj2':
        if (e.attackPatternIdx === 0) return 'beam';
        if (p >= 2 && e.attackPatternIdx === 2) return 'barrage';
        return dist > 80 ? 'charge' : 'melee';
      case 'majin_buu_boss':
        if (e.attackPatternIdx === 0) return 'slam';
        if (e.attackPatternIdx === 1) return 'barrage';
        if (p >= 2 && e.attackPatternIdx === 2) return 'beam';
        return 'charge';
      case 'buutenks_boss':
        // High-speed aggressive fusion: relentless rushdown + barrages
        if (e.attackPatternIdx === 0) return 'charge';
        if (e.attackPatternIdx === 1) return 'barrage';
        if (e.attackPatternIdx === 2) return p >= 2 ? 'beam' : 'charge';
        return 'barrage';
      case 'buuhan_boss':
        // Tactical genius: counter-guard -> sweeping beam -> heavy AoE slam
        if (e.attackPatternIdx === 0) return 'guard';
        if (e.attackPatternIdx === 1) return 'beam';
        if (p >= 2 && e.attackPatternIdx === 2) return 'slam';
        return p >= 3 ? 'barrage' : 'beam';
      case 'kid_buu_boss':
        if (e.attackPatternIdx === 0) return 'barrage';
        if (e.attackPatternIdx === 1) return 'charge';
        if (e.attackPatternIdx === 2) return 'beam';
        return 'slam';
      default:
        return dist > 78 ? 'ranged' : 'melee';
    }
  }

  private updateEnemies(dt: number) {
    let activeAttackers = this.enemies.filter((e) => e.state === 'windup' || e.state === 'charge').length;

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.ghostHp += (e.hp - e.ghostHp) * Math.min(1, dt * 4);
      e.hurtFlash = Math.max(0, e.hurtFlash - dt);
      e.invuln = Math.max(0, e.invuln - dt);
      e.cooldown = Math.max(0, e.cooldown - dt);

      if (e.state === 'ko') {
        e.koTimer -= dt;
        e.x += e.vx * dt * 0.6;
        e.y += e.vy * dt * 0.6;
        e.vx *= Math.pow(0.05, dt);
        e.vy *= Math.pow(0.05, dt);
        if (e.koTimer <= 0) {
          this.enemies.splice(i, 1);
        }
        continue;
      }

      if (e.arch.behavior === 'dummy') continue;

      // Majin Buu real regeneration mechanic (prominent for majin_buu_boss vs LSSJ3)
      if (
        e.kind === 'majin_buu_boss' ||
        e.kind === 'buutenks_boss' ||
        e.kind === 'buuhan_boss' ||
        e.kind === 'kid_buu_boss'
      ) {
        const regenInterval = e.kind === 'majin_buu_boss' ? 4.8 : 7.5;
        const regenPct = e.kind === 'majin_buu_boss' ? 0.14 : 0.06;
        if (e.hp > 0 && e.hp < e.maxHp * 0.88) {
          this.buuRegenTimer += dt;
          if (this.buuRegenTimer >= regenInterval) {
            this.buuRegenTimer = 0;
            const healAmt = Math.max(25, Math.round(e.maxHp * regenPct));
            e.hp = Math.min(e.maxHp, e.hp + healAmt);
            this.emitParticles(e.x, e.y - 14, 22, '#f9a8d4', 110, 4.2);
            this.spawnFloat(e.x, e.y - 40, `REGEN +${healAmt}`, '#f472b6', true);
            this.buuRegenNotice = { text: `${e.arch.name} regenerou +${healAmt} HP!`, timer: 2.4 };
            gameAudio.sfx('pickup');
          }
        }
      }

      const dx = this.px - e.x;
      const dy = this.py - e.y;
      const dist = Math.hypot(dx, dy);
      const nx = dist > 0.01 ? dx / dist : 0;
      const ny = dist > 0.01 ? dy / dist : 1;

      if (Math.abs(dx) >= Math.abs(dy)) e.dir = dx > 0 ? 'right' : 'left';
      else e.dir = dy > 0 ? 'down' : 'up';

      // Friction on knockback velocity
      e.vx *= Math.pow(0.02, dt);
      e.vy *= Math.pow(0.02, dt);

      if (e.state === 'guard') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          e.state = 'idle';
          e.cooldown = 0.55;
        }
        continue;
      }

      if (e.state === 'windup') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          this.executeEnemyAttack(e, nx, ny);
        }
      } else if (e.state === 'charge') {
        e.stateTimer -= dt;
        const chargeSpd = e.arch.speed * (e.phase >= 2 ? 3.25 : 2.95);
        const tx = e.x + (e.chargeDirX * chargeSpd + e.vx) * dt;
        const ty = e.y + (e.chargeDirY * chargeSpd + e.vy) * dt;
        const col = this.collideTiles(tx, ty, e.arch.radius);
        const hitWall = Math.hypot(col.x - tx, col.y - ty) > 2;
        e.x = col.x;
        e.y = col.y;
        e.walkPhase += dt * 7;
        if (dist < e.arch.radius + 16) {
          const baseDmg = e.arch.damage * getDifficultyMultiplier(this.settings.difficulty, 'enemy');
          this.damagePlayer(baseDmg * 1.15, e.chargeDirX, e.chargeDirY);
          e.state = 'recover';
          e.stateTimer = 0.45;
          e.pendingAttack = null;
          e.cooldown = e.arch.attackCooldown;
        } else if (hitWall || e.stateTimer <= 0) {
          e.state = 'recover';
          e.stateTimer = hitWall ? 0.55 : 0.35;
          e.pendingAttack = null;
          e.cooldown = e.arch.attackCooldown;
        }
      } else if (e.state === 'recover') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) e.state = 'idle';
      } else if (dist <= e.arch.aggroRange) {
        const policy = pickEnemyPolicy(e.kind, dist, e.arch.attackRange, e.hp / e.maxHp);
        const speed = e.arch.speed * (e.phase >= 3 ? 1.22 : e.phase >= 2 ? 1.12 : 1);

        if ((policy === 'windup' || policy === 'charge') && e.cooldown <= 0 && activeAttackers < this.attackTokensMax) {
          activeAttackers += 1;
          e.state = 'windup';
          e.telegraphAngle = Math.atan2(ny, nx);
          e.chargeDirX = nx;
          e.chargeDirY = ny;
          const bossTuning = getBossAiTuning(this.settings.difficulty);
          if (e.arch.isBoss) {
            e.pendingAttack = this.chooseBossAttack(e, dist);
            // Higher difficulties occasionally weave tactical guards between strings
            if (e.pendingAttack === 'melee' && e.phase >= 2 && Math.random() < bossTuning.guardChance * 0.45) {
              e.pendingAttack = 'guard';
            }
          } else {
            e.pendingAttack = policy === 'charge' ? 'charge' : e.arch.behavior === 'ranged' ? 'ranged' : 'melee';
          }
          const tMult = e.arch.isBoss ? bossTuning.telegraphMult : 1;
          if (e.pendingAttack === 'slam') {
            e.slamRadius = e.kind === 'great_ape_vegeta_boss' ? 128 : 92;
            e.stateTimer = e.arch.telegraphTime * 1.18 * tMult;
          } else if (e.pendingAttack === 'beam') {
            e.stateTimer = e.arch.telegraphTime * 1.3 * tMult;
          } else if (e.pendingAttack === 'charge') {
            e.stateTimer = e.arch.telegraphTime * 1.08 * tMult;
          } else {
            e.stateTimer = e.arch.telegraphTime * tMult;
          }
        } else {
          // Tactical circling when attack tokens are full so enemies stay alive and threatening
          let mx = 0;
          let my = 0;
          if (policy === 'retreat') {
            mx = -nx * speed * 0.92;
            my = -ny * speed * 0.92;
          } else if (policy === 'strafe' || (e.cooldown > 0 && dist < e.arch.attackRange * 1.35 && e.arch.behavior !== 'chaser')) {
            mx = (-ny * e.strafeSign + nx * 0.25) * speed * 0.85;
            my = (nx * e.strafeSign + ny * 0.25) * speed * 0.85;
          } else if (policy === 'approach' || dist > e.arch.attackRange * 0.9) {
            mx = nx * speed;
            my = ny * speed;
          } else {
            mx = -ny * e.strafeSign * speed * 0.55;
            my = nx * e.strafeSign * speed * 0.55;
          }
          const col = this.collideTiles(e.x + (mx + e.vx) * dt, e.y + (my + e.vy) * dt, e.arch.radius);
          e.x = col.x;
          e.y = col.y;
          e.walkPhase += dt * 3.2;
        }
      }
    }

    // Soft enemy-to-enemy separation so mobs never stack into a single vertical tower
    for (let i = 0; i < this.enemies.length; i++) {
      const a = this.enemies[i];
      if (a.state === 'ko' || a.arch.behavior === 'dummy') continue;
      for (let j = i + 1; j < this.enemies.length; j++) {
        const b = this.enemies[j];
        if (b.state === 'ko' || b.arch.behavior === 'dummy') continue;
        const minSep = Math.max(24, (a.arch.radius + b.arch.radius) * 1.15);
        const sdx = b.x - a.x;
        const sdy = b.y - a.y;
        const sd = Math.hypot(sdx, sdy);
        if (sd < minSep) {
          const ux = sd > 0.01 ? sdx / sd : Math.cos((i * 1.7 + j) * 2.1);
          const uy = sd > 0.01 ? sdy / sd : Math.sin((i * 1.7 + j) * 2.1);
          const push = (minSep - sd) * 0.5;
          const ca = this.collideTiles(a.x - ux * push, a.y - uy * push, a.arch.radius);
          const cb = this.collideTiles(b.x + ux * push, b.y + uy * push, b.arch.radius);
          a.x = ca.x;
          a.y = ca.y;
          b.x = cb.x;
          b.y = cb.y;
        }
      }
    }
  }

  private executeEnemyAttack(e: EnemyRuntime, nx: number, ny: number) {
    const attack = e.pendingAttack ?? 'melee';
    e.pendingAttack = null;
    const baseDmg = e.arch.damage * getDifficultyMultiplier(this.settings.difficulty, 'enemy');
    const baseAngle = Math.atan2(ny, nx);
    const projCol =
      e.kind === 'great_ape_vegeta_boss'
        ? '#ef4444'
        : e.kind === 'majin_buu_boss' || e.kind === 'buutenks_boss' || e.kind === 'buuhan_boss' || e.kind === 'kid_buu_boss'
          ? '#f472b6'
          : e.kind === 'abel_return_boss' ||
              e.kind === 'abel_tournament' ||
              e.kind === 'abel_tourney25_base' ||
              e.kind === 'abel_tourney25_lssj' ||
              e.kind === 'abel_tourney25_lssj2'
            ? '#a855f7'
            : '#f97316';

    if (attack === 'guard') {
      e.state = 'guard';
      e.stateTimer = 1.05;
      this.emitParticles(e.x, e.y - 12, 10, '#c084fc', 80, 3);
      gameAudio.sfx('block');
      return;
    }

    if (attack === 'charge') {
      e.state = 'charge';
      e.stateTimer = 0.46;
      gameAudio.sfx('dodge');
      return;
    }

    if (attack === 'slam') {
      const maxR = e.slamRadius || 96;
      this.shockwaves.push({
        x: e.x,
        y: e.y,
        radius: 14,
        maxRadius: maxR,
        life: 0.48,
        maxLife: 0.48,
        damage: Math.round(baseDmg * 1.15),
        color: e.kind === 'great_ape_vegeta_boss' ? '#ef4444' : '#f59e0b',
        hitPlayer: false,
      });
      this.emitParticles(e.x, e.y, 24, '#f97316', 170, 4.5);
      this.addTrauma(0.5);
      gameAudio.sfx('explosion');
      e.state = 'recover';
      e.stateTimer = 0.48;
      e.cooldown = e.arch.attackCooldown * (e.phase >= 2 ? 0.88 : 1);
      return;
    }

    if (attack === 'beam') {
      this.beams.push({
        x: e.x + Math.cos(e.telegraphAngle) * (e.arch.radius + 8),
        y: e.y - 12 + Math.sin(e.telegraphAngle) * (e.arch.radius + 8),
        angle: e.telegraphAngle,
        length: e.kind === 'great_ape_vegeta_boss' ? 320 : 270,
        width: e.kind === 'great_ape_vegeta_boss' ? 28 : 20,
        life: 0.62,
        maxLife: 0.62,
        color: projCol,
        damage: Math.round(baseDmg * 0.92),
        friendly: false,
        tickTimer: 0,
        ownerId: e.id,
        skillName:
          e.kind === 'great_ape_vegeta_boss'
            ? 'Raio Oozaru'
            : e.kind === 'abel_tournament' || e.kind === 'abel_return_boss'
              ? 'Rajada Carmesim'
              : e.kind === 'raditz_boss'
                ? 'Sábado Duplo'
                : e.kind === 'frieza_final_boss' || e.kind === 'mecha_frieza_boss'
                  ? 'Raio da Morte'
                  : e.kind === 'android_20_boss' || e.kind === 'android_19_boss'
                    ? 'Feixe Fóton'
                    : e.kind === 'cell_perfect_boss' || e.kind === 'cell_super_boss'
                      ? 'Kamehameha Solar'
                      : 'Onda de Ki',
      });
      this.addTrauma(0.42);
      gameAudio.sfx('tempest_blast');
      e.state = 'recover';
      e.stateTimer = 0.56;
      e.cooldown = e.arch.attackCooldown * 1.1;
      return;
    }

    if (attack === 'barrage' || attack === 'ranged') {
      const bossTuning = getBossAiTuning(this.settings.difficulty);
      const count =
        attack === 'barrage'
          ? (e.kind === 'abel_return_boss' && e.phase >= 3
              ? 5
              : e.kind === 'raditz_boss'
                ? 2
                : e.phase >= 2
                  ? 4
                  : 3) + (e.arch.isBoss ? bossTuning.extraBarrageShots : 0)
          : 1;
      const spreadStep = count >= 5 ? 0.22 : count === 4 ? 0.24 : 0.28;
      for (let i = 0; i < count; i++) {
        const offset = (i - (count - 1) / 2) * spreadStep;
        const ang = baseAngle + offset;
        if (this.projectiles.length >= MAX_PROJECTILES) this.projectiles.shift();
        this.projectiles.push({
          x: e.x + Math.cos(ang) * (e.arch.radius + 8),
          y: e.y - 12 + Math.sin(ang) * (e.arch.radius + 8),
          vx: Math.cos(ang) * (e.arch.isBoss ? 255 : 215),
          vy: Math.sin(ang) * (e.arch.isBoss ? 255 : 215),
          radius: e.kind === 'great_ape_vegeta_boss' ? 12 : 7,
          damage: Math.round(baseDmg),
          friendly: false,
          life: 1.85,
          color: projCol,
          coreColor: '#fef9c3',
        });
      }
      gameAudio.sfx('ki_blast');
      e.state = 'recover';
      e.stateTimer = 0.34;
      e.cooldown = e.arch.attackCooldown * (e.phase >= 2 ? 0.85 : 1) * (e.arch.isBoss ? bossTuning.cooldownMult : 1);
      return;
    }

    // Melee strike
    const dist = Math.hypot(this.px - e.x, this.py - e.y);
    if (dist <= e.arch.radius + 36) {
      this.damagePlayer(baseDmg, nx, ny, false);
    } else {
      gameAudio.sfx('swing');
    }
    e.state = 'recover';
    e.stateTimer = 0.28;
    e.cooldown = e.arch.attackCooldown * (e.phase >= 2 ? 0.86 : 1) * (e.arch.isBoss ? getBossAiTuning(this.settings.difficulty).cooldownMult : 1);
  }

  private damagePlayer(rawDmg: number, kx: number, ky: number, isKiAttack = false) {
    if (this.pInvuln > 0 || this.screen !== 'playing' || this.activeCutscene) return;
    const eff = this.getEffectiveStats();
    const tree = computeSkillTreeBonuses(this.save.skillLevels);

    // Timed parry counterattack!
    if (this.pBlocking && this.pBlockTimer > 0) {
      gameAudio.sfx('counter');
      this.spawnFloat(this.px, this.py - 34, 'CONTRA-ATAQUE!', '#fbbf24', true);
      this.emitParticles(this.px, this.py - 12, 18, '#fbbf24', 160, 4);
      this.hitstop = 0.055;
      this.addTrauma(0.32);
      this.save.stats.ki = Math.min(eff.maxKi, this.save.stats.ki + 20);
      for (const e of this.enemies) {
        if (e.state === 'ko') continue;
        if (Math.hypot(e.x - this.px, e.y - this.py) < 78) {
          this.damageEnemy(
            e,
            calculateDamage({ attackerPower: eff.str, defenderDefense: e.arch.defense, multiplier: 1.25, isCounter: true }),
            -kx,
            -ky,
            220,
            true,
            true,
            false
          );
        }
      }
      this.pInvuln = 0.42;
      return;
    }

    const activeDef = isKiAttack ? eff.kiDef : eff.def;
    const baseTaken = calculateDamage({
      attackerPower: rawDmg,
      defenderDefense: activeDef,
      multiplier: 1.0,
      isBlocking: this.pBlocking,
      defenseFactor: 0.58,
      blockMultiplier: computeBlockMitigation(activeDef),
    });
    const dmg = this.pBlocking ? Math.max(1, Math.round(baseTaken * (1 - tree.blockExtraReduction))) : baseTaken;

    this.save.stats.hp = Math.max(0, this.save.stats.hp - dmg);
    this.save.counters.damage_taken = (this.save.counters.damage_taken ?? 0) + dmg;
    this.pHurtFlash = 0.14;
    this.pInvuln = this.pBlocking ? 0.35 : 0.65;
    this.pvx += kx * 140;
    this.pvy += ky * 140;
    this.spawnFloat(this.px, this.py - 28, this.pBlocking ? `-${dmg} DEF` : `-${dmg}`, this.pBlocking ? '#bae6fd' : '#f87171', !this.pBlocking);
    this.emitParticles(this.px, this.py - 12, 10, '#ef4444', 110, 3.5);
    this.addTrauma(this.pBlocking ? 0.15 : 0.4);
    gameAudio.sfx(this.pBlocking ? 'block' : 'hurt');

    if (this.save.stats.hp <= 0) {
      gameAudio.sfx('ko');
      this.screen = 'gameover';
      this.syncBodyState();
      this.emitHud();
    }
  }

  private updateProjectiles(dt: number) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.life <= 0) {
        this.projectiles.splice(i, 1);
        continue;
      }

      // Solid wall check
      const tx = Math.floor(p.x / TILE_SIZE);
      const ty = Math.floor(p.y / TILE_SIZE);
      const tile = decodeTile(this.map.tiles[ty]?.[tx] ?? '.');
      if (isSolidTile(tile) && tile !== 'water' && tile !== 'deep_water' && tile !== 'arena_crowd') {
        this.emitParticles(p.x, p.y, 6, p.color, 75, 3);
        this.projectiles.splice(i, 1);
        continue;
      }

      if (p.friendly) {
        let hit = false;
        for (const d of this.destructibles) {
          if (d.broken) continue;
          if (Math.hypot(d.x - p.x, d.y - p.y) < p.radius + 12) {
            this.damageDestructible(d, p.damage);
            if (!p.pierce) hit = true;
          }
        }
        for (const e of this.enemies) {
          if (e.state === 'ko' || p.hitIds?.has(e.id)) continue;
          if (Math.hypot(e.x - p.x, e.y - 10 - p.y) < p.radius + e.arch.radius) {
            p.hitIds?.add(e.id);
            const len = Math.hypot(p.vx, p.vy) || 1;
            this.damageEnemy(e, p.damage, p.vx / len, p.vy / len, p.kind === 'dragon' ? 220 : 120, p.kind === 'dragon', false, p.kind === 'dragon');
            if (!p.pierce) {
              hit = true;
              break;
            }
          }
        }
        if (hit) this.projectiles.splice(i, 1);
      } else {
        if (Math.hypot(this.px - p.x, this.py - 10 - p.y) < p.radius + 11) {
          const len = Math.hypot(p.vx, p.vy) || 1;
          this.damagePlayer(p.damage, p.vx / len, p.vy / len, true);
          this.projectiles.splice(i, 1);
        }
      }
    }
  }

  private updateBeams(dt: number) {
    // Check for interactive Beam Clash between a friendly beam and an opposing enemy boss beam
    if (!this.beamClash && this.beams.length >= 2) {
      for (const a of this.beams) {
        if (!a.friendly) continue;
        for (const b of this.beams) {
          if (b.friendly || !b.ownerId) continue;
          const boss = this.enemies.find((en) => en.id === b.ownerId && en.state !== 'ko');
          if (!boss || !boss.arch.isBoss) continue;
          if (beamsShouldClash(a, b)) {
            const eff = this.getEffectiveStats();
            this.beamClash = createBeamClash({
              bossId: boss.id,
              bossName: boss.arch.name,
              playerSkillName: a.skillName ?? 'Tempest Blast',
              bossSkillName: b.skillName ?? 'Rajada de Energia',
              playerX: this.px,
              playerY: this.py - 10,
              bossX: boss.x,
              bossY: boss.y - 12,
              playerColor: a.color,
              bossColor: b.color,
              playerPower: eff.kiPow * 2.1 + (this.pTransformed ? 26 : 0),
              bossPower: boss.arch.damage * 1.45 + boss.phase * 12,
              durationSec: 5.5,
            });
            this.beams = [];
            this.camZoomOverride = 2.35;
            this.camOverride = {
              x: (this.px + boss.x) / 2,
              y: (this.py + boss.y) / 2,
            };
            this.pAnim = 'blast';
            this.pAnimTimer = 6.0;
            this.triggerFlash('#ffffff', 0.5);
            this.addTrauma(0.65);
            gameAudio.sfx('powerup');
            this.showToast('CONFRONTO DE TÉCNICAS! Pressione Espaço / J / Toque!');
            this.emitHud();
            return;
          }
        }
      }
    }

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      b.life -= dt;
      b.tickTimer -= dt;
      if (b.life <= 0) {
        this.beams.splice(i, 1);
        continue;
      }
      if (b.tickTimer <= 0) {
        b.tickTimer = 0.14;
        const bx = Math.cos(b.angle);
        const by = Math.sin(b.angle);
        if (b.friendly) {
          for (const e of this.enemies) {
            if (e.state === 'ko') continue;
            const rx = e.x - b.x;
            const ry = e.y - 10 - b.y;
            const proj = rx * bx + ry * by;
            if (proj < -12 || proj > b.length) continue;
            const perp = Math.abs(rx * -by + ry * bx);
            if (perp <= b.width * 0.65 + e.arch.radius) {
              this.damageEnemy(e, b.damage, bx, by, 160, true, true, true);
            }
          }
        } else {
          const rx = this.px - b.x;
          const ry = this.py - 10 - b.y;
          const proj = rx * bx + ry * by;
          if (proj >= -10 && proj <= b.length) {
            const perp = Math.abs(rx * -by + ry * bx);
            if (perp <= b.width * 0.6 + 10) {
              this.damagePlayer(b.damage, bx, by, true);
            }
          }
        }
        this.emitParticles(b.x + bx * (Math.random() * b.length), b.y + by * (Math.random() * b.length), 3, '#bae6fd', 90, 3.5);
      }
    }
  }

  private updateBeamClash(dt: number) {
    if (!this.beamClash) return;
    this.beamClash = tickBeamClash(this.beamClash, dt);
    const pt = getBeamClashPoint(this.beamClash);
    if (Math.random() < 0.75) {
      this.emitParticles(pt.x, pt.y, 2, this.beamClash.playerColor, 120, 3.2);
      this.emitParticles(pt.x, pt.y, 2, this.beamClash.bossColor, 120, 3.2);
    }
    this.camOverride = { x: pt.x, y: pt.y };
    this.addTrauma(0.14 * dt * 6);
    if (this.beamClash.outcome !== 'ongoing') {
      this.resolveBeamClash(this.beamClash);
    }
  }

  private resolveBeamClash(clash: BeamClashState) {
    const boss = this.enemies.find((e) => e.id === clash.bossId && e.state !== 'ko');
    const pt = getBeamClashPoint(clash);
    this.beamClash = null;
    this.camOverride = null;
    this.camZoomOverride = null;
    this.pAnim = null;
    this.pAnimTimer = 0;

    this.triggerFlash('#ffffff', 0.75);
    this.addTrauma(0.9);
    gameAudio.sfx('explosion');
    this.emitParticles(pt.x, pt.y, 32, '#fef08a', 210, 5.2);

    const dx = boss ? boss.x - this.px : 1;
    const dy = boss ? boss.y - this.py : 0;
    const len = Math.hypot(dx, dy) || 1;

    if (clash.outcome === 'win') {
      this.showToast('CONFRONTO VENCIDO! Impacto devastador!');
      if (boss) {
        const eff = this.getEffectiveStats();
        const heavy = Math.round((eff.kiPow * 4.4 + 45) * getDifficultyMultiplier(this.settings.difficulty, 'player'));
        this.damageEnemy(boss, heavy, dx / len, dy / len, 260, true, true);
        boss.state = 'recover';
        boss.stateTimer = 1.1;
      }
    } else if (clash.outcome === 'lose') {
      this.showToast('EMPURRADO PELO IMPACTO!');
      if (boss) {
        const dmg = Math.round(boss.arch.damage * 1.45 * getDifficultyMultiplier(this.settings.difficulty, 'enemy'));
        this.damagePlayer(dmg, -dx / len, -dy / len);
      }
    } else {
      this.showToast('EMPATE DE ENERGIA! Ambos recuaram!');
      if (boss) {
        boss.vx += (dx / len) * 140;
        boss.vy += (dy / len) * 140;
      }
      this.pInvuln = Math.max(this.pInvuln, 0.5);
    }
  }

  private updateShockwaves(dt: number) {
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) {
        this.shockwaves.splice(i, 1);
        continue;
      }
      const t = 1 - sw.life / sw.maxLife;
      sw.radius = 14 + (sw.maxRadius - 14) * t;
      if (!sw.hitPlayer) {
        const d = Math.hypot(this.px - sw.x, this.py - sw.y);
        if (Math.abs(d - sw.radius) < 18) {
          sw.hitPlayer = true;
          const nx = d > 0.01 ? (this.px - sw.x) / d : 0;
          const ny = d > 0.01 ? (this.py - sw.y) / d : 1;
          this.damagePlayer(sw.damage, nx, ny, true);
        }
      }
    }
  }

  private updatePickups(dt: number) {
    const eff = this.getEffectiveStats();
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      pk.life -= dt;
      pk.bob += dt * 4;
      if (pk.life <= 0) {
        this.pickups.splice(i, 1);
        continue;
      }
      const d = Math.hypot(this.px - pk.x, this.py - pk.y);
      if (d < 78) {
        pk.x += ((this.px - pk.x) / (d || 1)) * 195 * dt;
        pk.y += ((this.py - pk.y) / (d || 1)) * 195 * dt;
      }
      if (d < 20) {
        if (pk.kind === 'hp') {
          this.save.stats.hp = Math.min(eff.maxHp, this.save.stats.hp + pk.amount);
          this.spawnFloat(this.px, this.py - 28, `+${pk.amount} HP`, '#4ade80');
        } else if (pk.kind === 'ki') {
          this.save.stats.ki = Math.min(eff.maxKi, this.save.stats.ki + pk.amount);
          this.spawnFloat(this.px, this.py - 28, `+${pk.amount} KI`, '#38bdf8');
        } else if (pk.kind === 'zeni') {
          this.save.stats.zeni += pk.amount;
          this.spawnFloat(this.px, this.py - 28, `+${pk.amount} Z`, '#fbbf24');
        } else if (pk.kind === 'zorb') {
          this.save.zOrbs = (this.save.zOrbs ?? 0) + pk.amount;
          this.spawnFloat(this.px, this.py - 28, `+${pk.amount} Z-ORB`, '#67e8f9');
        }
        gameAudio.sfx('pickup');
        this.pickups.splice(i, 1);
      }
    }
  }

  private checkPortalsAndTriggers() {
    const ptx = this.px / TILE_SIZE;
    const pty = this.py / TILE_SIZE;

    for (const portal of this.map.portals) {
      if (ptx >= portal.x && ptx <= portal.x + portal.w && pty >= portal.y && pty <= portal.y + portal.h) {
        const blocking = getBlockingGateForPortal(portal.id, this.save.flags, QUESTS);
        if (blocking) {
          this.showToast(
            `Etapa bloqueada! Conclua ${blocking.status.completedCount}/${blocking.status.totalCount} missões obrigatórias da ${blocking.gate.title}.`
          );
          const dv = this.dirVector(portal.direction);
          this.px -= dv.x * 26;
          this.py -= dv.y * 26;
          return;
        }
        if (portal.requiredFlag && !this.save.flags[portal.requiredFlag]) {
          this.showToast(portal.blockedMessage ?? 'Este caminho está bloqueado por enquanto.');
          const dv = this.dirVector(portal.direction);
          this.px -= dv.x * 24;
          this.py -= dv.y * 24;
          return;
        }
        this.loadMap(portal.targetMap, portal.targetX, portal.targetY, portal.direction, true);
        this.saveGame('autosave', false);
        return;
      }
    }

    if (this.map.storyTriggers) {
      for (const tr of this.map.storyTriggers) {
        if (tr.requiredFlag && !this.save.flags[tr.requiredFlag]) continue;
        if (tr.unlessFlag && this.save.flags[tr.unlessFlag]) continue;
        if (ptx >= tr.x && ptx <= tr.x + tr.w && pty >= tr.y && pty <= tr.y + tr.h) {
          if (tr.setFlag) this.save.flags[tr.setFlag] = true;
          this.startCutscene(tr.cutsceneId);
          return;
        }
      }
    }
  }

  private updateNpcs(dt: number) {
    for (const npc of this.npcs) {
      if (npc.emoteTimer && npc.emoteTimer > 0) {
        npc.emoteTimer -= dt;
        if (npc.emoteTimer <= 0) npc.emote = undefined;
      }
      if (npc.ambientActiveTimer && npc.ambientActiveTimer > 0) {
        npc.ambientActiveTimer -= dt;
        if (npc.ambientActiveTimer <= 0) npc.ambientActiveText = undefined;
      }
      // Subtle ambient chatter when player is nearby (never during cutscenes/dialogues)
      if (
        !this.activeCutscene &&
        this.dialogueQueue.length === 0 &&
        npc.ambientLines &&
        npc.ambientLines.length > 0 &&
        !npc.temp
      ) {
        const distP = Math.hypot(this.px - npc.x, this.py - npc.y);
        if (distP < 150) {
          npc.ambientTimer = (npc.ambientTimer ?? 4) - dt;
          if (npc.ambientTimer <= 0) {
            npc.ambientActiveText = npc.ambientLines[Math.floor(Math.random() * npc.ambientLines.length)];
            npc.ambientActiveTimer = 2.9;
            npc.ambientTimer = 6.5 + Math.random() * 5.0;
          }
        }
      }

      if (npc.greetCooldown && npc.greetCooldown > 0) npc.greetCooldown -= dt;
      if (npc.peerCooldown && npc.peerCooldown > 0) npc.peerCooldown -= dt;

      // Living world: NPC greets Liam with a subtle emote & wave when he walks near
      if (!this.activeCutscene && this.dialogueQueue.length === 0 && !npc.temp && !npc.isTravelShrine) {
        const distP = Math.hypot(this.px - npc.x, this.py - npc.y);
        if (distP < 82 && (!npc.greetCooldown || npc.greetCooldown <= 0) && !npc.emote) {
          const greets = ['!', 'music', 'spark'];
          npc.emote = npc.character === 'yoru' ? 'heart' : greets[Math.floor(Math.random() * greets.length)];
          npc.emoteTimer = 1.1;
          npc.greetCooldown = 14 + Math.random() * 8;
        }
        // Spontaneous NPC-to-NPC ambient glance & emote reaction
        if (!npc.emote && (!npc.peerCooldown || npc.peerCooldown <= 0)) {
          const peer = this.npcs.find(
            (other) =>
              other !== npc &&
              other.visible &&
              !other.temp &&
              !other.isTravelShrine &&
              Math.hypot(other.x - npc.x, other.y - npc.y) < 120
          );
          if (peer && Math.random() < dt * 0.25) {
            npc.dir = this.getDirToward(peer.x - npc.x, peer.y - npc.y);
            npc.emote = 'dots';
            npc.emoteTimer = 1.4;
            npc.peerCooldown = 16 + Math.random() * 10;
            if (!peer.emote) {
              peer.emote = Math.random() < 0.5 ? 'music' : '?';
              peer.emoteTimer = 1.3;
              peer.peerCooldown = 16 + Math.random() * 10;
            }
          }
        }
      }

      if (!npc.patrol || npc.patrol.length === 0) {
        // Polite turn-to-face-player for stationary NPCs when standing right beside them
        if (!this.activeCutscene && !npc.temp && !npc.isTravelShrine) {
          const dx = this.px - npc.x;
          const dy = this.py - npc.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 64) {
            npc.dir = this.getDirToward(dx, dy);
          } else if (npc.baseDir) {
            npc.dir = npc.baseDir;
          }
        }
        continue;
      }
      if (npc.waitTimer > 0) {
        npc.waitTimer -= dt;
        continue;
      }
      const tgt = npc.patrol[npc.patrolIdx % npc.patrol.length];
      const dx = tgt.x - npc.x;
      const dy = tgt.y - npc.y;
      const d = Math.hypot(dx, dy);
      if (d < 4) {
        npc.patrolIdx = (npc.patrolIdx + 1) % npc.patrol.length;
        npc.waitTimer = 1.4;
      } else {
        const sp = 36;
        npc.x += (dx / d) * sp * dt;
        npc.y += (dy / d) * sp * dt;
        npc.walkPhase += dt * 2.2;
        npc.dir = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
      }
    }
  }

  private updateParticles(dt: number) {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= Math.pow(0.25, dt);
      p.vy *= Math.pow(0.25, dt);
    }
  }

  private updateFloats(dt: number) {
    for (let i = this.floats.length - 1; i >= 0; i--) {
      const f = this.floats[i];
      f.life -= dt;
      f.y += f.vy * dt;
      f.vy *= Math.pow(0.25, dt);
      if (f.life <= 0) this.floats.splice(i, 1);
    }
  }

  private updateAfterimages(dt: number) {
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const a = this.afterimages[i];
      a.life -= dt;
      if (a.life <= 0) this.afterimages.splice(i, 1);
    }
  }

  private updateAmbient(dt: number) {
    const mw = this.map.width * TILE_SIZE;
    const mh = this.map.height * TILE_SIZE;
    for (const f of this.ambient) {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.x > mw) f.x = 0;
      if (f.x < 0) f.x = mw;
      if (f.y > mh) f.y = 0;
      if (f.y < 0) f.y = mh;
    }
  }

  private snapCamera() {
    this.camX = this.px;
    this.camY = this.py;
    this.camZoomCurrent = this.zoom;
  }

  private updateCamera(dt: number) {
    const tx = this.camOverride ? this.camOverride.x : this.px;
    const ty = this.camOverride ? this.camOverride.y : this.py;
    const tz = this.camZoomOverride ?? this.zoom;
    this.camX += (tx - this.camX) * Math.min(1, dt * 6.5);
    this.camY += (ty - this.camY) * Math.min(1, dt * 6.5);
    this.camZoomCurrent += (tz - this.camZoomCurrent) * Math.min(1, dt * 5.0);
  }

  // Rendering
  private render() {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, this.viewW, this.viewH);

    const shakeMag = this.trauma * this.trauma * 10;
    const sx = (Math.random() * 2 - 1) * shakeMag;
    const sy = (Math.random() * 2 - 1) * shakeMag;

    const effZoom = this.camZoomCurrent || this.zoom;
    const halfW = this.viewW / (2 * effZoom);
    const halfH = this.viewH / (2 * effZoom);
    const mw = this.map.width * TILE_SIZE;
    const mh = this.map.height * TILE_SIZE;

    const cx = mw <= halfW * 2 ? mw / 2 : Math.max(halfW, Math.min(mw - halfW, this.camX));
    const cy = mh <= halfH * 2 ? mh / 2 : Math.max(halfH, Math.min(mh - halfH, this.camY));

    ctx.save();
    ctx.scale(effZoom, effZoom);
    ctx.translate(Math.round(halfW - cx + sx), Math.round(halfH - cy + sy));

    // Visible tile bounds
    const startTx = Math.max(0, Math.floor((cx - halfW) / TILE_SIZE) - 1);
    const endTx = Math.min(this.map.width - 1, Math.ceil((cx + halfW) / TILE_SIZE) + 1);
    const startTy = Math.max(0, Math.floor((cy - halfH) / TILE_SIZE) - 1);
    const endTy = Math.min(this.map.height - 1, Math.ceil((cy + halfH) / TILE_SIZE) + 1);

    for (let ty = startTy; ty <= endTy; ty++) {
      const row = this.map.tiles[ty] ?? '';
      const upRow = this.map.tiles[ty - 1] ?? row;
      const downRow = this.map.tiles[ty + 1] ?? row;
      for (let tx = startTx; tx <= endTx; tx++) {
        const ch = row[tx] ?? '.';
        const neighbors = {
          n: decodeTile(upRow[tx] ?? ch),
          s: decodeTile(downRow[tx] ?? ch),
          w: decodeTile(row[tx - 1] ?? ch),
          e: decodeTile(row[tx + 1] ?? ch),
        };
        const tile = decodeTile(ch);
        drawTile(ctx, tile, tx * TILE_SIZE, ty * TILE_SIZE, tx, ty, this.time, neighbors);
        drawTileContactShadow(ctx, tile, neighbors.n, tx * TILE_SIZE, ty * TILE_SIZE);
      }
    }

    // World architectural background & mid props (rugs, pipes, facades, doors, furniture)
    const mapProps = MAP_PROPS[this.map.id];
    if (mapProps) {
      for (const prop of mapProps) {
        if (prop.layer === 'bg') drawWorldProp(ctx, prop, this.time);
      }
      for (const prop of mapProps) {
        if (prop.layer === 'mid') drawWorldProp(ctx, prop, this.time);
      }
    }

    // Subtle glowing portal directional arrows
    for (const p of this.map.portals) {
      const pulse = 0.45 + Math.sin(this.time * 5) * 0.35;
      ctx.fillStyle = `rgba(251, 191, 36, ${pulse})`;
      const x = (p.x + p.w * 0.5) * TILE_SIZE;
      const y = (p.y + p.h * 0.5) * TILE_SIZE;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw chests
    for (const ch of this.map.chests) {
      const x = ch.x * TILE_SIZE;
      const y = ch.y * TILE_SIZE;
      const open = this.save.openedChests.includes(ch.id);
      ctx.fillStyle = '#1e1b18';
      ctx.fillRect(x + 5, y + 8, 22, 18);
      ctx.fillStyle = open ? '#57331a' : '#b45309';
      ctx.fillRect(x + 6, y + 9, 20, 16);
      ctx.fillStyle = open ? '#1c1917' : '#f59e0b';
      ctx.fillRect(x + 6, y + 14, 20, 3);
      ctx.fillRect(x + 14, y + 12, 4, 6);
    }

    // Draw destructibles
    for (const d of this.destructibles) {
      if (d.broken) continue;
      const x = d.x;
      const y = d.y;
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(x, y + 8, 11, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      if (d.kind === 'pot') {
        ctx.fillStyle = '#431407';
        ctx.fillRect(x - 7, y - 9, 14, 16);
        ctx.fillStyle = '#c2410c';
        ctx.fillRect(x - 6, y - 8, 12, 14);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(x - 5, y - 11, 10, 4);
      } else if (d.kind === 'crate') {
        ctx.fillStyle = '#451a03';
        ctx.fillRect(x - 10, y - 11, 20, 20);
        ctx.fillStyle = '#a16207';
        ctx.fillRect(x - 9, y - 10, 18, 18);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 9, y - 2, 18, 2);
      } else if (d.kind === 'boulder') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x - 11, y - 10, 22, 18);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x - 9, y - 12, 18, 14);
      } else {
        // glowing herb bush
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(x, y - 4, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#a7f3d0';
        ctx.fillRect(x - 4, y - 8, 3, 3);
        ctx.fillRect(x + 2, y - 4, 3, 3);
      }
      if (d.flash > 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.fillRect(x - 11, y - 12, 22, 22);
      }
    }

    // Pickups (including glowing Z-Orbs!)
    for (const pk of this.pickups) {
      const y = pk.y + Math.sin(pk.bob) * 3;
      if (pk.kind === 'zorb') {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.beginPath();
        ctx.arc(pk.x, y - 4, 9 + Math.sin(this.time * 8 + pk.bob) * 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(pk.x, y - 4, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(pk.x - 1.5, y - 6, 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const col = pk.kind === 'hp' ? '#22c55e' : pk.kind === 'ki' ? '#38bdf8' : '#fbbf24';
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(pk.x, y - 4, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(pk.x - 1.5, y - 6, 3, 2);
      }
    }

    // Enemy attack telegraph rings / charge lines / slams / beams
    for (const e of this.enemies) {
      if (e.state === 'guard') {
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.85)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(e.x, e.y - 10, e.arch.radius + 9, 0, Math.PI * 2);
        ctx.stroke();
        continue;
      }
      if (e.state !== 'windup') continue;
      if (e.pendingAttack === 'charge') {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.78)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x + e.chargeDirX * 125, e.y + e.chargeDirY * 125);
        ctx.stroke();
      } else if (e.pendingAttack === 'beam') {
        ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y - 10);
        ctx.lineTo(e.x + Math.cos(e.telegraphAngle) * 260, e.y - 10 + Math.sin(e.telegraphAngle) * 260);
        ctx.stroke();
      } else if (e.pendingAttack === 'slam') {
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.85)';
        ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.slamRadius || 92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(e.x, e.y - 4, e.arch.radius + 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Expanding shockwave rings (ground slams)
    for (const sw of this.shockwaves) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, sw.life / sw.maxLife);
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Afterimages
    for (const a of this.afterimages) {
      ctx.globalAlpha = (a.life / a.maxLife) * 0.45;
      ctx.fillStyle = a.color;
      ctx.beginPath();
      ctx.ellipse(a.x, a.y - 12, 10, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Determine tracked quest target for subtle NPC marker highlighting
    const trackedDef = this.getActiveQuestDef();

    // Depth-sorted props & actors (props, NPCs, enemies, player)
    const drawList: { y: number; draw: () => void }[] = [];

    for (const prop of this.csProps) {
      drawList.push({
        y: prop.kind === 'crater_glow' ? prop.y - 40 : prop.y,
        draw: () => drawCutsceneProp(ctx, prop, this.time),
      });
    }

    const activeCsId = this.activeCutscene?.id;
    const playerFamily = getBaseCharacterFamily(this.getPlayerSpriteId());
    const tempFamilies = new Set<string>();
    for (const n of this.npcs) {
      if (n.temp && n.visible) {
        tempFamilies.add(getBaseCharacterFamily(n.character));
      }
    }
    const hidePlayerForOrigin =
      activeCsId === 'cs_origin_arrival' ||
      activeCsId === 'cs_origin_first_days' ||
      activeCsId === 'cs_origin_first_months' ||
      activeCsId === 'cs_origin_first_years' ||
      (activeCsId === 'cs_origin_to_childhood' && Boolean(this.csSkyCut));
    // Hide the playable sprite whenever an active cutscene spawns a scripted actor of the same character family
    const hidePlayerForCutsceneActor = Boolean(activeCsId && tempFamilies.has(playerFamily));
    // Also hide standing Yoru/Taro NPCs during origin cutscenes so only scripted actors appear
    const hideWorldNpcsForOrigin = Boolean(activeCsId && activeCsId.startsWith('cs_origin_'));

    const renderedTempFamilies = new Set<string>();
    for (const npc of this.npcs) {
      if (!npc.visible) continue;
      if (hideWorldNpcsForOrigin && !npc.temp) continue;
      const fam = getBaseCharacterFamily(npc.character);
      const isPropNpc = npc.id === 'meditation_kl' || npc.id === 'liam_reborn_bh';
      if (!npc.temp && !isPropNpc) {
        // Never duplicate the currently playable hero or an active scripted cutscene actor of the same character
        if (fam === playerFamily || tempFamilies.has(fam)) continue;
      } else if (npc.temp && activeCsId) {
        // Also deduplicate multiple temporary cutscene actors from the same character family
        if (renderedTempFamilies.has(fam)) continue;
        renderedTempFamilies.add(fam);
      }
      drawList.push({
        y: npc.y,
        draw: () => {
          if (npc.id === 'meditation_kl') {
            // Carved stone meditation altar with floating Ki rings (replaces duplicate Kami-Sama)
            const pulse = 0.55 + Math.sin(this.time * 3.1) * 0.25;
            ctx.save();
            ctx.fillStyle = 'rgba(0,0,0,0.32)';
            ctx.beginPath();
            ctx.ellipse(npc.x, npc.y + 4, 15, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#334155';
            ctx.fillRect(npc.x - 13, npc.y - 6, 26, 11);
            ctx.fillStyle = '#64748b';
            ctx.fillRect(npc.x - 11, npc.y - 10, 22, 6);
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(npc.x - 9, npc.y - 12, 18, 3);
            ctx.strokeStyle = `rgba(74, 222, 128, ${pulse})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.ellipse(npc.x, npc.y - 17 + Math.sin(this.time * 2.5) * 1.8, 9, 3.5, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = `rgba(250, 204, 21, ${pulse * 0.9})`;
            ctx.beginPath();
            ctx.arc(npc.x, npc.y - 17 + Math.sin(this.time * 2.5) * 1.8, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else if (npc.id === 'liam_reborn_bh') {
            // Royal black, crimson & gold Legacy Chest containing the Reborn cloak
            const glow = 0.45 + Math.sin(this.time * 3.4) * 0.25;
            ctx.save();
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.beginPath();
            ctx.ellipse(npc.x, npc.y + 5, 14, 5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = `rgba(234, 179, 8, ${glow * 0.45})`;
            ctx.beginPath();
            ctx.ellipse(npc.x, npc.y - 4, 16, 10, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#090d16';
            ctx.fillRect(npc.x - 13, npc.y - 12, 26, 17);
            ctx.fillStyle = '#1f2937';
            ctx.fillRect(npc.x - 11, npc.y - 10, 22, 13);
            ctx.fillStyle = '#b91c1c';
            ctx.fillRect(npc.x - 11, npc.y - 10, 22, 5);
            ctx.fillStyle = '#eab308';
            ctx.fillRect(npc.x - 11, npc.y - 5, 22, 2);
            ctx.fillRect(npc.x - 2, npc.y - 7, 4, 6);
            ctx.restore();
          } else {
            drawCharacterSprite(ctx, npc.character, npc.x, npc.y, npc.dir, npc.walkPhase, {
              attacking: npc.anim === 'attack' || npc.anim === 'blast',
              charging: npc.anim === 'charge' || npc.anim === 'transform',
              hurtFlash: npc.anim === 'hit',
              kneeling: npc.anim === 'kneel',
              leaping: npc.anim === 'leap',
              smiling: npc.anim === 'smile',
              sitting: npc.anim === 'sit',
              falling: npc.anim === 'fall',
              ready: npc.anim === 'ready',
              bowing: npc.anim === 'bow',
              waving: npc.anim === 'wave',
              running: npc.anim === 'run',
              holdingBaby: npc.anim === 'hold_baby' || npc.anim === 'cradle' || npc.anim === 'comfort' || npc.character === 'yoru_holding_baby',
              crawling: npc.anim === 'crawl',
              wobbling: npc.anim === 'wobble_walk',
              sleeping: npc.anim === 'sleep',
              crying: npc.anim === 'cry',
              reaching: npc.anim === 'reach',
              tired: npc.anim === 'tired',
              scared: npc.anim === 'scared',
              laughing: npc.anim === 'laugh',
              time: this.time,
            });
          }
          if (npc.emote) {
            drawEmoteBubble(ctx, npc.x, npc.y, npc.emote, this.time);
          } else if (npc.ambientActiveText && !this.activeCutscene && this.dialogueQueue.length === 0) {
            const by = npc.y - 44 + Math.sin(this.time * 3 + npc.x) * 1.2;
            ctx.save();
            ctx.font = '600 8px "Barlow Condensed", sans-serif';
            const tw = Math.min(130, ctx.measureText(npc.ambientActiveText).width + 10);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(npc.x - tw / 2, by - 9, tw, 13, 4);
            ctx.fill();
            ctx.stroke();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#f8fafc';
            ctx.fillText(npc.ambientActiveText, npc.x, by - 2.5);
            ctx.restore();
          } else if (!this.activeCutscene && (npc.dialogueId || npc.isTravelShrine)) {
            const floatY = npc.y - 40 + Math.sin(this.time * 4 + npc.x) * 2;
            const isMainTarget = trackedDef && trackedDef.targetNpc === npc.id && trackedDef.kind === 'main';
            const isHerbsReady =
              npc.id === 'yoru_home_npc' &&
              Boolean(this.save.flags.quest_herbs_started && !this.save.flags.quest_herbs_done && (this.save.counters.herbs_gathered ?? 0) >= 3);
            const isRadarReady =
              npc.id === 'bulma_wc' &&
              Boolean(this.save.flags.quest_radar_started && !this.save.flags.quest_radar_done && (this.save.counters.coils_gathered ?? 0) >= 2);
            const isTaroReady =
              npc.id === 'taro_bf' &&
              Boolean(this.save.openedChests.includes('chest_taro_charm') && !this.save.flags.quest_taro_done);
            let sym = '!';
            let col = '#fbbf24';
            if (npc.isTravelShrine) {
              sym = '✦';
              col = '#38bdf8';
            } else if (isHerbsReady || isRadarReady || isTaroReady) {
              sym = '?';
              col = '#4ade80';
            } else if (isMainTarget) {
              sym = '★';
              col = '#fde047';
            }
            ctx.font = 'bold 10px monospace';
            ctx.textAlign = 'center';
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = 'rgba(9,13,22,0.9)';
            ctx.strokeText(sym, npc.x, floatY);
            ctx.fillStyle = col;
            ctx.fillText(sym, npc.x, floatY);
          }
        },
      });
    }

    if (!hideWorldNpcsForOrigin) {
      for (const e of this.enemies) {
        if (activeCsId && e.state === 'ko') continue;
        drawList.push({
          y: e.y,
          draw: () => {
            if (e.state === 'ko') ctx.globalAlpha = Math.max(0, e.koTimer / 0.45);
            drawEnemySprite(ctx, e.arch.sprite, e.x, e.y, e.dir, e.walkPhase, e.hurtFlash > 0, this.time, {
              attacking: e.state === 'charge' || (e.state === 'windup' && (e.pendingAttack === 'melee' || e.pendingAttack === 'slam')),
              charging: e.state === 'windup' && (e.pendingAttack === 'beam' || e.pendingAttack === 'barrage' || e.pendingAttack === 'ranged'),
              blocking: e.state === 'guard',
              falling: e.state === 'ko',
              ready: e.state === 'idle' && e.arch.isBoss,
            });
            ctx.globalAlpha = 1;
            if (!e.arch.isBoss && e.hp < e.maxHp && e.state !== 'ko') {
              const bw = 28;
              ctx.fillStyle = '#0f172a';
              ctx.fillRect(e.x - bw / 2, e.y - 36, bw, 4);
              ctx.fillStyle = '#ef4444';
              ctx.fillRect(e.x - bw / 2 + 1, e.y - 35, (bw - 2) * (e.hp / e.maxHp), 2);
            }
          },
        });
      }
    }

    if (!hidePlayerForOrigin && !hidePlayerForCutsceneActor) {
      drawList.push({
        y: this.py,
        draw: () => {
          // Layered signature transformation aura (rings + flame wisps + crackling bolts)
          const activeTf = this.pActiveTransform;
          if (this.pTransformed || this.pLssjActive || activeTf !== 'base' || this.pKaiokenLevel > 0) {
            const pCol =
              activeTf === 'ssj4'
                ? '#e11d48'
                : activeTf === 'lssj_ikari2'
                  ? '#f43f5e'
                  : activeTf === 'ssj_ikari'
                    ? '#f59e0b'
                    : activeTf === 'lssj3'
                      ? '#fde047'
                      : this.pLssjActive || activeTf === 'lssj' || activeTf === 'lssj_fp' || activeTf === 'lssj2'
                        ? '#34d399'
                        : this.pKaiokenLevel > 0
                          ? '#ef4444'
                          : '#4ade80';
            const pulse = 1 + Math.sin(this.time * 18) * 0.14;
            ctx.save();
            ctx.translate(this.px, this.py - 10);
            ctx.globalAlpha = 0.24 + Math.sin(this.time * 14) * 0.08;
            ctx.fillStyle = pCol;
            ctx.beginPath();
            ctx.ellipse(0, 2, 18 * pulse, 28 * pulse, 0, 0, Math.PI * 2);
            ctx.fill();
            // Ground energy ring
            ctx.globalAlpha = 0.48;
            ctx.strokeStyle = activeTf === 'ssj4' || activeTf === 'ssj_ikari' ? '#fde047' : pCol;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(0, 12, 19 * pulse, 6.5 * pulse, 0, 0, Math.PI * 2);
            ctx.stroke();
            // Crackling lightning bolts for high forms
            if (activeTf === 'lssj2' || activeTf === 'lssj3' || activeTf === 'ssj_ikari' || activeTf === 'lssj_ikari2' || activeTf === 'ssj4') {
              ctx.globalAlpha = 0.78;
              ctx.strokeStyle = activeTf === 'ssj4' ? '#fef08a' : activeTf === 'lssj2' ? '#bbf7d0' : '#fef9c3';
              ctx.lineWidth = 1.6;
              const boltSeed = Math.floor(this.time * 14);
              for (let b = 0; b < 2; b++) {
                const ang = ((boltSeed * 1.7 + b * 3.1) % 6.28);
                const bx = Math.cos(ang) * 14;
                const by = Math.sin(ang) * 16 - 4;
                ctx.beginPath();
                ctx.moveTo(bx, by + 8);
                ctx.lineTo(bx + (b === 0 ? 5 : -5), by);
                ctx.lineTo(bx + (b === 0 ? -3 : 4), by - 9);
                ctx.stroke();
              }
            }
            ctx.restore();
          }

          ctx.save();
          ctx.translate(this.px, this.py);
          ctx.scale(this.pScaleX, this.pScaleY);
          if (this.pInvuln > 0 && Math.floor(this.time * 18) % 2 === 0 && !this.pBlocking && this.pDodgeTimer <= 0) {
            ctx.globalAlpha = 0.5;
          }
          drawCharacterSprite(ctx, this.getPlayerSpriteId(), 0, 0, this.pdir, this.pWalk, {
            attacking: this.pAttackTimer > 0 || this.pAnim === 'attack' || this.pAnim === 'blast',
            attackStep: this.pAttackStep,
            charging: this.pCharging || this.pAnim === 'charge' || this.pAnim === 'transform',
            hurtFlash: this.pHurtFlash > 0 || this.pAnim === 'hit',
            blocking: this.pBlocking,
            kneeling: this.pKneeling || this.pAnim === 'kneel',
            leaping: this.pAnim === 'leap',
            smiling: this.pAnim === 'smile',
            sitting: this.pAnim === 'sit',
            falling: this.pAnim === 'fall',
            ready: this.pAnim === 'ready',
            bowing: this.pAnim === 'bow',
            waving: this.pAnim === 'wave',
            running: this.pAnim === 'run',
            sleeping: this.pAnim === 'sleep',
            crying: this.pAnim === 'cry',
            scared: this.pAnim === 'scared',
            laughing: this.pAnim === 'laugh',
            tired: this.pAnim === 'tired',
            kaiokenLevel: this.pKaiokenLevel,
            lssj: this.pLssjActive,
            lssj2: this.pActiveTransform === 'lssj2',
            time: this.time,
          });
          ctx.restore();
          if (this.pEmote) {
            drawEmoteBubble(ctx, this.px, this.py, this.pEmote, this.time);
          }

          // Melee slash arc visual scaled to active form!
          if (this.pAttackTimer > 0 || this.pAnim === 'attack') {
            const dv = this.dirVector(this.pdir);
            const ang = Math.atan2(dv.y, dv.x);
            const slashColor =
              activeTf === 'ssj4'
                ? '#fb7185'
                : activeTf === 'lssj_ikari2' || activeTf === 'ssj_ikari'
                  ? '#facc15'
                  : activeTf === 'lssj3'
                    ? '#fef08a'
                    : this.pKaiokenLevel > 0
                      ? '#ef4444'
                      : this.pTransformed || this.pLssjActive
                        ? '#4ade80'
                        : this.pAttackStep === 3
                          ? '#fbbf24'
                          : '#e0f2fe';
            ctx.save();
            ctx.translate(this.px, this.py - 12);
            ctx.strokeStyle = slashColor;
            ctx.lineWidth = this.pAttackStep === 3 ? 5.5 : 3.5;
            ctx.beginPath();
            ctx.arc(0, 0, this.pAttackStep === 3 ? 30 : 23, ang - 0.98, ang + 0.98);
            ctx.stroke();
            ctx.restore();
          }
        },
      });
    }

    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) item.draw();

    // Foreground architectural details & lighting (chimney smoke, dome logos, antennas, arches, window glow)
    if (mapProps) {
      for (const prop of mapProps) {
        if (prop.layer === 'fg') drawWorldProp(ctx, prop, this.time);
      }
    }

    // Active energy beams (Tempest Blast)
    for (const b of this.beams) {
      const ratio = b.life / b.maxLife;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      const h = b.width * (0.7 + ratio * 0.4);
      ctx.fillStyle = b.color;
      ctx.globalAlpha = 0.85 * Math.min(1, ratio * 2);
      ctx.fillRect(0, -h / 2, b.length, h);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, -h * 0.24, b.length, h * 0.48);
      ctx.beginPath();
      ctx.arc(0, 0, h * 0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Active Beam Clash visual showdown (locked energy streams + electric collision orb)
    if (this.beamClash) {
      const c = this.beamClash;
      const pt = getBeamClashPoint(c);
      const pulse = 1 + Math.sin(this.time * 32) * 0.18 + c.lastPulseTimer * 1.4;
      const drawStream = (sx: number, sy: number, tx: number, ty: number, col: string) => {
        const ang = Math.atan2(ty - sy, tx - sx);
        const len = Math.hypot(tx - sx, ty - sy);
        const w = 22 * (0.9 + Math.sin(this.time * 28) * 0.15);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(ang);
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(0, -w / 2, len, w);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, -w * 0.28, len, w * 0.56);
        ctx.restore();
      };
      drawStream(c.playerX, c.playerY, pt.x, pt.y, c.playerColor);
      drawStream(c.bossX, c.bossY, pt.x, pt.y, c.bossColor);

      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 18 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 10 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const ang = this.time * 18 + (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(
          pt.x + Math.cos(ang + 0.2) * (24 * pulse),
          pt.y + Math.sin(ang - 0.2) * (24 * pulse)
        );
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // Cinematic cutscene effects (beams, falling Saiyan pods, impact star bursts)
    for (const fx of this.csEffects) {
      const ratio = Math.max(0, fx.life / fx.maxLife);
      if (fx.kind === 'beam') {
        const ang = Math.atan2(fx.ty - fx.y, fx.tx - fx.x);
        const len = Math.hypot(fx.tx - fx.x, fx.ty - fx.y);
        const w = 18 * (0.55 + ratio * 0.65);
        ctx.save();
        ctx.translate(fx.x, fx.y);
        ctx.rotate(ang);
        ctx.globalAlpha = Math.min(1, ratio * 2);
        ctx.fillStyle = fx.color;
        ctx.fillRect(0, -w / 2, len, w);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, -w * 0.25, len, w * 0.5);
        ctx.beginPath();
        ctx.arc(len, 0, w * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = fx.color;
        ctx.fill();
        ctx.restore();
      } else if (fx.kind === 'pod_land') {
        const prog = 1 - ratio;
        ctx.save();
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 10 * ratio;
        ctx.globalAlpha = ratio;
        ctx.beginPath();
        ctx.moveTo(fx.x - 160 * (1 - prog * 0.4), fx.y - 220 * (1 - prog * 0.4));
        ctx.lineTo(fx.x, fx.y);
        ctx.stroke();
        ctx.strokeStyle = '#d6b48c';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, 14 + prog * 95, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (fx.kind === 'impact') {
        const prog = 1 - ratio;
        ctx.save();
        ctx.translate(fx.x, fx.y);
        ctx.globalAlpha = ratio;
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 8 + prog * 46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        for (let k = 0; k < 4; k++) {
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-16 * (0.5 + prog), -2, 32 * (0.5 + prog), 4);
        }
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    // Projectiles
    for (const p of this.projectiles) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 1.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.coreColor;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 0.62, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pooled particles
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x - p.size / 2), Math.round(p.y - p.size / 2), p.size, p.size);
    }
    ctx.globalAlpha = 1;

    // Ambient environmental flakes
    if (this.map.ambient !== 'none') {
      const col =
        this.map.ambient === 'petals' ? '#fbcfe8' : this.map.ambient === 'embers' ? '#fb923c' : this.map.ambient === 'dust' ? '#fde68a' : '#86efac';
      ctx.fillStyle = col;
      for (const f of this.ambient) {
        ctx.globalAlpha = f.alpha;
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
      }
      ctx.globalAlpha = 1;
    }

    // Floating combat numbers
    for (const f of this.floats) {
      ctx.globalAlpha = Math.min(1, (f.life / f.maxLife) * 1.5);
      ctx.font = f.big ? '800 13px "Barlow Condensed", sans-serif' : '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(10,14,24,0.9)';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
    // Subtle directional objective indicator (never spoils secrets outside tracked quest)
    if (!this.activeCutscene && this.dialogueQueue.length === 0 && this.screen === 'playing') {
      const targetPos = this.getTrackedObjectiveWorldTarget();
      if (targetPos) {
        const dx = targetPos.x - this.px;
        const dy = targetPos.y - this.py;
        const dist = Math.hypot(dx, dy);
        if (dist > 64) {
          const ang = Math.atan2(dy, dx);
          const orbit = 32;
          const ax = this.px + Math.cos(ang) * orbit;
          const ay = this.py - 8 + Math.sin(ang) * orbit;
          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(ang);
          ctx.globalAlpha = 0.72 + Math.sin(this.time * 5) * 0.2;
          ctx.fillStyle = targetPos.color;
          ctx.strokeStyle = 'rgba(9, 13, 22, 0.9)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(6, 0);
          ctx.lineTo(-4, -4);
          ctx.lineTo(-2, 0);
          ctx.lineTo(-4, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // Animated descending Saiyan pod crash in world space
    if (this.csPodCrash) {
      const pc = this.csPodCrash;
      const prog = Math.min(1, pc.elapsed / Math.max(0.2, pc.dur));
      ctx.save();
      if (prog < 0.58) {
        const dp = prog / 0.58;
        const pxCur = pc.x - 210 * (1 - dp);
        const pyCur = pc.y - 290 * (1 - dp);
        // Blazing atmospheric re-entry trail
        const grad = ctx.createLinearGradient(pxCur - 70, pyCur - 96, pxCur, pyCur);
        grad.addColorStop(0, 'rgba(249, 115, 22, 0)');
        grad.addColorStop(0.55, 'rgba(249, 115, 22, 0.72)');
        grad.addColorStop(1, '#fef08a');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 14 * (0.7 + dp * 0.5);
        ctx.beginPath();
        ctx.moveTo(pxCur - 75, pyCur - 102);
        ctx.lineTo(pxCur, pyCur);
        ctx.stroke();
        // Tumbling silver pod hull
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(pxCur, pyCur, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(pxCur, pyCur, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(pxCur + 3, pyCur + 2, 5, 0, Math.PI * 2);
        ctx.fill();
        // Flickering illumination halo on forest below
        const light = ctx.createRadialGradient(pxCur, pyCur, 8, pxCur, pyCur, 110);
        light.addColorStop(0, 'rgba(254, 240, 138, 0.42)');
        light.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = light;
        ctx.beginPath();
        ctx.arc(pxCur, pyCur, 110, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const ep = (prog - 0.58) / 0.42;
        const r = 18 + ep * 115;
        ctx.globalAlpha = Math.max(0, 1 - ep);
        const blast = ctx.createRadialGradient(pc.x, pc.y, 4, pc.x, pc.y, r);
        blast.addColorStop(0, '#fffbeb');
        blast.addColorStop(0.35, 'rgba(251, 146, 60, 0.85)');
        blast.addColorStop(1, 'rgba(234, 88, 12, 0)');
        ctx.fillStyle = blast;
        ctx.beginPath();
        ctx.arc(pc.x, pc.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 4 * (1 - ep);
        ctx.beginPath();
        ctx.ellipse(pc.x, pc.y, r * 1.15, r * 0.52, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();

    // Atmospheric time-of-day tint (cutscene override takes priority smoothly)
    if (this.csTint.alpha > 0.01 && this.csTint.kind !== 'none') {
      const a = this.csTint.alpha;
      if (this.csTint.kind === 'night') {
        ctx.fillStyle = `rgba(10, 20, 48, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
        // Subtle moonlight shaft from top-right
        const mGrad = ctx.createRadialGradient(this.viewW * 0.78, this.viewH * 0.12, 20, this.viewW * 0.78, this.viewH * 0.12, this.viewW * 0.55);
        mGrad.addColorStop(0, `rgba(186, 230, 253, ${a * 0.34})`);
        mGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
        ctx.fillStyle = mGrad;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'warm_indoor') {
        ctx.fillStyle = `rgba(120, 53, 15, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
        const wGrad = ctx.createRadialGradient(this.viewW * 0.5, this.viewH * 0.45, 40, this.viewW * 0.5, this.viewH * 0.45, this.viewW * 0.65);
        wGrad.addColorStop(0, `rgba(254, 240, 138, ${a * 0.45})`);
        wGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = wGrad;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'dawn') {
        ctx.fillStyle = `rgba(251, 191, 36, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'dusk') {
        ctx.fillStyle = `rgba(234, 88, 12, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'storm') {
        ctx.fillStyle = `rgba(15, 23, 42, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'namek_day') {
        ctx.fillStyle = `rgba(16, 185, 129, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'namek_storm') {
        ctx.fillStyle = `rgba(2, 44, 34, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'otherworld') {
        ctx.fillStyle = `rgba(253, 224, 71, ${a * 0.55})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
        const og = ctx.createRadialGradient(this.viewW * 0.5, this.viewH * 0.1, 20, this.viewW * 0.5, this.viewH * 0.1, this.viewW * 0.65);
        og.addColorStop(0, `rgba(244, 114, 182, ${a * 0.3})`);
        og.addColorStop(1, 'rgba(244, 114, 182, 0)');
        ctx.fillStyle = og;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'space') {
        ctx.fillStyle = `rgba(3, 7, 24, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      } else if (this.csTint.kind === 'crimson') {
        ctx.fillStyle = `rgba(153, 27, 27, ${a})`;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
      }
    } else if (this.map.timeTint === 'dawn') {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.08)';
      ctx.fillRect(0, 0, this.viewW, this.viewH);
    } else if (this.map.timeTint === 'dusk') {
      ctx.fillStyle = 'rgba(234, 88, 12, 0.12)';
      ctx.fillRect(0, 0, this.viewW, this.viewH);
    }

    // Full-frame animated pixel-art sky/season cutscene inserts
    if (this.csSkyCut) {
      this.renderSkyCut(ctx, this.csSkyCut.kind, this.csSkyCut.elapsed / Math.max(0.2, this.csSkyCut.dur));
    }

    // Flash / Map Transition / Cutscene fade
    if (this.flashAlpha > 0.01) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.globalAlpha = 1;
    }
    if (this.csFadeAlpha > 0.01) {
      ctx.fillStyle = this.csFadeColor;
      ctx.globalAlpha = Math.min(1, this.csFadeAlpha);
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.globalAlpha = 1;
    }
    if (this.transitionAlpha > 0.01) {
      ctx.fillStyle = '#090d16';
      ctx.globalAlpha = this.transitionAlpha;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.globalAlpha = 1;
    }
  }

  private renderSkyCut(
    ctx: CanvasRenderingContext2D,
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
      | 'reborn_epilogue_sky',
    p: number
  ) {
    const w = this.viewW;
    const h = this.viewH;
    const t = this.time;
    ctx.save();

    if (kind === 'night_sky_pod') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#040817');
      grad.addColorStop(0.6, '#0d1d42');
      grad.addColorStop(1, '#1a2f4a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Twinkling stars
      for (let i = 0; i < 65; i++) {
        const sx = ((i * 197) % w);
        const sy = ((i * 113) % (h * 0.72));
        const twinkle = 0.4 + Math.sin(t * 3 + i) * 0.4;
        ctx.fillStyle = `rgba(241, 245, 249, ${twinkle})`;
        ctx.fillRect(sx, sy, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2);
      }
      // Full moon illuminating clouds
      const mx = w * 0.76;
      const my = h * 0.24;
      const mg = ctx.createRadialGradient(mx, my, 12, mx, my, 160);
      mg.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
      mg.addColorStop(0.35, 'rgba(186, 230, 253, 0.28)');
      mg.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, 160, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.arc(mx, my, 42, 0, Math.PI * 2);
      ctx.fill();

      // Silhouetted bamboo forest horizon at bottom
      ctx.fillStyle = '#07111e';
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 28) {
        const hh = h * 0.74 + Math.sin(x * 0.04) * 18 + ((x * 7) % 15);
        ctx.lineTo(x, hh);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Damaged Saiyan space pod streaking diagonally across the night sky!
      const px0 = w * (0.08 + p * 0.72);
      const py0 = h * (0.08 + p * 0.68) + Math.sin(t * 28) * 3;
      const trail = ctx.createLinearGradient(px0 - 220, py0 - 160, px0, py0);
      trail.addColorStop(0, 'rgba(249, 115, 22, 0)');
      trail.addColorStop(0.6, 'rgba(249, 115, 22, 0.65)');
      trail.addColorStop(1, '#fef08a');
      ctx.strokeStyle = trail;
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(px0 - 220, py0 - 160);
      ctx.lineTo(px0, py0);
      ctx.stroke();

      // Sparks shedding from damaged hull
      for (let i = 0; i < 10; i++) {
        const sp = ((t * 6 + i * 0.1) % 1);
        ctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#ef4444';
        ctx.fillRect(px0 - sp * 110 + Math.sin(i * 5) * 14, py0 - sp * 80 + Math.cos(i * 4) * 12, 4, 4);
      }
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(px0, py0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(px0, py0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(px0 + 4, py0 + 2, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'moonlight_crater') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#071226');
      grad.addColorStop(1, '#1f2937');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.66, 20, w * 0.5, h * 0.66, 220);
      glow.addColorStop(0, 'rgba(251, 146, 60, 0.45)');
      glow.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    } else if (kind === 'space_launch') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#020617');
      grad.addColorStop(0.55, '#0f2942');
      grad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      const sx = w * 0.5;
      const sy = h * (0.85 - p * 0.72);
      const exhaust = ctx.createLinearGradient(sx, sy, sx, sy + 180);
      exhaust.addColorStop(0, '#fef08a');
      exhaust.addColorStop(0.5, '#f97316');
      exhaust.addColorStop(1, 'rgba(249,115,22,0)');
      ctx.fillStyle = exhaust;
      ctx.fillRect(sx - 18, sy, 36, 180);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(sx, sy, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(sx - 12, sy - 6, 24, 10);
      ctx.font = '800 28px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fillText('PARTIDA PARA NAMEKUSEI', w * 0.5, h * 0.14);
    } else if (kind === 'space_voyage') {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 80; i++) {
        const sx = (w - ((i * 137 + t * (90 + (i % 4) * 55)) % (w + 60))) + 30;
        const sy = (i * 89) % h;
        ctx.fillStyle = i % 3 === 0 ? '#bae6fd' : '#f8fafc';
        ctx.fillRect(sx, sy, 6 + (i % 3) * 4, 2);
      }
      const shipX = w * (0.28 + p * 0.42);
      const shipY = h * 0.5 + Math.sin(t * 2.5) * 10;
      ctx.fillStyle = '#f97316';
      ctx.fillRect(shipX - 58, shipY - 8, 42, 16);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(shipX, shipY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(shipX - 8, shipY - 22, 16, 44);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(shipX + 10, shipY - 4, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'namek_orbit') {
      ctx.fillStyle = '#030816';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 55; i++) {
        ctx.fillStyle = 'rgba(241,245,249,0.75)';
        ctx.fillRect((i * 163) % w, (i * 97) % h, 2, 2);
      }
      const pr = Math.min(w, h) * 0.28;
      const g = ctx.createRadialGradient(w * 0.52 - pr * 0.3, h * 0.5 - pr * 0.25, 10, w * 0.52, h * 0.5, pr);
      g.addColorStop(0, '#6ee7b7');
      g.addColorStop(0.65, '#059669');
      g.addColorStop(1, '#064e3b');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(w * 0.52, h * 0.5, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '800 30px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#a7f3d0';
      ctx.fillText('PLANETA NAMEKUSEI', w * 0.5, h * 0.16);
    } else if (kind === 'namek_explosion') {
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * (0.25 + p * 0.7));
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.3, '#fef08a');
      grad.addColorStop(0.6, '#f97316');
      grad.addColorStop(0.85, '#dc2626');
      grad.addColorStop(1, '#090d16');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (kind === 'porunga_sky' || kind === 'shenron_sky') {
      const isPorunga = kind === 'porunga_sky';
      ctx.fillStyle = isPorunga ? '#041f1a' : '#08170e';
      ctx.fillRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.52, 20, w * 0.5, h * 0.52, w * 0.42);
      glow.addColorStop(0, 'rgba(253, 224, 71, 0.75)');
      glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = isPorunga ? '#10b981' : '#22c55e';
      ctx.lineWidth = isPorunga ? 44 : 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.25, h * 0.88);
      ctx.bezierCurveTo(w * 0.12, h * 0.55, w * 0.88, h * 0.55, w * 0.5, h * 0.26);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(w * 0.46, h * 0.24, 7, 0, Math.PI * 2);
      ctx.arc(w * 0.54, h * 0.24, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '800 30px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.fillText(isPorunga ? 'PORUNGA, O DRAGÃO DE NAMEK' : 'SHENLONG', w * 0.5, h * 0.12);
    } else if (kind === 'otherworld_snake_way') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#be185d');
      grad.addColorStop(0.5, '#f59e0b');
      grad.addColorStop(1, '#fef08a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.72);
      ctx.bezierCurveTo(w * 0.3, h * 0.48, w * 0.7, h * 0.82, w, h * 0.52);
      ctx.stroke();
      ctx.font = '800 28px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(15,23,42,0.85)';
      ctx.fillText('CAMINHO DA SERPENTE · OUTRO MUNDO', w * 0.5, h * 0.18);
    } else if (kind === 'lssj_aura_sky') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#022c22');
      grad.addColorStop(0.5, '#10b981');
      grad.addColorStop(1, '#fef08a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 14; i++) {
        const bx = ((i * 97 + t * 180) % w);
        ctx.strokeStyle = i % 2 === 0 ? '#a7f3d0' : '#fef08a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + Math.sin(t * 25 + i) * 32, h * 0.45);
        ctx.lineTo(bx - Math.cos(t * 22 + i) * 26, h);
        ctx.stroke();
      }
      ctx.font = '800 34px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('O LENDÁRIO SUPER SAIYAJIN DESPERTOU', w * 0.5, h * 0.5);
    } else if (kind === 'sunset_memorial') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(0.5, '#be123c');
      grad.addColorStop(1, '#fbbf24');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.62, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, h * 0.68, w, h * 0.32);
      ctx.fillStyle = '#475569';
      ctx.fillRect(w * 0.5 - 16, h * 0.55, 32, 46);
    } else if (kind === 'dawn_couple') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.55, '#fda4af');
      grad.addColorStop(1, '#fef08a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.66, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, h * 0.72, w, h * 0.28);
      ctx.beginPath();
      ctx.arc(w * 0.46, h * 0.61, 10, 0, Math.PI * 2);
      ctx.arc(w * 0.54, h * 0.62, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(w * 0.44, h * 0.64, 14, 28);
      ctx.fillRect(w * 0.52, h * 0.65, 13, 27);
      ctx.font = '800 30px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(15,23,42,0.8)';
      ctx.fillText('UM NOVO AMANHECER', w * 0.5, h * 0.2);
    } else if (kind === 'genkidama_sky') {
      // Monumental multi-stage Genkidama cinematic: world energy gather -> colossal orb -> plunge -> impact
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#020617');
      sky.addColorStop(0.42, '#064e3b');
      sky.addColorStop(0.75, '#0f766e');
      sky.addColorStop(1, '#042f2e');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Namek alien sea and floating rock islands
      const horizonY = h * 0.74;
      ctx.fillStyle = '#0d9488';
      ctx.fillRect(0, horizonY, w, h - horizonY);
      ctx.fillStyle = '#064e3b';
      for (let i = 0; i < 6; i++) {
        const ix = (i * 0.19 + 0.05) * w;
        const iw = 60 + (i % 3) * 34;
        ctx.beginPath();
        ctx.moveTo(ix - iw * 0.5, horizonY);
        ctx.lineTo(ix - iw * 0.18, horizonY - 36 - (i % 2) * 26);
        ctx.lineTo(ix + iw * 0.22, horizonY - 22 - (i % 3) * 18);
        ctx.lineTo(ix + iw * 0.5, horizonY);
        ctx.closePath();
        ctx.fill();
      }

      const gatherP = Math.min(1, p / 0.56);
      const launchP = p > 0.56 ? Math.min(1, (p - 0.56) / 0.26) : 0;
      const impactP = p > 0.82 ? Math.min(1, (p - 0.82) / 0.18) : 0;

      const shakeX = (launchP > 0 || impactP > 0) ? Math.sin(t * 72) * (impactP > 0 ? 7 : 3) : Math.sin(t * 36) * gatherP * 1.5;
      const shakeY = (launchP > 0 || impactP > 0) ? Math.cos(t * 64) * (impactP > 0 ? 6 : 2.5) : 0;
      ctx.translate(shakeX, shakeY);

      const gokuX = w * 0.26;
      const gokuY = h * 0.66;
      const friezaX = w * 0.76;
      const friezaY = h * 0.7;

      const orbStartX = gokuX;
      const orbStartY = h * 0.34;
      const orbX = orbStartX + (friezaX - orbStartX) * (launchP * launchP);
      const orbY = orbStartY + (friezaY - 24 - orbStartY) * (launchP * launchP);
      const orbR = Math.min(w, h) * (0.04 + gatherP * 0.17 + impactP * 0.28);

      // Rising sky energy motes streaming from seas/horizon into the Spirit Bomb
      for (let i = 0; i < 42; i++) {
        const seed = i * 37.3;
        const cycle = (t * (0.9 + (i % 4) * 0.18) + (i * 0.07)) % 1;
        const sx = ((seed * 19.7) % w);
        const sy = h * (0.95 - (i % 3) * 0.08);
        const mx = sx + (orbX - sx) * cycle;
        const my = sy + (orbY - sy) * cycle - Math.sin(cycle * Math.PI) * 28;
        ctx.strokeStyle = i % 2 === 0 ? `rgba(186,230,253,${0.25 + cycle * 0.5})` : `rgba(254,249,195,${0.2 + cycle * 0.45})`;
        ctx.lineWidth = i % 3 === 0 ? 2.6 : 1.5;
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(mx + (orbX - mx) * 0.08, my + (orbY - my) * 0.08);
        ctx.stroke();
      }

      // Draw Goku (raising arms) & battered Frieza on the right
      ctx.save();
      ctx.translate(gokuX, gokuY);
      ctx.scale(2.1, 2.1);
      drawCharacterSprite(ctx, 'goku', 0, 0, 'right', 0, { charging: true, time: t });
      ctx.restore();

      ctx.save();
      ctx.translate(friezaX, friezaY);
      ctx.scale(2.05, 2.05);
      drawCharacterSprite(ctx, impactP > 0 ? 'frieza_wounded' : 'frieza_final', 0, 0, 'left', 0, { hurtFlash: impactP > 0.1, time: t });
      ctx.restore();

      // Concentric halo glow + pulsing Spirit Bomb core
      const glow = ctx.createRadialGradient(orbX, orbY, orbR * 0.12, orbX, orbY, orbR * 1.9);
      glow.addColorStop(0, '#ffffff');
      glow.addColorStop(0.32, '#e0f2fe');
      glow.addColorStop(0.58, 'rgba(56,189,248,0.85)');
      glow.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(orbX, orbY, orbR * 1.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(orbX, orbY, orbR * (0.94 + Math.sin(t * 22) * 0.05), 0, Math.PI * 2);
      ctx.fill();

      // Orbiting energy rings & electric arcs
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(orbX, orbY, orbR * 1.25, orbR * 0.34, t * 2.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(orbX, orbY, orbR * 1.18, orbR * 0.28, -t * 1.8, 0, Math.PI * 2);
      ctx.stroke();

      if (impactP > 0) {
        ctx.fillStyle = `rgba(255,255,255,${impactP * 0.72})`;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.font = '800 32px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(224,242,254,0.95)';
      ctx.fillText(impactP > 0.15 ? 'IMPACTO TOTAL!' : launchP > 0 ? 'VAI!! GENKIDAMA!!' : 'GENKIDAMA · ENERGIA DE NAMEKUSEI', w * 0.5, h * 0.14);
    } else if (kind === 'tempest_blast_sky') {
      // Dramatic Tempest Blast 100% composition with Liam LSSJ FP sprite & vortex spiral beam
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#022c22');
      grad.addColorStop(0.55, '#065f46');
      grad.addColorStop(1, '#14532d');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Anime speed lines
      ctx.strokeStyle = 'rgba(167,243,208,0.22)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 24; i++) {
        const sy = (i / 24) * h + Math.sin(t * 14 + i) * 4;
        const sx = (w - ((t * 950 + i * 113) % (w + 180)));
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 130, sy);
        ctx.stroke();
      }

      const fireP = Math.min(1, p / 0.25);
      const beamLen = w * 0.85 * Math.min(1, p * 1.9);
      const beamY = h * 0.54;
      const shakeY = Math.sin(t * 62) * 3.5 * fireP;
      ctx.translate(0, shakeY);

      // Liam LSSJ FP charging & firing sprite
      const liamX = w * 0.16;
      const auraR = 54 + Math.sin(t * 28) * 8;
      const aura = ctx.createRadialGradient(liamX, beamY - 6, 8, liamX, beamY - 6, auraR);
      aura.addColorStop(0, 'rgba(254,249,195,0.9)');
      aura.addColorStop(0.5, 'rgba(52,211,153,0.6)');
      aura.addColorStop(1, 'rgba(52,211,153,0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(liamX, beamY - 6, auraR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(liamX, beamY + 18);
      ctx.scale(2.25, 2.25);
      drawCharacterSprite(ctx, 'liam_lssj_fp', 0, 0, 'right', 0, { charging: true, attacking: fireP > 0.3, time: t });
      ctx.restore();

      // Cell target silhouette on right
      ctx.save();
      ctx.translate(w * 0.86, beamY + 18);
      ctx.scale(2.25, 2.25);
      drawCharacterSprite(ctx, 'cell_perfect', 0, 0, 'left', 0, { hurtFlash: beamLen > w * 0.62, time: t });
      ctx.restore();

      // Vortex beam body (tapered outer glow + spiral ribbons + hot white core)
      const originX = liamX + 34;
      const coreH = h * (0.09 + Math.sin(t * 32) * 0.018);
      const beamGlow = ctx.createLinearGradient(0, beamY - coreH * 1.9, 0, beamY + coreH * 1.9);
      beamGlow.addColorStop(0, 'rgba(52,211,153,0)');
      beamGlow.addColorStop(0.28, 'rgba(52,211,153,0.85)');
      beamGlow.addColorStop(0.5, '#fef9c3');
      beamGlow.addColorStop(0.72, 'rgba(52,211,153,0.85)');
      beamGlow.addColorStop(1, 'rgba(52,211,153,0)');
      ctx.fillStyle = beamGlow;
      ctx.beginPath();
      ctx.ellipse(originX + beamLen * 0.5, beamY, beamLen * 0.52, coreH * 1.65, 0, 0, Math.PI * 2);
      ctx.fill();

      // Spiraling plasma ribbon waves
      ctx.strokeStyle = '#a7f3d0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 0; x <= beamLen; x += 12) {
        const yOff = Math.sin(x * 0.045 - t * 28) * coreH * 0.72;
        if (x === 0) ctx.moveTo(originX + x, beamY + yOff);
        else ctx.lineTo(originX + x, beamY + yOff);
      }
      ctx.stroke();

      ctx.fillStyle = '#ecfdf5';
      ctx.beginPath();
      ctx.ellipse(originX + beamLen * 0.5, beamY, beamLen * 0.48, coreH * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();

      // Shockwave rings near muzzle
      for (let i = 0; i < 3; i++) {
        const rx = originX + 24 + ((t * 280 + i * 60) % 160);
        ctx.strokeStyle = 'rgba(254,249,195,0.7)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(rx, beamY, 10, coreH * 1.35, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.font = '800 32px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef9c3';
      ctx.fillText('TEMPEST BLAST 100%', w * 0.5, h * 0.14);
    } else if (kind === 'trio_kamehameha_sky') {
      // Monumental Multi-Character Kamehameha Trio composition:
      // 3 live sprites (Gohan, Abel LSSJ2, Hana) + ethereal spirits of Goku SSJ & Liam LSSJ +
      // 3 distinct converging energy streams merging into 1 massive spiraling core beam!
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#020617');
      grad.addColorStop(0.45, '#0c4a6e');
      grad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Dramatic diagonal speed lines
      ctx.strokeStyle = 'rgba(186,230,253,0.22)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 28; i++) {
        const sy = (i / 28) * h;
        const sx = w - ((t * 1050 + i * 97) % (w + 220));
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 160, sy);
        ctx.stroke();
      }

      const chargeP = Math.min(1, p / 0.28);
      const mergeP = p > 0.24 ? Math.min(1, (p - 0.24) / 0.22) : 0;
      const blastP = p > 0.36 ? Math.min(1, (p - 0.36) / 0.44) : 0;
      const shake = (mergeP > 0 ? 2.5 : 1) + (blastP > 0 ? 4.5 : 0);
      ctx.translate(Math.sin(t * 68) * shake, Math.cos(t * 59) * shake * 0.8);

      // Glowing ethereal spirit silhouettes of Goku SSJ & Liam LSSJ behind the trio
      ctx.save();
      ctx.globalAlpha = 0.28 + Math.sin(t * 8) * 0.06;
      ctx.translate(w * 0.09, h * 0.42);
      ctx.scale(2.1, 2.1);
      drawCharacterSprite(ctx, 'goku_ssj', 0, 0, 'right', 0, { charging: true, time: t });
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.32 + Math.cos(t * 7) * 0.06;
      ctx.translate(w * 0.09, h * 0.72);
      ctx.scale(2.15, 2.15);
      drawCharacterSprite(ctx, 'liam_lssj', 0, 0, 'right', 0, { charging: true, time: t });
      ctx.restore();

      const trio = [
        { char: 'gohan' as const, x: w * 0.19, y: h * 0.33, col: '#facc15', glow: '#fef08a', scale: 1.75 },
        { char: 'abel_lssj2' as const, x: w * 0.22, y: h * 0.56, col: '#38bdf8', glow: '#a7f3d0', scale: 2.05 },
        { char: 'hana' as const, x: w * 0.19, y: h * 0.79, col: '#4ade80', glow: '#bbf7d0', scale: 1.85 },
      ];

      const mergeX = w * 0.43;
      const mergeY = h * 0.55;

      // Draw each warrior with blazing aura & individual charging orb
      for (const hObj of trio) {
        const auraR = 38 + chargeP * 22 + Math.sin(t * 25) * 6;
        const ag = ctx.createRadialGradient(hObj.x, hObj.y - 16, 4, hObj.x, hObj.y - 16, auraR);
        ag.addColorStop(0, '#ffffff');
        ag.addColorStop(0.45, hObj.col);
        ag.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(hObj.x, hObj.y - 16, auraR, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(hObj.x, hObj.y);
        ctx.scale(hObj.scale, hObj.scale);
        drawCharacterSprite(ctx, hObj.char, 0, 0, 'right', 0, { charging: true, attacking: blastP > 0, time: t });
        ctx.restore();

        // Converging individual energy stream from hero hands to convergence core
        const mx = hObj.x + 28;
        const my = hObj.y - 14;
        const streamEndX = mx + (mergeX - mx) * Math.max(chargeP * 0.75, mergeP);
        const streamEndY = my + (mergeY - my) * Math.max(chargeP * 0.75, mergeP);
        ctx.strokeStyle = hObj.col;
        ctx.lineWidth = 14 + Math.sin(t * 32) * 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.quadraticCurveTo((mx + streamEndX) * 0.5, my + (mergeY - my) * 0.2, streamEndX, streamEndY);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.quadraticCurveTo((mx + streamEndX) * 0.5, my + (mergeY - my) * 0.2, streamEndX, streamEndY);
        ctx.stroke();

        ctx.fillStyle = hObj.glow;
        ctx.beginPath();
        ctx.arc(mx, my, 8 + chargeP * 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Convergence fusion node + massive combined Kamehameha beam
      const nodeR = 26 + mergeP * 28 + Math.sin(t * 36) * 5;
      const ng = ctx.createRadialGradient(mergeX, mergeY, 6, mergeX, mergeY, nodeR * 1.9);
      ng.addColorStop(0, '#ffffff');
      ng.addColorStop(0.35, '#bae6fd');
      ng.addColorStop(0.7, 'rgba(56,189,248,0.8)');
      ng.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(mergeX, mergeY, nodeR * 1.9, 0, Math.PI * 2);
      ctx.fill();

      if (blastP > 0) {
        const beamW = (w - mergeX + 60) * Math.min(1, blastP * 1.55);
        const beamH = h * (0.14 + Math.sin(t * 30) * 0.025);
        const bg = ctx.createLinearGradient(0, mergeY - beamH * 1.8, 0, mergeY + beamH * 1.8);
        bg.addColorStop(0, 'rgba(56,189,248,0)');
        bg.addColorStop(0.24, 'rgba(56,189,248,0.92)');
        bg.addColorStop(0.5, '#ffffff');
        bg.addColorStop(0.76, 'rgba(74,222,128,0.85)');
        bg.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = bg;
        ctx.fillRect(mergeX - 6, mergeY - beamH * 1.8, beamW, beamH * 3.6);

        // Two intertwined plasma spirals inside the combined beam
        for (const phaseOff of [0, Math.PI]) {
          ctx.strokeStyle = phaseOff === 0 ? '#fef08a' : '#86efac';
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          for (let bx = 0; bx <= beamW; bx += 14) {
            const by = Math.sin(bx * 0.04 - t * 32 + phaseOff) * beamH * 0.72;
            if (bx === 0) ctx.moveTo(mergeX + bx, mergeY + by);
            else ctx.lineTo(mergeX + bx, mergeY + by);
          }
          ctx.stroke();
        }

        // Expanding concentric shockwave rings along beam
        for (let i = 0; i < 4; i++) {
          const rx = mergeX + 18 + ((t * 360 + i * 85) % Math.max(120, beamW));
          ctx.strokeStyle = 'rgba(255,255,255,0.78)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(rx, mergeY, 12, beamH * 1.45, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Super Cell bracing silhouette on far right
      ctx.save();
      ctx.translate(w * 0.9, mergeY + 26);
      ctx.scale(2.2, 2.2);
      drawCharacterSprite(ctx, 'cell_perfect', 0, 0, 'left', 0, { hurtFlash: blastP > 0.25, time: t });
      ctx.restore();

      ctx.font = '800 32px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(224,242,254,0.96)';
      ctx.fillText('KAMEHAMEHA TRIO · ABEL · GOHAN · HANA', w * 0.5, h * 0.12);
    } else if (kind === 'mecha_arrival_sky' || kind === 'cell_games_sky' || kind === 'liam_sacrifice_sky' || kind === 'family_dawn_sky') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      if (kind === 'mecha_arrival_sky') {
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(0.55, '#4c1d95');
        grad.addColorStop(1, '#1e293b');
      } else if (kind === 'liam_sacrifice_sky') {
        grad.addColorStop(0, '#1e1b4b');
        grad.addColorStop(0.55, '#be123c');
        grad.addColorStop(1, '#fde047');
      } else if (kind === 'family_dawn_sky') {
        grad.addColorStop(0, '#38bdf8');
        grad.addColorStop(0.52, '#fbcfe8');
        grad.addColorStop(1, '#fef9c3');
      } else {
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(0.55, '#14532d');
        grad.addColorStop(1, '#334155');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (kind === 'liam_sacrifice_sky') {
        // Ascending golden column + shockwave rings + floating farewell embers
        const cx = w * 0.5;
        const cy = h * (0.58 - p * 0.08);
        const colW = 28 + p * 180;
        const lg = ctx.createLinearGradient(cx - colW, 0, cx + colW, 0);
        lg.addColorStop(0, 'rgba(254,240,138,0)');
        lg.addColorStop(0.5, `rgba(255,251,235,${0.55 + p * 0.35})`);
        lg.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = lg;
        ctx.fillRect(cx - colW, 0, colW * 2, h);

        for (let r = 0; r < 3; r++) {
          const rad = 28 + ((p * 260 + r * 64) % 240);
          ctx.strokeStyle = `rgba(254,249,195,${Math.max(0, 0.8 - rad / 260)})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(255,255,255,${Math.min(0.85, Math.max(0, (p - 0.55) * 1.9))})`;
        ctx.fillRect(0, 0, w, h);
      } else if (kind === 'family_dawn_sky') {
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.64, 62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        for (let i = 0; i < 4; i++) {
          const cx = ((i * 220 + t * 18) % (w + 180)) - 90;
          ctx.beginPath();
          ctx.ellipse(cx, h * (0.28 + (i % 2) * 0.14), 72, 18, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, h * 0.74, w, h * 0.26);
        for (let i = 0; i < 20; i++) {
          const px = ((i * 89 + t * 52) % (w + 30)) - 15;
          const py = ((i * 61 + t * 34) % (h * 0.8));
          ctx.fillStyle = '#fce7f3';
          ctx.fillRect(px, py, 6, 4);
        }
      } else {
        ctx.fillStyle = 'rgba(254,240,138,0.65)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.62, 42, 0, Math.PI * 2);
        ctx.fill();
      }

      const title =
        kind === 'mecha_arrival_sky'
          ? 'A NAVE DO IMPÉRIO'
          : kind === 'cell_games_sky'
            ? 'ARENA DOS JOGOS DE CELL'
            : kind === 'liam_sacrifice_sky'
              ? 'O ÚLTIMO ADEUS'
              : 'O LEGADO SAIYAJIN';
      ctx.font = '800 30px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillText(title, w * 0.5, h * 0.18);
    } else if (
      kind === 'reunion_kiss_sky' ||
      kind === 'lssj3_awaken_sky' ||
      kind === 'ssj_ikari_sky' ||
      kind === 'shine_break_sky' ||
      kind === 'liabel_fusion_sky' ||
      kind === 'genkidama_struggle_sky' ||
      kind === 'ssj4_daima_sky' ||
      kind === 'dragon_fist_sky' ||
      kind === 'reborn_epilogue_sky'
    ) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      if (kind === 'reunion_kiss_sky' || kind === 'reborn_epilogue_sky') {
        grad.addColorStop(0, kind === 'reborn_epilogue_sky' ? '#09090b' : '#312e81');
        grad.addColorStop(0.5, kind === 'reborn_epilogue_sky' ? '#7f1d1d' : '#f472b6');
        grad.addColorStop(1, '#fef08a');
      } else if (kind === 'lssj3_awaken_sky') {
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(0.5, '#15803d');
        grad.addColorStop(1, '#fde047');
      } else if (kind === 'ssj_ikari_sky' || kind === 'shine_break_sky') {
        grad.addColorStop(0, '#020617');
        grad.addColorStop(0.45, '#b45309');
        grad.addColorStop(1, '#fef08a');
      } else if (kind === 'liabel_fusion_sky') {
        grad.addColorStop(0, '#1e1b4b');
        grad.addColorStop(0.5, '#15803d');
        grad.addColorStop(1, '#dc2626');
      } else if (kind === 'genkidama_struggle_sky') {
        grad.addColorStop(0, '#0c4a6e');
        grad.addColorStop(0.55, '#0284c7');
        grad.addColorStop(1, '#1e1b4b');
      } else {
        grad.addColorStop(0, '#1c0505');
        grad.addColorStop(0.5, '#991b1b');
        grad.addColorStop(1, '#fbbf24');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Dynamic speedlines / aura burst
      const cx = w * 0.5;
      const cy = h * 0.56;
      const burstR = 46 + p * 185;
      const rad = ctx.createRadialGradient(cx, cy, 8, cx, cy, burstR);
      rad.addColorStop(0, 'rgba(255,255,255,0.92)');
      rad.addColorStop(
        0.45,
        kind === 'genkidama_struggle_sky'
          ? 'rgba(56,189,248,0.75)'
          : kind === 'lssj3_awaken_sky'
            ? 'rgba(74,222,128,0.75)'
            : kind === 'ssj_ikari_sky' || kind === 'shine_break_sky'
              ? 'rgba(250,204,21,0.78)'
              : 'rgba(239,68,68,0.75)'
      );
      rad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(cx, cy, burstR, 0, Math.PI * 2);
      ctx.fill();

      // Sprite centerpiece per sky cut
      ctx.save();
      if (kind === 'reunion_kiss_sky') {
        ctx.translate(cx - 28, cy + 36);
        ctx.scale(2.2, 2.2);
        drawCharacterSprite(ctx, 'liam', 0, 0, 'right', 0, { smiling: true, time: t });
        ctx.restore();
        ctx.save();
        ctx.translate(cx + 28, cy + 36);
        ctx.scale(2.2, 2.2);
        drawCharacterSprite(ctx, 'bulma', 0, 0, 'left', 0, { smiling: true, time: t });
      } else if (kind === 'lssj3_awaken_sky') {
        ctx.translate(cx, cy + 44);
        ctx.scale(2.8, 2.8);
        drawCharacterSprite(ctx, 'liam_lssj3', 0, 0, 'down', 0, { charging: true, lssj: true, lssj2: true, time: t });
      } else if (kind === 'ssj_ikari_sky' || kind === 'shine_break_sky') {
        ctx.translate(kind === 'shine_break_sky' ? w * 0.28 : cx, cy + 42);
        ctx.scale(2.6, 2.6);
        drawCharacterSprite(ctx, 'abel_ssj_ikari', 0, 0, kind === 'shine_break_sky' ? 'right' : 'down', 0, {
          charging: true,
          attacking: kind === 'shine_break_sky',
          lssj: true,
          time: t,
        });
      } else if (kind === 'liabel_fusion_sky') {
        ctx.translate(cx, cy + 46);
        ctx.scale(2.8, 2.8);
        drawCharacterSprite(ctx, 'liabel_lssj_ikari2', 0, 0, 'down', 0, { charging: true, lssj: true, lssj2: true, time: t });
      } else if (kind === 'genkidama_struggle_sky') {
        ctx.translate(cx, cy + 62);
        ctx.scale(2.4, 2.4);
        drawCharacterSprite(ctx, 'liam', 0, 0, 'up', 0, { charging: true, time: t });
      } else if (kind === 'ssj4_daima_sky') {
        ctx.translate(cx, cy + 48);
        ctx.scale(3.0, 3.0);
        drawCharacterSprite(ctx, 'liam_ssj4', 0, 0, 'down', 0, { charging: true, time: t });
      } else if (kind === 'dragon_fist_sky') {
        // Golden spiraling dragon trail behind SSJ4 Liam
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 10;
        ctx.beginPath();
        for (let sx = 0; sx < w * Math.min(1, p * 1.25); sx += 16) {
          const sy = cy + Math.sin(sx * 0.035 - t * 24) * 38;
          if (sx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.translate(w * (0.2 + p * 0.56), cy + 18);
        ctx.scale(2.6, 2.6);
        drawCharacterSprite(ctx, 'liam_ssj4', 0, 0, 'right', 0, { attacking: true, time: t });
      } else {
        ctx.translate(cx, cy + 48);
        ctx.scale(2.9, 2.9);
        drawCharacterSprite(ctx, 'liam_reborn', 0, 0, 'down', 0, { smiling: true, time: t });
      }
      ctx.restore();

      const labelMap: Record<string, string> = {
        reunion_kiss_sky: 'O REENCONTRO · LIAM & BULMA',
        lssj3_awaken_sky: 'LENDÁRIO SUPER SAIYAJIN 3',
        ssj_ikari_sky: 'ABEL · SUPER SAIYAJIN IKARI',
        shine_break_sky: 'SHINE BREAK CANNON!',
        liabel_fusion_sky: 'FUSÃO METAMORU · LIABEL',
        genkidama_struggle_sky: 'A GENKIDAMA DESVIADA!',
        ssj4_daima_sky: 'DESPERTAR · SUPER SAIYAJIN 4',
        dragon_fist_sky: 'GOLPE DO DRAGÃO!',
        reborn_epilogue_sky: 'O LENDÁRIO RENASCIDO · 「再生」',
      };
      ctx.font = '800 32px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef9c3';
      ctx.fillText(labelMap[kind] ?? '', w * 0.5, h * 0.14);
    } else {
      // Seasonal time-lapse montage window over Yoru's home!
      const isSpring = kind === 'home_seasons_spring';
      const isSummer = kind === 'home_seasons_summer';
      const isAutumn = kind === 'home_seasons_autumn';
      const topCol = isSpring ? '#f9a8d4' : isSummer ? '#38bdf8' : isAutumn ? '#f97316' : '#cbd5e1';
      const botCol = isSpring ? '#fef3c7' : isSummer ? '#bbf7d0' : isAutumn ? '#fef08a' : '#e0f2fe';
      const label = isSpring ? 'PRIMAVERA' : isSummer ? 'VERÃO' : isAutumn ? 'OUTONO' : 'INVERNO';
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, topCol);
      grad.addColorStop(1, botCol);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Floating seasonal elements
      const elemCol = isSpring ? '#fce7f3' : isSummer ? '#fef08a' : isAutumn ? '#ea580c' : '#ffffff';
      for (let i = 0; i < 42; i++) {
        const fx = ((i * 79 + t * (isAutumn ? 110 : 65)) % (w + 40)) - 20;
        const fy = ((i * 53 + t * (isSpring ? 45 : 70)) % (h + 40)) - 20;
        ctx.fillStyle = elemCol;
        ctx.fillRect(fx, fy, isSummer ? 5 : 8, isSummer ? 5 : 6);
      }

      // Cozy house roof silhouette
      ctx.fillStyle = '#3b2416';
      ctx.fillRect(w * 0.25, h * 0.66, w * 0.5, h * 0.34);
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath();
      ctx.moveTo(w * 0.18, h * 0.68);
      ctx.lineTo(w * 0.5, h * 0.42);
      ctx.lineTo(w * 0.82, h * 0.68);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(w * 0.43, h * 0.72, w * 0.14, h * 0.14);

      ctx.font = '800 32px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillText(label, w * 0.5, h * 0.26);
    }

    ctx.restore();
  }

  private getActiveQuestDef() {
    const flags = this.save.flags;
    if (this.save.trackedQuestId) {
      const tracked = QUESTS.find((q) => q.id === this.save.trackedQuestId);
      if (
        tracked &&
        (!tracked.visibleWhenFlag || flags[tracked.visibleWhenFlag]) &&
        !flags[tracked.completedWhenFlag]
      ) {
        return tracked;
      }
    }
    for (const q of QUESTS) {
      if (q.kind !== 'main') continue;
      if (q.visibleWhenFlag && !flags[q.visibleWhenFlag]) continue;
      if (!flags[q.completedWhenFlag]) {
        return q;
      }
    }
    return null;
  }

  private getTrackedObjectiveWorldTarget(): { x: number; y: number; color: string } | null {
    const q = this.getActiveQuestDef();
    if (!q) return null;
    const color = q.kind === 'main' ? '#fbbf24' : '#38bdf8';

    // Handle turn-in states for side quests
    if (q.id === 's_herbs' && (this.save.counters.herbs_gathered ?? 0) >= 3) {
      if (this.mapId === 'yoru_home') {
        const yoru = this.npcs.find((n) => n.id === 'yoru_home_npc');
        if (yoru) return { x: yoru.x, y: yoru.y, color: '#4ade80' };
      } else {
        const p = findNextPortalToMap(WORLD_MAPS, this.mapId, 'yoru_home');
        if (p) return { x: p.x * TILE_SIZE, y: p.y * TILE_SIZE, color: '#4ade80' };
      }
    }
    if (q.id === 's_radar' && (this.save.counters.coils_gathered ?? 0) >= 2) {
      if (this.mapId === 'west_city_outskirts') {
        const bulma = this.npcs.find((n) => n.id === 'bulma_wc');
        if (bulma) return { x: bulma.x, y: bulma.y, color: '#4ade80' };
      } else {
        const p = findNextPortalToMap(WORLD_MAPS, this.mapId, 'west_city_outskirts');
        if (p) return { x: p.x * TILE_SIZE, y: p.y * TILE_SIZE, color: '#4ade80' };
      }
    }
    if (q.id === 'm_prologue_spar' && !this.save.flags.dummy_defeated && this.mapId === 'yoru_home') {
      const dummy = this.enemies.find((e) => e.spawnId === 'dummy_yh_1' && e.state !== 'ko');
      if (dummy) return { x: dummy.x, y: dummy.y, color };
    }

    if (q.targetMap && q.targetMap !== this.mapId) {
      const portal = findNextPortalToMap(WORLD_MAPS, this.mapId, q.targetMap);
      if (portal) return { x: portal.x * TILE_SIZE, y: portal.y * TILE_SIZE, color };
      return null;
    }

    if (q.targetSpawnId) {
      const enemy = this.enemies.find((e) => e.spawnId === q.targetSpawnId && e.state !== 'ko');
      if (enemy) return { x: enemy.x, y: enemy.y, color: '#f87171' };
    }
    if (q.targetChestId && !this.save.openedChests.includes(q.targetChestId)) {
      const ch = this.map.chests.find((c) => c.id === q.targetChestId);
      if (ch) return { x: ch.x * TILE_SIZE + 16, y: ch.y * TILE_SIZE + 16, color };
    }
    if (q.progressKey === 'herbs_gathered') {
      const herb = this.destructibles.find((d) => !d.broken && d.dropType === 'herb');
      if (herb) return { x: herb.x, y: herb.y, color: '#4ade80' };
    }
    if (q.progressKey === 'coils_gathered') {
      const part = this.destructibles.find((d) => !d.broken && d.dropType === 'part');
      if (part) return { x: part.x, y: part.y, color: '#38bdf8' };
    }
    if (q.targetNpc) {
      const npc = this.npcs.find((n) => n.id === q.targetNpc && n.visible);
      if (npc) return { x: npc.x, y: npc.y, color };
    }
    return null;
  }

  private getActiveQuest(): {
    id: string | null;
    kind: 'main' | 'side';
    title: string;
    objective: string;
    nextStep: string | null;
    locationName: string | null;
    progress: { current: number; target: number } | null;
  } {
    const q = this.getActiveQuestDef();
    if (!q) {
      return {
        id: null,
        kind: 'main',
        title: 'Legado Concluído',
        objective: 'Explore segredos restantes ou inicie uma nova jornada.',
        nextStep: null,
        locationName: null,
        progress: null,
      };
    }

    let progress: { current: number; target: number } | null = null;
    if (q.progressKey && q.targetCount) {
      progress = {
        current: Math.min(this.save.counters[q.progressKey] ?? 0, q.targetCount),
        target: q.targetCount,
      };
    } else if (q.progressFlags && q.targetCount) {
      const doneCount = q.progressFlags.filter((f) => this.save.flags[f]).length;
      progress = {
        current: Math.min(doneCount, q.targetCount),
        target: q.targetCount,
      };
    }

    let objective = q.objective;
    let nextStep = q.nextStep ?? null;
    if (q.id === 's_herbs' && (this.save.counters.herbs_gathered ?? 0) >= 3) {
      objective = 'Volte até Yoru na Casa de Yoru para entregar as 3 ervas.';
      nextStep = 'Fale com Yoru ([E]) para concluir a missão.';
    } else if (q.id === 's_radar' && (this.save.counters.coils_gathered ?? 0) >= 2) {
      objective = 'Entregue as 2 Bobinas de Rastreador para Bulma na Cidade do Oeste.';
      nextStep = 'Fale com Bulma ([E]) perto do laboratório.';
    } else if (q.id === 'm_prologue_spar' && this.save.flags.dummy_defeated) {
      objective = 'Fale com Yoru no pátio da Casa de Yoru.';
      nextStep = 'Aproxime-se de Yoru e pressione [E].';
    } else if (q.id === 's_child_taro' && this.save.openedChests.includes('chest_taro_charm')) {
      objective = 'Devolva o Amuleto de Madeira para Taro perto da ponte.';
      nextStep = 'Fale com Taro ([E]) na Floresta de Bambu.';
    }

    return {
      id: q.id,
      kind: q.kind,
      title: q.title,
      objective,
      nextStep,
      locationName: q.locationName ?? null,
      progress,
    };
  }

  private emitHud() {
    const eff = this.getEffectiveStats();
    const activeBoss = this.enemies.find((e) => e.arch.isBoss && e.state !== 'ko');
    const q = this.getActiveQuest();
    const curLine = this.dialogueQueue[this.dialogueIdx];
    const eqSkill = SKILLS[this.save.equippedSpecial];

    const snap: HudSnapshot = {
      screen: this.screen,
      mapId: this.mapId,
      mapName: this.map.name,
      arc: this.save.arc,
      arcLabel: getArcLabel(this.save.arc),
      lifeStage: this.save.lifeStage,
      hp: Math.round(this.save.stats.hp),
      maxHp: eff.maxHp,
      ghostHp: Math.round(this.pGhostHp),
      ki: Math.round(this.save.stats.ki),
      maxKi: eff.maxKi,
      level: this.save.stats.level,
      xp: this.save.stats.xp,
      xpToNext: this.save.stats.xpToNext,
      powerLevel: computeDynamicPowerLevel(eff, this.save.stats.level, this.save.stats.powerLevelNarrative),
      zeni: this.save.stats.zeni,
      skillPoints: this.save.stats.skillPoints,
      transformed: this.pTransformed,
      ikariUnlocked: this.save.unlockedSkills.includes('ikari_form'),
      comboCount: this.pComboCounter,
      equippedSpecial: this.save.equippedSpecial,
      specialCooldown: this.pSpecialCooldown,
      specialMaxCooldown: eqSkill?.cooldown ?? 3,
      dodgeCooldown: this.pDodgeCooldown,
      blastCooldown: this.pBlastCooldown,
      unlockedSkills: [...this.save.unlockedSkills],
      activeQuestId: q.id,
      activeQuestKind: q.kind,
      activeQuestTitle: q.title,
      activeQuestObjective: q.objective,
      activeQuestNextStep: q.nextStep,
      activeQuestLocation: q.locationName,
      activeQuestProgress: q.progress,
      interactPrompt: this.getInteractPrompt(),
      areaBanner: this.areaBanner
        ? {
            title: this.areaBanner.title,
            subtitle: this.areaBanner.subtitle,
            alpha: Math.min(1, this.areaBanner.timer * 1.5, (this.areaBanner.maxTimer - this.areaBanner.timer + 0.35) * 2.5),
          }
        : null,
      boss: activeBoss
        ? {
            name: activeBoss.arch.name,
            hp: Math.round(activeBoss.hp),
            maxHp: activeBoss.maxHp,
            phaseMaxHp: activeBoss.maxHp,
            ghostHp: Math.round(activeBoss.ghostHp),
            phase: activeBoss.phase,
            phases: activeBoss.arch.phases ?? 1,
            powerLevel: activeBoss.arch.powerLevel,
          }
        : null,
      toast: this.toast?.text ?? null,
      dialogue: curLine
        ? {
            speaker: curLine.speaker,
            character: curLine.character,
            expression: curLine.expression ?? 'neutral',
            text: curLine.text.slice(0, this.dialogueCharIdx),
            fullText: curLine.text,
            useKeyPortrait: curLine.useKeyPortrait,
            choices: this.dialogueChoicesVisible ? curLine.choices : undefined,
            isCutscene: Boolean(this.activeCutscene),
          }
        : null,
      beamClash: this.beamClash
        ? {
            bossName: this.beamClash.bossName,
            playerSkillName: this.beamClash.playerSkillName,
            bossSkillName: this.beamClash.bossSkillName,
            progress: this.beamClash.progress,
            timeRemaining: this.beamClash.timeRemaining,
            maxTime: this.beamClash.maxTime,
            pressCount: this.beamClash.pressCount,
            outcome: this.beamClash.outcome,
          }
        : null,
      letterbox: Boolean(this.activeCutscene),
      shopOpen: this.shopOpen,
      travelOpen: this.travelOpen,
      muted: this.settings.muted,
      canTransform: this.save.unlockedSkills.includes('ikari_form') && this.save.stats.ki >= 25,
      isLowHp: this.save.stats.hp / eff.maxHp < 0.28,
      saveFlash: this.saveFlashTimer > 0,
      enemiesDefeated: this.save.counters.enemies_defeated ?? 0,
      collectiblesCount: this.save.collectibles.length,
      damageTaken: this.save.counters.damage_taken ?? 0,
      playTimeSec: Math.floor(this.save.playTimeSec),
      playableCharacter: this.save.playableCharacter ?? 'liam',
      kaiokenLevel: this.pKaiokenLevel,
      maxKaiokenUnlocked: this.save.maxKaiokenUnlocked ?? 0,
      lssjUnlocked: this.save.lssjUnlocked ?? false,
      lssjFpUnlocked: this.save.lssjFpUnlocked ?? false,
      lssj2Unlocked: this.save.lssj2Unlocked ?? false,
      lssj3Unlocked: this.save.lssj3Unlocked ?? false,
      ssjIkariUnlocked: this.save.ssjIkariUnlocked ?? false,
      lssjIkari2Unlocked: this.save.lssjIkari2Unlocked ?? false,
      liabelUnlocked: this.save.liabelUnlocked ?? false,
      ssj4Unlocked: this.save.ssj4Unlocked ?? false,
      abelLssjUnlocked: this.save.abelLssjUnlocked ?? false,
      abelLssj2Unlocked: this.save.abelLssj2Unlocked ?? false,
      lssjActive: this.pLssjActive,
      equippedTransform: this.save.equippedTransform ?? 'base',
      activeTransform: this.pActiveTransform,
      unlockedTransforms: getUnlockedTransforms(this.save),
      abelZenkaiStage: this.save.abelZenkaiStage ?? 0,
      namekDragonBalls: this.save.namekDragonBalls ?? 0,
      datingBulma: this.save.datingBulma ?? false,
      zOrbs: this.save.zOrbs ?? 0,
      kiDef: eff.kiDef,
      activeMealBuff: this.save.activeMealBuff
        ? { name: this.save.activeMealBuff.name, remainingSec: Math.ceil(this.save.activeMealBuff.remainingSec) }
        : null,
      activeStageGate: getActiveArc4StageGate(this.save.flags, QUESTS, WORLD_MAPS),
      buuRegenNotice: this.buuRegenNotice?.text ?? null,
      yoruSupportActive: this.yoruSupportActive,
      endingTitle: this.save.flags.arc4_epilogue_done
        ? 'O LENDÁRIO RENASCIDO'
        : this.save.flags.arc3_epilogue_done
          ? 'LEGADO DA NOVA GERAÇÃO'
          : 'LEGADO DE NAMEKUSEI',
      canContinueToArc4: Boolean(this.save.flags.arc3_epilogue_done && !this.save.flags.arc4_started),
      trainingHud: this.activeTraining
        ? {
            title: this.activeTraining.title,
            progress: this.activeTraining.progress,
            target: this.activeTraining.target,
            timeLeft: Math.max(0, Math.ceil(this.activeTraining.timeLeft)),
          }
        : null,
      debugStats: this.settings.debugOverlay
        ? {
            fps: Math.round(this.debugFps),
            updateMs: Number(this.debugUpdateMs.toFixed(2)),
            entities: this.npcs.length + this.enemies.length + this.destructibles.length + this.projectiles.length + this.pickups.length,
            particles: this.particles.reduce((acc, p) => acc + (p.active ? 1 : 0), 0),
            enemies: this.enemies.length,
            stashedEnemies: this.stashedCommonEnemies.length,
            cutsceneId: this.activeCutscene?.id ?? null,
            bossActive: this.enemies.some((e) => e.arch.isBoss && e.state !== 'ko'),
          }
        : null,
    };

    this.onHudUpdate(snap);
  }
}
