import { gameAudio } from './audio';
import { ENEMY_ARCHETYPES, getItemBonuses, ITEMS, SHOP_STOCK_CAMP, SHOP_STOCK_TOWN, SKILLS } from './data/characters';
import { decodeTile, FAST_TRAVEL_NODES, WORLD_MAPS } from './data/maps';
import { QUESTS } from './data/quests';
import { CUTSCENES, DIALOGUES } from './data/story';
import {
  calculateDamage,
  clampDt,
  computeEffectiveStats,
  consumeKi,
  getArcLabel,
  getBossPhase,
  getDifficultyMultiplier,
  grantXp,
  isSolidTile,
  pickEnemyPolicy,
  resolveCircleRectCollision,
  spendSkillPoint,
  tickKiRegen,
  TILE_SIZE,
} from './rules';
import { createInitialSave, DEFAULT_SETTINGS, loadSettings, persistSettings, saveToSlot } from './save';
import { drawCharacterSprite, drawEnemySprite, drawTile } from './sprites';
import type {
  CharacterId,
  CutsceneAction,
  CutsceneDef,
  DialogueChoice,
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
  kind: 'hp' | 'ki' | 'zeni' | 'herb' | 'part';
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
}

interface EnemyRuntime {
  id: string;
  spawnId: string;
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
  state: 'idle' | 'windup' | 'recover' | 'charge' | 'ko';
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
  private pGhostHp = 165;
  private pKneeling = false;
  private pScaleX = 1;
  private pScaleY = 1;
  private pComboCounter = 0;
  private pComboDisplayTimer = 0;

  // Camera & Juice
  private camX = 0;
  private camY = 0;
  private camOverride: { x: number; y: number } | null = null;
  private trauma = 0;
  private hitstop = 0;
  private flashAlpha = 0;
  private flashColor = '#ffffff';
  private transitionAlpha = 0;

  // Entities & Pools
  private npcs: NpcRuntime[] = [];
  private enemies: EnemyRuntime[] = [];
  private destructibles: DestructibleState[] = [];
  private projectiles: Projectile[] = [];
  private beams: ActiveBeam[] = [];
  private pickups: Pickup[] = [];
  private floats: FloatingText[] = [];
  private afterimages: Afterimage[] = [];
  private particles: Particle[] = [];
  private particleIdx = 0;
  private ambient: AmbientFlake[] = [];
  private attackTokensMax = 3;

  // Narrative / UI overlays
  private activeCutscene: CutsceneDef | null = null;
  private csIndex = 0;
  private csActionTimer = 0;
  private csWaitingForDialogue = false;
  private csMoveTarget: { actor: string; sx: number; sy: number; tx: number; ty: number; elapsed: number; dur: number; dir?: Direction } | null = null;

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
      this.update(dt);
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

  public startNewGame() {
    gameAudio.unlock();
    this.keysHeld.clear();
    this.save = createInitialSave(this.settings);
    this.activeCutscene = null;
    this.dialogueQueue = [];
    this.pTransformed = false;
    this.pKneeling = false;
    this.shopOpen = false;
    this.travelOpen = false;
    this.loadMap('yoru_home', 11, 11, 'down', false);
    const startEff = this.getEffectiveStats();
    this.save.stats.hp = startEff.maxHp;
    this.save.stats.ki = startEff.maxKi;
    this.pGhostHp = startEff.maxHp;
    this.screen = 'playing';
    this.syncBodyState();
    this.saveGame('autosave', false);
    this.showBanner('PROLOGUE', 'The Child Who Fell to Earth', 2.4);
    // Start opening cutscene immediately so story starts alive
    this.startCutscene('cs_prologue_opening');
    this.emitHud();
  }

  public loadGame(save: SaveData) {
    gameAudio.unlock();
    this.keysHeld.clear();
    this.save = JSON.parse(JSON.stringify(save)) as SaveData;
    this.settings = { ...this.settings, ...this.save.settings };
    this.activeCutscene = null;
    this.dialogueQueue = [];
    this.pTransformed = false;
    this.pKneeling = false;
    this.shopOpen = false;
    this.travelOpen = false;
    this.loadMap(this.save.mapId, this.save.x, this.save.y, this.save.dir, false);
    this.pGhostHp = this.save.stats.hp;
    this.screen = 'playing';
    this.syncBodyState();
    gameAudio.sfx('save');
    this.emitHud();
  }

  public retryFromCheckpoint() {
    gameAudio.unlock();
    const cp = this.save.checkpoint;
    this.pTransformed = false;
    this.pKneeling = false;
    const eff = this.getEffectiveStats();
    this.save.stats.hp = eff.maxHp;
    this.save.stats.ki = eff.maxKi;
    this.pGhostHp = eff.maxHp;
    this.projectiles = [];
    this.beams = [];
    this.dialogueQueue = [];
    this.activeCutscene = null;
    this.loadMap(cp.mapId, cp.x, cp.y, cp.dir, false);
    this.screen = 'playing';
    this.syncBodyState();
    this.showToast('Restored at last checkpoint.');
    this.emitHud();
  }

  public continuePostGame() {
    this.screen = 'playing';
    this.pKneeling = false;
    this.pTransformed = false;
    this.save.stats.hp = this.getEffectiveStats().maxHp;
    this.save.stats.ki = this.getEffectiveStats().maxKi;
    this.loadMap('yoru_home', 11, 10, 'down', true);
    this.syncBodyState();
    this.showToast('Free-roam unlocked! Explore all secrets.');
    this.emitHud();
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
        this.showToast(`Game saved to ${slotId === 'autosave' ? 'Autosave' : slotId.toUpperCase()}.`);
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

  public allocateSkillPoint(attr: 'hp' | 'ki' | 'str' | 'def' | 'kiPow' | 'spd') {
    const next = spendSkillPoint(this.save.stats, attr);
    if (!next) return;
    this.save.stats = next;
    gameAudio.sfx('pickup');
    this.emitHud();
  }

  public useItem(itemId: string) {
    const qty = this.save.inventory[itemId] ?? 0;
    if (qty <= 0) return;
    const item = ITEMS[itemId];
    if (!item || item.category !== 'consumable') return;
    const eff = this.getEffectiveStats();
    let used = false;
    if (item.healHp && this.save.stats.hp < eff.maxHp) {
      this.save.stats.hp = Math.min(eff.maxHp, this.save.stats.hp + item.healHp);
      this.spawnFloat(this.px, this.py - 28, `+${Math.min(eff.maxHp, item.healHp)} HP`, '#4ade80');
      used = true;
    }
    if (item.healKi && this.save.stats.ki < eff.maxKi) {
      this.save.stats.ki = Math.min(eff.maxKi, this.save.stats.ki + item.healKi);
      this.spawnFloat(this.px, this.py - 42, `+${Math.min(eff.maxKi, item.healKi)} KI`, '#38bdf8');
      used = true;
    }
    if (!used) {
      this.showToast('HP and Ki are already full.');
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

  public getShopStock() {
    return this.shopStock;
  }

  public buyItem(itemId: string) {
    const item = ITEMS[itemId];
    if (!item) return;
    if (this.save.stats.zeni < item.price) {
      this.showToast('Not enough Zeni.');
      return;
    }
    this.save.stats.zeni -= item.price;
    this.save.inventory[itemId] = (this.save.inventory[itemId] ?? 0) + 1;
    gameAudio.sfx('pickup');
    this.showToast(`Purchased ${item.name}.`);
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
      this.showToast('Discover this location first.');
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
        this.showToast('Side Quest started: Silver Bamboo Herbs');
      }
      if (choice.setFlag === 'tournament_registered') {
        this.showToast('Registered for the Tournament!');
      }
      if (choice.setFlag === 'quest_radar_started') {
        this.showToast('Side Quest started: Bulma’s Scouter Coil');
      }
      if (choice.setFlag === 'quest_herbs_done') {
        this.rewardQuest(160, 140);
      }
      if (choice.setFlag === 'quest_radar_done') {
        this.rewardQuest(280, 260);
      }
    }
    if (choice.giveItem) {
      this.save.inventory[choice.giveItem] = (this.save.inventory[choice.giveItem] ?? 0) + 1;
      const item = ITEMS[choice.giveItem];
      if (item) this.showToast(`Received ${item.name}!`);
    }
    if (choice.affection) {
      this.save.stats.bulmaBond += choice.affection;
    }

    this.dialogueQueue = [];
    this.dialogueChoicesVisible = false;

    if (choice.action === 'heal') {
      const eff = this.getEffectiveStats();
      this.save.stats.hp = eff.maxHp;
      this.save.stats.ki = eff.maxKi;
      this.pGhostHp = eff.maxHp;
      gameAudio.sfx('pickup');
      this.showToast('HP & Ki fully restored!');
    } else if (choice.action === 'shop') {
      this.shopStock = this.mapId === 'west_city_outskirts' ? SHOP_STOCK_TOWN : SHOP_STOCK_CAMP;
      this.shopOpen = true;
    } else if (choice.action === 'start_spar') {
      this.save.flags.gohan_spar_start = true;
      this.refreshMapEntities();
    } else if (choice.startCutscene) {
      this.startCutscene(choice.startCutscene);
    }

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
    this.dialogueCharIdx = 0;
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
    return computeEffectiveStats(
      this.save.stats,
      this.save.equipment,
      (id) => getItemBonuses(id),
      this.pTransformed
    );
  }

  private getPlayerSpriteId(): CharacterId {
    if (this.pTransformed) return 'liam_ikari';
    if (this.save.lifeStage === 'child') return 'liam_child';
    if (this.save.lifeStage === 'teen') return 'liam_teen';
    return 'liam';
  }

  private loadMap(mapId: string, tx: number, ty: number, dir: Direction, setCheckpoint: boolean) {
    const def = WORLD_MAPS[mapId];
    if (!def) return;
    this.mapId = mapId;
    this.map = def;
    this.px = tx * TILE_SIZE + 16;
    this.py = ty * TILE_SIZE + 16;
    this.pdir = dir;
    this.pvx = 0;
    this.pvy = 0;
    this.projectiles = [];
    this.beams = [];
    this.pickups = [];
    this.floats = [];
    this.afterimages = [];
    this.transitionAlpha = 0.85;

    if (!this.save.discoveredMaps.includes(mapId)) {
      this.save.discoveredMaps.push(mapId);
    }
    if (setCheckpoint) {
      this.save.checkpoint = { mapId, x: tx, y: ty, dir };
    }

    this.destructibles = def.destructibles.map((d) => ({
      id: d.id,
      x: d.x * TILE_SIZE + 16,
      y: d.y * TILE_SIZE + 16,
      kind: d.kind,
      hp: d.kind === 'boulder' ? 35 : 15,
      dropType: d.dropType,
      broken: false,
      flash: 0,
    }));

    this.refreshMapEntities();
    this.initAmbient(def.ambient);
    this.snapCamera();
    gameAudio.playMusic(this.pTransformed ? 'ikari' : def.music);
    this.showBanner(def.name.toUpperCase(), def.subtitle, 2.2);
  }

  private refreshMapEntities() {
    const flags = this.save.flags;

    // Preserve temp cutscene actors
    const tempNpcs = this.npcs.filter((n) => n.temp);
    const mappedNpcs: NpcRuntime[] = this.map.npcs
      .filter((n) => {
        if (n.visibleWhenFlag && !flags[n.visibleWhenFlag]) return false;
        if (n.hiddenWhenFlag && flags[n.hiddenWhenFlag]) return false;
        return true;
      })
      .map((n) => ({
        id: n.id,
        character: n.character,
        name: n.name,
        x: n.x * TILE_SIZE + 16,
        y: n.y * TILE_SIZE + 16,
        dir: n.dir,
        walkPhase: 0,
        dialogueId: n.dialogueId,
        shop: n.shop,
        isTravelShrine: n.isTravelShrine,
        label: n.label,
        patrol: n.patrol?.map((p) => ({ x: p.x * TILE_SIZE + 16, y: p.y * TILE_SIZE + 16 })),
        patrolIdx: 0,
        waitTimer: 0.6,
        visible: true,
      }));
    this.npcs = mappedNpcs.concat(tempNpcs);

    // Keep already-alive enemies if matching spawnId
    const existingIds = new Set(this.enemies.filter((e) => e.state !== 'ko').map((e) => e.spawnId));
    for (const sp of this.map.spawns) {
      if (existingIds.has(sp.id)) continue;
      if (sp.visibleWhenFlag && !flags[sp.visibleWhenFlag]) continue;
      if (sp.hiddenWhenFlag && flags[sp.hiddenWhenFlag]) continue;
      if (sp.bossTriggerFlag && !flags[sp.bossTriggerFlag]) continue;
      this.spawnEnemy(sp);
    }
  }

  private spawnEnemy(sp: MapEnemySpawn) {
    const arch = ENEMY_ARCHETYPES[sp.kind];
    if (!arch) return;
    this.enemies.push({
      id: `${sp.id}_${Math.random().toString(36).slice(2, 6)}`,
      spawnId: sp.id,
      kind: sp.kind,
      arch,
      x: sp.x * TILE_SIZE + 16,
      y: sp.y * TILE_SIZE + 16,
      vx: 0,
      vy: 0,
      dir: 'down',
      hp: arch.maxHp,
      maxHp: arch.maxHp,
      ghostHp: arch.maxHp,
      walkPhase: 0,
      state: 'idle',
      stateTimer: 0,
      cooldown: 0.75 + Math.random() * 0.4,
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

  private rewardQuest(xp: number, zeni: number) {
    const res = grantXp(this.save.stats, xp);
    this.save.stats = { ...res.stats, zeni: res.stats.zeni + zeni };
    if (res.levelsGained > 0) {
      gameAudio.sfx('levelup');
      this.showToast(`Level Up! Lv.${res.stats.level}`);
      this.spawnFloat(this.px, this.py - 40, `LEVEL UP!`, '#fbbf24', true);
    } else {
      gameAudio.sfx('pickup');
      this.showToast(`Quest Complete! +${xp} XP · +${zeni} Zeni`);
    }
  }

  private startCutscene(id: string) {
    const cs = CUTSCENES[id];
    if (!cs) return;
    this.activeCutscene = cs;
    this.csIndex = 0;
    this.csActionTimer = 0;
    this.csWaitingForDialogue = false;
    this.csMoveTarget = null;
    this.keysHeld.clear();
    this.emitHud();
  }

  private updateCutscene(dt: number) {
    const cs = this.activeCutscene;
    if (!cs) return;

    if (this.csWaitingForDialogue) return;

    if (this.csMoveTarget) {
      const m = this.csMoveTarget;
      m.elapsed += dt;
      const t = Math.min(1, m.elapsed / Math.max(0.05, m.dur));
      const nx = m.sx + (m.tx - m.sx) * t;
      const ny = m.sy + (m.ty - m.sy) * t;
      if (m.actor === 'player') {
        this.px = nx;
        this.py = ny;
        this.pWalk += dt * 4;
        if (m.dir) this.pdir = m.dir;
      } else {
        const npc = this.npcs.find((n) => n.id === m.actor);
        if (npc) {
          npc.x = nx;
          npc.y = ny;
          npc.walkPhase += dt * 4;
          if (m.dir) npc.dir = m.dir;
        }
      }
      if (t >= 1) {
        this.csMoveTarget = null;
        this.csIndex += 1;
      }
      return;
    }

    if (this.csActionTimer > 0) {
      this.csActionTimer -= dt;
      return;
    }

    if (this.csIndex >= cs.actions.length) {
      // Finish cutscene
      const flag = cs.onCompleteFlag;
      const nextCs = cs.onCompleteCutscene;
      const nextMap = cs.onCompleteMap;
      this.activeCutscene = null;
      this.npcs = this.npcs.filter((n) => !n.temp);
      if (flag) {
        this.save.flags[flag] = true;
        this.updateArcFromFlag(flag);
      }
      if (nextMap) {
        this.loadMap(nextMap.mapId, nextMap.x, nextMap.y, nextMap.dir ?? 'down', true);
      } else {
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
        this.dialogueCharIdx = 0;
        this.dialogueCharTimer = 0;
        this.csWaitingForDialogue = true;
        this.emitHud();
        break;
      case 'move': {
        let sx = this.px;
        let sy = this.py;
        if (action.actor !== 'player') {
          const n = this.npcs.find((a) => a.id === action.actor);
          if (n) {
            sx = n.x;
            sy = n.y;
          }
        }
        this.csMoveTarget = {
          actor: action.actor,
          sx,
          sy,
          tx: action.x * TILE_SIZE + 16,
          ty: action.y * TILE_SIZE + 16,
          elapsed: 0,
          dur: action.duration,
          dir: action.dir,
        };
        break;
      }
      case 'spawn':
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
      case 'remove':
        this.npcs = this.npcs.filter((n) => n.id !== action.actor);
        this.csIndex += 1;
        break;
      case 'anim':
        if (action.actor === 'player') {
          if (action.anim === 'charge') this.pCharging = true;
          if (action.anim === 'kneel') this.pKneeling = true;
          if (action.anim === 'transform') {
            this.pTransformed = true;
            this.emitParticles(this.px, this.py - 12, 34, '#4ade80', 180, 4.5);
          }
          setTimeout(() => {
            if (action.anim === 'charge') this.pCharging = false;
          }, action.duration * 1000);
        }
        this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'camera':
        this.camOverride = action.reset ? null : { x: action.x * TILE_SIZE, y: action.y * TILE_SIZE };
        this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'effect':
        if (action.kind === 'flash') this.triggerFlash(action.color ?? '#ffffff', 0.72);
        if (action.kind === 'shake') this.addTrauma(0.68);
        if (action.kind === 'aura_burst') {
          this.emitParticles(this.px, this.py - 14, 36, action.color ?? '#fbbf24', 190, 4.5);
          this.addTrauma(0.5);
        }
        if (action.kind === 'explosion') {
          const ex = (action.x ?? this.px / TILE_SIZE) * TILE_SIZE;
          const ey = (action.y ?? this.py / TILE_SIZE) * TILE_SIZE;
          this.emitParticles(ex, ey, 40, '#f97316', 210, 5);
          this.emitParticles(ex, ey, 20, '#fef08a', 140, 4);
          this.addTrauma(0.65);
        }
        this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'banner':
        this.showBanner(action.title, action.subtitle ?? '', action.duration);
        this.csActionTimer = Math.min(1.4, action.duration);
        this.csIndex += 1;
        break;
      case 'music':
        gameAudio.playMusic(action.track);
        this.csIndex += 1;
        break;
      case 'setFlag':
        this.save.flags[action.flag] = action.value ?? true;
        this.updateArcFromFlag(action.flag);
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
        this.loadMap(action.mapId, action.x, action.y, action.dir ?? 'down', true);
        this.csIndex += 1;
        break;
      case 'startBoss': {
        const sp = this.map.spawns.find((s) => s.id === action.spawnId);
        if (sp && !this.enemies.some((e) => e.spawnId === sp.id && e.state !== 'ko')) {
          this.spawnEnemy(sp);
        }
        this.csIndex += 1;
        break;
      }
      case 'ending':
        this.activeCutscene = null;
        this.save.flags.game_completed = true;
        this.saveGame('autosave', false);
        this.screen = 'ending';
        this.syncBodyState();
        this.emitHud();
        return;
      case 'wait':
        this.csActionTimer = action.duration;
        this.csIndex += 1;
        break;
      case 'sfx':
        gameAudio.sfx(action.id);
        this.csIndex += 1;
        break;
    }
  }

  private updateArcFromFlag(flag: string) {
    if (flag === 'arrived_tournament') {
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

    if (this.dialogueQueue.length === 0) {
      this.updatePlayer(dt);
      this.updateEnemies(dt);
      this.updateProjectiles(dt);
      this.updateBeams(dt);
      this.updatePickups(dt);
      this.checkPortalsAndTriggers();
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

    // Ki regen / charge / Ikari drain
    const prevKi = this.save.stats.ki;
    this.save.stats.ki = tickKiRegen(this.save.stats.ki, eff.maxKi, dt, this.pCharging, this.pTransformed);
    if (this.pTransformed && this.save.stats.ki <= 0.5) {
      this.pTransformed = false;
      this.showToast('Ikari Form faded (Ki depleted).');
      gameAudio.playMusic(this.map.music);
    }
    if (this.pCharging && this.save.stats.ki > prevKi && Math.random() < 0.35) {
      this.emitParticles(this.px + (Math.random() - 0.5) * 20, this.py - 8, 1, this.pTransformed ? '#4ade80' : '#7dd3fc', 35, 3);
    }

    // Dodge movement override
    if (this.pDodgeTimer > 0) {
      this.pDodgeTimer -= dt;
      this.afterimages.push({
        x: this.px,
        y: this.py,
        dir: this.pdir,
        life: 0.2,
        maxLife: 0.2,
        color: this.pTransformed ? '#4ade80' : '#38bdf8',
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
    this.pAttackStep = (this.pAttackStep % 3) + 1;
    this.pAttackTimer = this.pAttackStep === 3 ? 0.24 : 0.17;
    this.pComboResetTimer = 0.55;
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
    for (const e of this.enemies) {
      if (e.state === 'ko' || e.invuln > 0 || this.pAttackHitSet.has(e.id)) continue;
      if (Math.hypot(e.x - hitX, e.y - 8 - hitY) <= hitR + e.arch.radius) {
        this.pAttackHitSet.add(e.id);
        const isCrit = Math.random() < 0.14;
        const dmg = calculateDamage({
          attackerPower: str,
          defenderDefense: e.arch.defense,
          multiplier: this.pTransformed ? 1.25 : 1.0,
          comboStep: this.pAttackStep,
          isCrit,
          difficultyScale: diffMult,
          variance: 0.94 + Math.random() * 0.12,
        });
        this.damageEnemy(e, dmg, dv.x, dv.y, this.pAttackStep === 3 ? 210 : 110, this.pAttackStep === 3 || isCrit);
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
        this.save.counters.herbs_gathered = (this.save.counters.herbs_gathered ?? 0) + 1;
        this.save.inventory.mountain_herb = (this.save.inventory.mountain_herb ?? 0) + 1;
        this.showToast(`Gathered Silver Bamboo Herb (${this.save.counters.herbs_gathered}/3)!`);
        gameAudio.sfx('pickup');
      } else if (d.dropType === 'part') {
        this.save.counters.coils_gathered = (this.save.counters.coils_gathered ?? 0) + 1;
        this.save.inventory.radar_part = (this.save.inventory.radar_part ?? 0) + 1;
        this.showToast(`Found Scouter Coil (${this.save.counters.coils_gathered}/2)!`);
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
    }
  }

  private damageEnemy(
    e: EnemyRuntime,
    dmg: number,
    kx: number,
    ky: number,
    knockback: number,
    heavy: boolean
  ) {
    e.hp = Math.max(0, e.hp - dmg);
    e.hurtFlash = 0.09;
    e.invuln = 0.07;
    if (e.arch.behavior !== 'dummy') {
      e.vx += kx * knockback * (e.arch.isBoss ? 0.35 : 1);
      e.vy += ky * knockback * (e.arch.isBoss ? 0.35 : 1);
    }
    this.pComboCounter += 1;
    this.pComboDisplayTimer = 2.6;

    this.spawnFloat(e.x + (Math.random() - 0.5) * 14, e.y - 26, String(dmg), heavy ? '#fde047' : '#ffffff', heavy);
    this.emitParticles(e.x, e.y - 12, heavy ? 14 : 7, heavy ? '#fde047' : '#fb923c', heavy ? 160 : 100, heavy ? 4 : 3);
    gameAudio.sfx(heavy ? 'heavy_hit' : 'hit');
    if (heavy) {
      this.hitstop = 0.042;
      this.addTrauma(0.28);
    }

    // Boss phase transition check
    if (e.arch.isBoss && e.hp > 0) {
      const nextPhase = getBossPhase(e.hp, e.maxHp, e.arch.phases ?? 3);
      if (nextPhase > e.phase) {
        e.phase = nextPhase;
        e.cooldown = 0.5;
        this.emitParticles(e.x, e.y - 16, 26, '#f97316', 180, 4.5);
        this.triggerFlash('#fef3c7', 0.32);
        this.addTrauma(0.45);
        this.hitstop = 0.055;
        this.showToast(`${e.arch.name} — Phase ${e.phase}!`);
      }
    }

    if (e.hp <= 0) {
      e.state = 'ko';
      e.koTimer = 0.45;
      this.hitstop = 0.06;
      this.addTrauma(e.arch.isBoss ? 0.6 : 0.25);
      this.emitParticles(e.x, e.y - 12, e.arch.isBoss ? 36 : 16, '#fbbf24', 180, 4.5);
      this.save.counters.enemies_defeated = (this.save.counters.enemies_defeated ?? 0) + 1;
      gameAudio.sfx(e.arch.isBoss ? 'explosion' : 'ko');

      const res = grantXp(this.save.stats, e.arch.xp);
      this.save.stats = { ...res.stats, zeni: res.stats.zeni + e.arch.zeni };
      this.spawnFloat(e.x, e.y - 36, `+${e.arch.xp} XP`, '#a7f3d0');
      if (res.levelsGained > 0) {
        gameAudio.sfx('levelup');
        this.spawnFloat(this.px, this.py - 46, `LEVEL ${res.stats.level}!`, '#fbbf24', true);
        this.showToast(`Level Up! Now Lv.${res.stats.level} (+2 Skill Points)`);
      }

      if (e.onDefeatFlag) {
        this.save.flags[e.onDefeatFlag] = true;
        this.updateArcFromFlag(e.onDefeatFlag);
        if (e.onDefeatFlag === 'quest_dojo_done') {
          this.rewardQuest(360, 320);
        }
      }
      if (e.onDefeatCutscene) {
        const csId = e.onDefeatCutscene;
        setTimeout(() => {
          if (this.screen === 'playing') {
            this.startCutscene(csId);
          }
        }, 420);
      } else {
        this.refreshMapEntities();
      }
    }
  }

  private tryKiBlast(kiPow: number) {
    if (this.pBlastCooldown > 0) return;
    const cost = SKILLS.ki_blast.kiCost;
    const check = consumeKi(this.save.stats.ki, cost);
    if (!check.ok) {
      this.spawnFloat(this.px, this.py - 30, 'LOW KI', '#38bdf8');
      return;
    }
    this.save.stats.ki = check.ki;
    this.pBlastCooldown = SKILLS.ki_blast.cooldown;
    const dv = this.dirVector(this.pdir);
    const diffMult = getDifficultyMultiplier(this.settings.difficulty, 'player');
    this.projectiles.push({
      x: this.px + dv.x * 16,
      y: this.py - 10 + dv.y * 14,
      vx: dv.x * 340,
      vy: dv.y * 340,
      radius: this.pTransformed ? 8 : 6,
      damage: Math.round(kiPow * (this.pTransformed ? 1.8 : 1.15) * diffMult),
      friendly: true,
      life: 1.4,
      color: this.pTransformed ? '#22c55e' : '#38bdf8',
      coreColor: '#f8fafc',
      kind: 'blast',
    });
    gameAudio.sfx('ki_blast');
  }

  private tryBurstDash(str: number) {
    if (this.pDashCooldown > 0 || !this.save.unlockedSkills.includes('solar_dash') && this.save.stats.level < 2) {
      if (this.save.stats.level < 2) this.showToast('Burst Dash unlocks at Level 2.');
      return;
    }
    const check = consumeKi(this.save.stats.ki, SKILLS.solar_dash.kiCost);
    if (!check.ok) return;
    this.save.stats.ki = check.ki;
    this.pDashCooldown = SKILLS.solar_dash.cooldown;
    const dv = this.dirVector(this.pdir);
    this.pDodgeTimer = 0.22;
    this.pInvuln = 0.3;
    this.pvx = dv.x * 340;
    this.pvy = dv.y * 340;
    gameAudio.sfx('dodge');
    this.emitParticles(this.px, this.py - 10, 14, '#f59e0b', 140, 4);
    for (const e of this.enemies) {
      if (e.state === 'ko') continue;
      if (Math.hypot(e.x - (this.px + dv.x * 48), e.y - (this.py + dv.y * 48)) < 68) {
        this.damageEnemy(e, Math.round(str * 1.9), dv.x, dv.y, 240, true);
      }
    }
  }

  private trySpecial(kiPow: number) {
    if (this.pSpecialCooldown > 0) return;
    const eq = this.save.equippedSpecial;
    if (eq === 'tempest_blast' && this.save.unlockedSkills.includes('tempest_blast')) {
      const check = consumeKi(this.save.stats.ki, SKILLS.tempest_blast.kiCost);
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'NEED 48 KI', '#60a5fa');
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = SKILLS.tempest_blast.cooldown;
      const dv = this.dirVector(this.pdir);
      const angle = Math.atan2(dv.y, dv.x);
      this.beams.push({
        x: this.px + dv.x * 16,
        y: this.py - 10 + dv.y * 12,
        angle,
        length: 340,
        width: this.pTransformed ? 36 : 26,
        life: 0.72,
        maxLife: 0.72,
        color: this.pTransformed ? '#22c55e' : '#3b82f6',
        damage: Math.round(kiPow * 2.15 * getDifficultyMultiplier(this.settings.difficulty, 'player')),
        friendly: true,
        tickTimer: 0,
      });
      this.triggerFlash('#bae6fd', 0.42);
      this.addTrauma(0.62);
      this.spawnFloat(this.px, this.py - 36, 'TEMPEST BLAST!', '#93c5fd', true);
      gameAudio.sfx('tempest_blast');
      return;
    }

    if (this.save.unlockedSkills.includes('dragon_pulse')) {
      const check = consumeKi(this.save.stats.ki, SKILLS.dragon_pulse.kiCost);
      if (!check.ok) {
        this.spawnFloat(this.px, this.py - 30, 'NEED 34 KI', '#fbbf24');
        return;
      }
      this.save.stats.ki = check.ki;
      this.pSpecialCooldown = SKILLS.dragon_pulse.cooldown;
      const dv = this.dirVector(this.pdir);
      // Twin-helix golden emerald dragon burst!
      for (const offset of [-0.22, 0, 0.22]) {
        const ang = Math.atan2(dv.y, dv.x) + offset;
        this.projectiles.push({
          x: this.px + dv.x * 16,
          y: this.py - 10 + dv.y * 14,
          vx: Math.cos(ang) * 320,
          vy: Math.sin(ang) * 320,
          radius: 14,
          damage: Math.round(kiPow * 2.1 * getDifficultyMultiplier(this.settings.difficulty, 'player')),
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

    // Fallback before Dragon Pulse unlocks: charged triple ki burst
    this.tryKiBlast(kiPow);
  }

  private tryDodge(ix: number, iy: number) {
    if (this.pDodgeCooldown > 0) return;
    this.pDodgeCooldown = 0.52;
    this.pDodgeTimer = 0.19;
    this.pInvuln = 0.26;
    const len = Math.hypot(ix, iy);
    const dv = len > 0.1 ? { x: ix / len, y: iy / len } : this.dirVector(this.pdir);
    this.pvx = dv.x * 320;
    this.pvy = dv.y * 320;
    this.pScaleX = 1.2;
    this.pScaleY = 0.82;
    gameAudio.sfx('dodge');
  }

  private toggleIkari() {
    if (!this.save.unlockedSkills.includes('ikari_form')) {
      this.showToast('Ikari Form is not unlocked yet.');
      return;
    }
    if (this.pTransformed) {
      this.pTransformed = false;
      gameAudio.playMusic(this.map.music);
      this.showToast('Returned to base form.');
    } else {
      if (this.save.stats.ki < 25) {
        this.showToast('Need at least 25 Ki for Ikari Form.');
        return;
      }
      this.pTransformed = true;
      this.triggerFlash('#4ade80', 0.45);
      this.addTrauma(0.6);
      this.emitParticles(this.px, this.py - 12, 36, '#4ade80', 210, 5);
      this.spawnFloat(this.px, this.py - 40, 'IKARI FORM!', '#4ade80', true);
      gameAudio.sfx('transform');
      gameAudio.playMusic('ikari');
    }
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
        if (ch.collectibleId && !this.save.collectibles.includes(ch.collectibleId)) {
          this.save.collectibles.push(ch.collectibleId);
          parts.push('New Relic Scroll!');
          if (ch.collectibleId === 'relic_pod_core') {
            this.save.flags.quest_crater_done = true;
            this.rewardQuest(210, 180);
          }
        }
        this.showToast(`Opened chest: ${parts.join(', ')}`);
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
          const lines = DIALOGUES[npc.dialogueId](this.save.flags, this.save.counters);
          if (lines.length > 0) {
            this.dialogueQueue = lines;
            this.dialogueIdx = 0;
            this.dialogueCharIdx = 0;
            this.dialogueChoicesVisible = false;
            gameAudio.sfx('menu');
            this.emitHud();
            return true;
          }
        }
      }
    }
    return false;
  }

  private getInteractPrompt(): string | null {
    if (this.dialogueQueue.length > 0 || this.activeCutscene) return null;
    for (const ch of this.map.chests) {
      if (this.save.openedChests.includes(ch.id)) continue;
      if (Math.hypot(ch.x * TILE_SIZE + 16 - this.px, ch.y * TILE_SIZE + 16 - this.py) < 42) {
        return '[E] Open Chest';
      }
    }
    for (const npc of this.npcs) {
      if (!npc.visible) continue;
      if (Math.hypot(npc.x - this.px, npc.y - this.py) < 46) {
        return npc.isTravelShrine ? '[E] Fast Travel' : `[E] Talk to ${npc.name}`;
      }
    }
    return null;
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

      if (e.state === 'windup') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          this.executeEnemyAttack(e, nx, ny);
          e.state = 'recover';
          e.stateTimer = 0.28;
          e.cooldown = e.arch.attackCooldown * (e.phase >= 2 ? 0.84 : 1);
        }
      } else if (e.state === 'charge') {
        e.stateTimer -= dt;
        const chargeSpd = e.arch.speed * 3.1;
        const tx = e.x + (e.chargeDirX * chargeSpd + e.vx) * dt;
        const ty = e.y + (e.chargeDirY * chargeSpd + e.vy) * dt;
        const col = this.collideTiles(tx, ty, e.arch.radius);
        e.x = col.x;
        e.y = col.y;
        e.walkPhase += dt * 7;
        if (dist < e.arch.radius + 16) {
          this.damagePlayer(e.arch.damage, e.chargeDirX, e.chargeDirY);
          e.state = 'recover';
          e.stateTimer = 0.45;
          e.cooldown = e.arch.attackCooldown;
        } else if (e.stateTimer <= 0) {
          e.state = 'recover';
          e.stateTimer = 0.35;
          e.cooldown = e.arch.attackCooldown;
        }
      } else if (e.state === 'recover') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) e.state = 'idle';
      } else if (dist <= e.arch.aggroRange) {
        const policy = pickEnemyPolicy(e.kind, dist, e.arch.attackRange, e.hp / e.maxHp);
        const speed = e.arch.speed * (e.phase >= 2 ? 1.15 : 1);

        if ((policy === 'windup' || policy === 'charge') && e.cooldown <= 0 && activeAttackers < this.attackTokensMax) {
          activeAttackers += 1;
          e.state = 'windup';
          e.stateTimer = e.arch.telegraphTime;
          e.telegraphAngle = Math.atan2(ny, nx);
          e.chargeDirX = nx;
          e.chargeDirY = ny;
          if (policy === 'charge') {
            e.stateTimer = e.arch.telegraphTime * 1.1;
          }
          // Track charge intent via angle field
          (e as unknown as { pendingCharge?: boolean }).pendingCharge = policy === 'charge';
        } else {
          let mx = 0;
          let my = 0;
          if (policy === 'approach') {
            mx = nx * speed;
            my = ny * speed;
          } else if (policy === 'retreat') {
            mx = -nx * speed * 0.9;
            my = -ny * speed * 0.9;
          } else if (policy === 'strafe') {
            mx = (-ny * e.strafeSign + nx * 0.35) * speed;
            my = (nx * e.strafeSign + ny * 0.35) * speed;
          }
          const col = this.collideTiles(e.x + (mx + e.vx) * dt, e.y + (my + e.vy) * dt, e.arch.radius);
          e.x = col.x;
          e.y = col.y;
          e.walkPhase += dt * 3.2;
        }
      }
    }
  }

  private executeEnemyAttack(e: EnemyRuntime, nx: number, ny: number) {
    const pendingCharge = (e as unknown as { pendingCharge?: boolean }).pendingCharge;
    if (pendingCharge) {
      (e as unknown as { pendingCharge?: boolean }).pendingCharge = false;
      e.state = 'charge';
      e.stateTimer = 0.48;
      gameAudio.sfx('dodge');
      return;
    }

    const baseDmg = e.arch.damage * getDifficultyMultiplier(this.settings.difficulty, 'enemy');

    if (e.arch.behavior === 'ranged' || (e.arch.isBoss && Math.hypot(this.px - e.x, this.py - e.y) > 78)) {
      const count = e.arch.isBoss && e.phase >= 2 ? 3 : 1;
      const baseAngle = Math.atan2(ny, nx);
      for (let i = 0; i < count; i++) {
        const spread = count === 1 ? 0 : (i - 1) * 0.28;
        const ang = baseAngle + spread;
        const projCol = e.kind === 'great_ape_vegeta_boss' ? '#ef4444' : e.kind === 'abel_return_boss' || e.kind === 'abel_tournament' ? '#a855f7' : '#f97316';
        this.projectiles.push({
          x: e.x + Math.cos(ang) * (e.arch.radius + 8),
          y: e.y - 12 + Math.sin(ang) * (e.arch.radius + 8),
          vx: Math.cos(ang) * (e.arch.isBoss ? 240 : 200),
          vy: Math.sin(ang) * (e.arch.isBoss ? 240 : 200),
          radius: e.kind === 'great_ape_vegeta_boss' ? 12 : 7,
          damage: Math.round(baseDmg),
          friendly: false,
          life: 1.8,
          color: projCol,
          coreColor: '#fef9c3',
        });
      }
      gameAudio.sfx('ki_blast');
      return;
    }

    // Melee strike
    const dist = Math.hypot(this.px - e.x, this.py - e.y);
    if (dist <= e.arch.radius + 36) {
      this.damagePlayer(baseDmg, nx, ny);
    } else {
      gameAudio.sfx('swing');
    }
  }

  private damagePlayer(rawDmg: number, kx: number, ky: number) {
    if (this.pInvuln > 0 || this.screen !== 'playing' || this.activeCutscene) return;
    const eff = this.getEffectiveStats();

    // Timed parry counterattack!
    if (this.pBlocking && this.pBlockTimer > 0) {
      gameAudio.sfx('counter');
      this.spawnFloat(this.px, this.py - 34, 'COUNTER!', '#fbbf24', true);
      this.emitParticles(this.px, this.py - 12, 18, '#fbbf24', 160, 4);
      this.hitstop = 0.055;
      this.addTrauma(0.32);
      this.save.stats.ki = Math.min(eff.maxKi, this.save.stats.ki + 18);
      for (const e of this.enemies) {
        if (e.state === 'ko') continue;
        if (Math.hypot(e.x - this.px, e.y - this.py) < 76) {
          this.damageEnemy(e, calculateDamage({ attackerPower: eff.str, defenderDefense: e.arch.defense, multiplier: 1.2, isCounter: true }), -kx, -ky, 220, true);
        }
      }
      this.pInvuln = 0.4;
      return;
    }

    const dmg = calculateDamage({
      attackerPower: rawDmg,
      defenderDefense: eff.def,
      multiplier: 1.0,
      isBlocking: this.pBlocking,
    });

    this.save.stats.hp = Math.max(0, this.save.stats.hp - dmg);
    this.save.counters.damage_taken = (this.save.counters.damage_taken ?? 0) + dmg;
    this.pHurtFlash = 0.14;
    this.pInvuln = this.pBlocking ? 0.35 : 0.65;
    this.pvx += kx * 140;
    this.pvy += ky * 140;
    this.spawnFloat(this.px, this.py - 28, this.pBlocking ? `-${dmg} BLOCK` : `-${dmg}`, this.pBlocking ? '#bae6fd' : '#f87171', !this.pBlocking);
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
            this.damageEnemy(e, p.damage, p.vx / len, p.vy / len, p.kind === 'dragon' ? 220 : 120, p.kind === 'dragon');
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
          this.damagePlayer(p.damage, p.vx / len, p.vy / len);
          this.projectiles.splice(i, 1);
        }
      }
    }
  }

  private updateBeams(dt: number) {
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
        for (const e of this.enemies) {
          if (e.state === 'ko') continue;
          const rx = e.x - b.x;
          const ry = e.y - 10 - b.y;
          const proj = rx * bx + ry * by;
          if (proj < -12 || proj > b.length) continue;
          const perp = Math.abs(rx * -by + ry * bx);
          if (perp <= b.width * 0.65 + e.arch.radius) {
            this.damageEnemy(e, b.damage, bx, by, 160, true);
          }
        }
        this.emitParticles(b.x + bx * (Math.random() * b.length), b.y + by * (Math.random() * b.length), 3, '#bae6fd', 90, 3.5);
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
      if (d < 70) {
        pk.x += ((this.px - pk.x) / (d || 1)) * 180 * dt;
        pk.y += ((this.py - pk.y) / (d || 1)) * 180 * dt;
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
        if (portal.requiredFlag && !this.save.flags[portal.requiredFlag]) {
          this.showToast(portal.blockedMessage ?? 'This path is locked for now.');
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
      if (!npc.patrol || npc.patrol.length === 0) continue;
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
  }

  private updateCamera(dt: number) {
    const tx = this.camOverride ? this.camOverride.x : this.px;
    const ty = this.camOverride ? this.camOverride.y : this.py;
    this.camX += (tx - this.camX) * Math.min(1, dt * 8);
    this.camY += (ty - this.camY) * Math.min(1, dt * 8);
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

    const halfW = this.viewW / (2 * this.zoom);
    const halfH = this.viewH / (2 * this.zoom);
    const mw = this.map.width * TILE_SIZE;
    const mh = this.map.height * TILE_SIZE;

    const cx = mw <= halfW * 2 ? mw / 2 : Math.max(halfW, Math.min(mw - halfW, this.camX));
    const cy = mh <= halfH * 2 ? mh / 2 : Math.max(halfH, Math.min(mh - halfH, this.camY));

    ctx.save();
    ctx.scale(this.zoom, this.zoom);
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
        drawTile(ctx, decodeTile(ch), tx * TILE_SIZE, ty * TILE_SIZE, tx, ty, this.time, neighbors);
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
        d.flash -= 0.016;
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.fillRect(x - 11, y - 12, 22, 22);
      }
    }

    // Pickups
    for (const pk of this.pickups) {
      const y = pk.y + Math.sin(pk.bob) * 3;
      const col = pk.kind === 'hp' ? '#22c55e' : pk.kind === 'ki' ? '#38bdf8' : '#fbbf24';
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(pk.x, y - 4, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(pk.x - 1.5, y - 6, 3, 2);
    }

    // Enemy attack telegraph rings / charge lines
    for (const e of this.enemies) {
      if (e.state !== 'windup') continue;
      const pendingCharge = (e as unknown as { pendingCharge?: boolean }).pendingCharge;
      if (pendingCharge) {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.72)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x + e.chargeDirX * 120, e.y + e.chargeDirY * 120);
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(e.x, e.y - 4, e.arch.radius + 10, 0, Math.PI * 2);
        ctx.stroke();
      }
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

    // Depth-sorted actors (NPCs, enemies, player)
    const drawList: { y: number; draw: () => void }[] = [];

    for (const npc of this.npcs) {
      if (!npc.visible) continue;
      drawList.push({
        y: npc.y,
        draw: () => {
          drawCharacterSprite(ctx, npc.character, npc.x, npc.y, npc.dir, npc.walkPhase, { time: this.time });
          // Quest/interact marker
          if (npc.dialogueId || npc.isTravelShrine) {
            const floatY = npc.y - 39 + Math.sin(this.time * 4 + npc.x) * 2;
            ctx.fillStyle = npc.isTravelShrine ? '#38bdf8' : '#fbbf24';
            ctx.font = 'bold 9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(npc.isTravelShrine ? '✦' : '!', npc.x, floatY);
          }
        },
      });
    }

    for (const e of this.enemies) {
      drawList.push({
        y: e.y,
        draw: () => {
          if (e.state === 'ko') ctx.globalAlpha = Math.max(0, e.koTimer / 0.45);
          drawEnemySprite(ctx, e.arch.sprite, e.x, e.y, e.dir, e.walkPhase, e.hurtFlash > 0, this.time);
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

    drawList.push({
      y: this.py,
      draw: () => {
        ctx.save();
        ctx.translate(this.px, this.py);
        ctx.scale(this.pScaleX, this.pScaleY);
        if (this.pInvuln > 0 && Math.floor(this.time * 18) % 2 === 0 && !this.pBlocking && this.pDodgeTimer <= 0) {
          ctx.globalAlpha = 0.5;
        }
        drawCharacterSprite(ctx, this.getPlayerSpriteId(), 0, 0, this.pdir, this.pWalk, {
          attacking: this.pAttackTimer > 0,
          attackStep: this.pAttackStep,
          charging: this.pCharging,
          hurtFlash: this.pHurtFlash > 0,
          blocking: this.pBlocking,
          kneeling: this.pKneeling,
          time: this.time,
        });
        ctx.restore();

        // Melee slash arc visual!
        if (this.pAttackTimer > 0) {
          const dv = this.dirVector(this.pdir);
          const ang = Math.atan2(dv.y, dv.x);
          ctx.save();
          ctx.translate(this.px, this.py - 12);
          ctx.strokeStyle = this.pTransformed ? '#4ade80' : this.pAttackStep === 3 ? '#fbbf24' : '#e0f2fe';
          ctx.lineWidth = this.pAttackStep === 3 ? 5 : 3;
          ctx.beginPath();
          ctx.arc(0, 0, this.pAttackStep === 3 ? 28 : 22, ang - 0.95, ang + 0.95);
          ctx.stroke();
          ctx.restore();
        }
      },
    });

    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) item.draw();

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
    ctx.restore();

    // Atmospheric time-of-day tint
    if (this.map.timeTint === 'dawn') {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.08)';
      ctx.fillRect(0, 0, this.viewW, this.viewH);
    } else if (this.map.timeTint === 'dusk') {
      ctx.fillStyle = 'rgba(234, 88, 12, 0.12)';
      ctx.fillRect(0, 0, this.viewW, this.viewH);
    }

    // Flash / Map Transition fade
    if (this.flashAlpha > 0.01) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = this.flashAlpha;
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

  private getActiveQuest(): { title: string; objective: string } {
    const flags = this.save.flags;
    for (const q of QUESTS) {
      if (q.kind !== 'main') continue;
      if (q.visibleWhenFlag && !flags[q.visibleWhenFlag]) continue;
      if (!flags[q.completedWhenFlag]) {
        return { title: q.title, objective: q.objective };
      }
    }
    return { title: 'Legacy Complete', objective: 'Explore secrets or start a new journey.' };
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
      powerLevel: this.save.stats.powerLevelNarrative,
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
      activeQuestTitle: q.title,
      activeQuestObjective: q.objective,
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
    };

    this.onHudUpdate(snap);
  }
}
