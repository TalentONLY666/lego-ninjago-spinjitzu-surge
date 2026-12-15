import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  BOSSES,
  CINEMATIC_SLOT_META,
  COMBO_DECAY_SEC,
  DEFAULT_CAMERA_ZOOM,
  MAX_CAMERA_ZOOM,
  META_TALENTS,
  MIN_CAMERA_ZOOM,
  NINJAS,
  ZONES,
  resolveDifficultyModifiers,
} from './config';
import { SoundEngine } from './audio/soundEngine';
import { CinematicDirector } from './cinematic/CinematicDirector';
import { DevStudioController } from './cinematic/DevStudioController';
import { CombatSystem } from './combat/skills';
import { SupportSystem } from './combat/supports';
import { EnemyManager } from './enemies/enemyManager';
import { FlowDirector } from './enemies/flowDirector';
import { WaveSpawner } from './enemies/spawner';
import { InputManager } from './input/inputManager';
import {
  createLegoEnemyMesh,
  createLegoNinjaMesh,
  createLegoSupportMesh,
  disposeMinifigCaches,
  type LegoCharacterRig,
  type LegoEnemyRig,
} from './lego/minifig';
import { disposeVfxTextures, LegoFxSystem } from './lego/particles';
import { disposeLegoTextures } from './lego/textures';
import { StorageManager } from './storage';
import type {
  BossKind,
  BossTransformEvent,
  BossTransformHudState,
  CinematicRequest,
  CinematicSlotId,
  CombatCallbacks,
  CustomDifficultyConfig,
  DamageNumberEvent,
  DifficultyId,
  ElementType,
  EnemyKind,
  EnemyState,
  FacilityState,
  GameMode,
  GamePhase,
  GameSettings,
  HudSnapshot,
  MetaSaveData,
  MinimapEnemyDot,
  NinjaId,
  PickupItem,
  PlayerDamageInfo,
  PlayerState,
  RunSummary,
  SupportCard,
  SupportId,
  SynergyId,
  UpgradeCard,
  UpgradeTalentId,
  WavePacingHudState,
} from './types';
import { FacilityManager } from './world/facilities';
import { LegoWorld } from './world/mapBuilder';
import { UIManager } from '../ui/UIManager';

const BASE_CAMERA_DISTANCE = 27;
const MAX_PICKUPS_ON_GROUND = 220;
const ELEMENT_COLORS: Record<ElementType, string> = {
  fire: '#ff6b35',
  lightning: '#60a5fa',
  ice: '#38bdf8',
  earth: '#f59e0b',
  energy: '#4ade80',
  wind: '#34d399',
  water: '#22d3ee',
  gold: '#facc15',
};

const ENEMY_BRICK_COLORS: Record<EnemyKind, string> = {
  skeleton: '#e2e8f0',
  serpentine: '#38bdf8',
  stone_charger: '#dc2626',
  bone_archer: '#cbd5e1',
  shadow_elite: '#7c3aed',
  treasure_goblin: '#facc15',
  blood_totem: '#ef4444',
  fang_altar: '#a3e635',
  shadow_pillar: '#a855f7',
  boss_samukai: '#f87171',
  boss_pythor: '#a855f7',
  boss_garmadon: '#3f3f46',
};

/**
 * 乐高幻影忍者：旋风电涌 — 游戏主控总装引擎
 * 串联 Three.js 渲染管线、3D 乐高人仔/古镇世界、战斗连携、敌人波次、双端输入、音频与战术 UI
 */
export class GameEngine {
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private nextHitSparkTime = 0;
  private spinTrailTime = 0;

  private readonly world: LegoWorld;
  private readonly facilityManager: FacilityManager;
  private readonly fxSystem: LegoFxSystem;
  private readonly combatSystem = new CombatSystem();
  private readonly supportSystem = new SupportSystem();
  private readonly enemyManager = new EnemyManager();
  private readonly flowDirector = new FlowDirector();
  private readonly waveSpawner = new WaveSpawner();
  private readonly soundEngine = new SoundEngine();
  private readonly inputManager: InputManager;
  private readonly storageManager = new StorageManager();
  private readonly uiManager: UIManager;
  private readonly cinematicDirector = new CinematicDirector();
  private readonly devStudio: DevStudioController;

  // 开发者模式 & 过场控制状态
  private devModeEnabled = false;
  private devCheatUsedThisRun = false;
  private devGodMode = false;
  private cinematicReturnPhase: 'playing' | 'dev_studio' | 'victory_summary' = 'playing';
  private cinematicFocusBossId: number | null = null;
  private cinematicAfterBanner: { text: string; color: string } | null = null;
  private studioPrevZoneId = 'dojo_plaza';

  private saveData: MetaSaveData;
  private phase: GamePhase = 'menu';
  private mode: GameMode = 'boss_10m';
  private difficulty: DifficultyId = 'standard';
  private ninjaId: NinjaId = 'kai';

  private player: PlayerState;
  private playerRig: LegoCharacterRig | null = null;
  private readonly enemyRigs = new Map<number, LegoEnemyRig>();
  private supportMesh: THREE.Group | null = null;
  private supportMeshId: SupportId | null = null;

  // 轻量飞行投射物 3D Mesh 池（我方手里剑/苦无 + 敌方骨箭/毒液弹）
  private readonly projRoot = new THREE.Group();
  private readonly projGeoStar = new THREE.OctahedronGeometry(0.28, 0);
  private readonly projGeoOrb = new THREE.SphereGeometry(0.22, 8, 8);
  private readonly projMatCache = new Map<string, THREE.MeshBasicMaterial>();
  private readonly activeProjMeshes = new Map<string, THREE.Mesh>();
  private readonly freeProjStarPool: THREE.Mesh[] = [];
  private readonly freeProjOrbPool: THREE.Mesh[] = [];

  // 拾取物与局内统计
  private pickups: PickupItem[] = [];
  private nextPickupId = 1;
  private elapsedSec = 0;
  private kills = 0;
  private combo = 0;
  private comboTimer = 0;
  private maxCombo = 0;
  private studsThisRun = 0;
  private recentKillsInZone = 0;
  private recentKillsDecayTimer = 0;
  private goblinsKilled = 0;
  private currentPacing: WavePacingHudState | null = null;
  private readonly forgeGuardIds = new Set<number>();

  // 横幅与弹窗数据
  private bannerText = '';
  private bannerColor = '#facc15';
  private bannerTimer = 0;
  private currentUpgradeCards: UpgradeCard[] = [];
  private currentSupportCards: SupportCard[] = [];
  private currentSummary: RunSummary | undefined = undefined;
  private pendingLevelUps = 0;

  // 相机与震动 & 受击闪白
  private shakeTimer = 0;
  private shakeIntensity = 0;
  private menuOrbitAngle = 0;
  private camTargetX = 0;
  private camTargetZ = 0;
  private currentCamZoom = DEFAULT_CAMERA_ZOOM;
  private playerHitFlashTimer = 0;
  private perfectDodgeBoostTimer = 0;
  private nextDamageFloatId = 900000;
  private bossTransformFreeze: {
    evt: BossTransformEvent;
    timer: number;
    duration: number;
  } | null = null;

  // 主循环句柄
  private rafId: number | null = null;
  private lastTimeMs = 0;
  private disposed = false;

  private readonly combatCallbacks: CombatCallbacks;

  constructor(container: HTMLElement) {
    this.container = container;
    this.saveData = this.storageManager.load();

    // 1. 初始化 WebGL 渲染器
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(
      Math.max(1, container.clientWidth),
      Math.max(1, container.clientHeight),
    );
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    // 2. 场景与斜俯视跟随相机
    this.scene = new THREE.Scene();
    const aspect =
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight);
    this.camera = new THREE.PerspectiveCamera(44, aspect, 0.5, 280);
    this.projRoot.name = 'ProjectilePoolRoot';
    this.scene.add(this.projRoot);

    // 3. 场景世界、设施、FX 粒子系统
    this.world = new LegoWorld(this.scene);
    this.facilityManager = new FacilityManager(this.scene);
    this.fxSystem = new LegoFxSystem(this.scene);

    // 4. 初始化默认玩家态
    this.player = this.combatSystem.reset('kai', 1, 0, 0, 1, 0);

    // 5. 输入、音频与 UI 门面
    this.inputManager = new InputManager(container);
    this.currentCamZoom = this.saveData.settings.cameraDistance;
    this.applySettings(this.saveData.settings);

    this.uiManager = new UIManager(container, this.saveData, {
      onStartRun: (mode, difficulty, ninjaId) =>
        this.startRun(mode, difficulty, ninjaId),
      onResume: () => this.resumeGame(),
      onRestart: () => this.startRun(this.mode, this.difficulty, this.ninjaId),
      onReturnToMenu: () => this.returnToMenu(),
      onPickUpgrade: (index) => this.pickUpgradeCard(index),
      onRerollUpgrades: () => this.rerollUpgradeCards(),
      onPickSupport: (index) => this.pickSupportCard(index),
      onToggleMap: () => this.toggleMap(),
      onTogglePause: () => this.togglePause(),
      onUpdateSettings: (settings) => this.updateAndSaveSettings(settings),
      onToggleFlowDirector: (enabled) => {
        this.updateAndSaveSettings({
          ...this.saveData.settings,
          flowDirectorEnabled: enabled,
        });
      },
      onUpdateCustomDifficulty: (partial) => this.handleUpdateCustomDifficulty(partial),
      onResetCustomDifficulty: () => this.handleResetCustomDifficulty(),
      onZoomStep: (delta) => this.adjustCameraZoom(delta),
      onZoomReset: () => this.resetCameraZoom(),
      onUpgradeTalent: (id) => this.handleUpgradeTalent(id),
      onRefundTalents: () => this.handleRefundTalents(),
      onEnterDevStudio: () => this.enterDevStudio(),
      onToggleDevMode: () => {
        this.setDevModeEnabled(!this.devModeEnabled);
        this.soundEngine.playSfx('ui_click');
      },
      onExitDevStudio: () => this.exitDevStudio(),
      onStudioSelectSlot: (slotId) => this.devStudio.selectSlot(slotId),
      onStudioSelectZone: (zoneId) => this.devStudio.selectZone(zoneId),
      onStudioSelectPose: (pose) => this.devStudio.setPose(pose),
      onStudioToggleFrozen: () => this.devStudio.toggleFrozen(),
      onStudioApplyKeyframe: (kf) => this.devStudio.applyKeyframe(kf),
      onStudioResetCamera: () => this.devStudio.resetCamera(),
      onStudioCaptureCurrent: () => this.devStudio.captureCurrentFrame(),
      onStudioCapturePair: () => this.devStudio.captureStartAndEndPair(),
      onStudioPreview3D: () => this.previewStudioCinematic(true),
      onStudioPreviewBest: () => this.previewStudioCinematic(false),
      onStudioBindLocalVideo: (slotId, file) => this.bindStudioLocalVideo(slotId, file),
      onStudioClearLocalVideo: (slotId) => {
        this.cinematicDirector.clearLocalVideoOverride(slotId);
        this.devStudio.refreshVideoStatus();
      },
      onDevSpawnBoss: (bossKind) => this.devSpawnBoss(bossKind),
      onDevTriggerVictory: () => this.devTriggerVictory(),
      onDevToggleGodMode: () => this.devToggleGodMode(),
      onDevLevelUp: () => this.devLevelUp(),
      onDevDamageBoss: () => this.devDamageBoss(),
      onDevCaptureBattle1080p: () => this.devCaptureBattleScreenshot(),
      onPlayUiSfx: () => this.soundEngine.playSfx('ui_click'),
    });

    this.devStudio = new DevStudioController(
      this.scene,
      this.camera,
      this.renderer,
      this.container,
      this.fxSystem,
      this.cinematicDirector,
      (studioState) => this.uiManager.updateDevStudioState(studioState),
    );

    const urlDev =
      typeof window !== 'undefined' &&
      (new URLSearchParams(window.location.search).get('dev') === '1' ||
        new URLSearchParams(window.location.search).get('dev') === 'true' ||
        window.location.hash === '#dev' ||
        window.location.hash === '#dev=1');
    this.setDevModeEnabled(urlDev);
    window.addEventListener('keydown', this.handleGlobalKeyDown, true);

    // 6. 构建跨模块战斗回调契约
    this.combatCallbacks = {
      onDamageNumber: (evt) => this.handleDamageNumber(evt),
      onHitEnemy: (enemy, _damage, element, isCrit) => {
        if (this.elapsedSec < this.nextHitSparkTime) return;
        this.nextHitSparkTime = this.elapsedSec + 0.035;
        const y = (enemy.visualY ?? 0) + (enemy.isBoss ? 1.45 : 0.9);
        this.fxSystem.spawnSparkBurst(enemy.x, y, enemy.z, ELEMENT_COLORS[element], isCrit ? 12 : 6, 5, 13);
        if (isCrit) this.fxSystem.spawnSparkBurst(enemy.x, y, enemy.z, '#fff7cf', 5, 7, 16);
      },
      onKillEnemy: (enemy) => this.handleKillEnemy(enemy),
      onSynergyTriggered: (_id, _dmg, _x, _z) => this.handleSynergyTriggered(_id),
      onSpawnFx: (fxType, params) => this.dispatchSpawnFx(fxType, params),
      onScreenShake: (intensity) => this.triggerScreenShake(intensity),
      onPlaySfx: (sfx) => {
        if (sfx === 'boss_spawn' && this.saveData.settings.cinematicsEnabled) return;
        this.soundEngine.playSfx(sfx);
      },
      onBanner: (text, color) => this.showBanner(text, color ?? '#facc15'),
    };

    window.addEventListener('resize', this.handleResize);
    this.handleResize();
    this.uiManager.showScreen('menu');

    // 启动主循环
    this.lastTimeMs = performance.now();
    this.loop(this.lastTimeMs);
  }

  // ============================================================
  // 生命周期与局内状态切换
  // ============================================================

  startRun(mode: GameMode, difficulty: DifficultyId, ninjaId: NinjaId): void {
    this.clearRunEntities();

    this.mode = mode;
    this.difficulty = difficulty;
    this.ninjaId = ninjaId;

    // 读取局外永久天赋加成
    const t = this.saveData.talents;
    const metaHpBonus = (t.hp ?? 0) * META_TALENTS.hp.bonusPerLevel;
    const metaAttackMult =
      1 + ((t.attack ?? 0) * META_TALENTS.attack.bonusPerLevel) / 100;
    const metaMagnetBonus = (t.magnet ?? 0) * META_TALENTS.magnet.bonusPerLevel;
    const metaSpeedMult =
      1 + ((t.speed ?? 0) * META_TALENTS.speed.bonusPerLevel) / 100;
    const metaRevives = t.revive ?? 0;

    this.player = this.combatSystem.reset(
      ninjaId,
      metaAttackMult,
      metaHpBonus,
      metaMagnetBonus,
      metaSpeedMult,
      metaRevives,
    );
    this.supportSystem.reset();
    this.enemyManager.reset(ninjaId);
    this.flowDirector.reset(this.saveData.settings.flowDirectorEnabled);
    this.waveSpawner.reset(mode, difficulty, this.saveData.customDifficulty);
    this.facilityManager.reset();

    // 生成玩家乐高人仔
    this.playerRig = createLegoNinjaMesh(ninjaId);
    this.playerRig.group.position.set(this.player.x, 0, this.player.z);
    this.scene.add(this.playerRig.group);

    this.camTargetX = this.player.x;
    this.camTargetZ = this.player.z;

    this.elapsedSec = 0;
    this.kills = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.maxCombo = 0;
    this.studsThisRun = 0;
    this.recentKillsInZone = 0;
    this.recentKillsDecayTimer = 0;
    this.goblinsKilled = 0;
    this.currentPacing = null;
    this.pendingLevelUps = 0;
    this.currentUpgradeCards = [];
    this.currentSupportCards = [];
    this.currentSummary = undefined;
    this.shakeTimer = 0;
    this.shakeIntensity = 0;
    this.playerHitFlashTimer = 0;
    this.perfectDodgeBoostTimer = 0;
    this.bossTransformFreeze = null;
    this.devCheatUsedThisRun = false;
    this.devGodMode = false;
    this.uiManager.setDevGodMode(false);

    const modeLabel = mode === 'boss_10m' ? '10分钟 Boss 决战' : '无尽波次挑战';
    const ninjaCfg = NINJAS[ninjaId];
    const startBanner = {
      text: `${ninjaCfg.name} 出击！目标：${modeLabel}`,
      color: ninjaCfg.accentColor,
    };

    if (this.saveData.settings.cinematicsEnabled) {
      this.syncPlayerRig(0);
      this.world.update(0, this.player.x, this.player.z);
      const slotId = `intro_${ninjaId}` as CinematicSlotId;
      const meta = CINEMATIC_SLOT_META[slotId];
      this.cinematicAfterBanner = startBanner;
      this.playCinematic(
        {
          kind: 'intro',
          slotId,
          ninjaId,
          focusX: this.player.x,
          focusZ: this.player.z,
          focusFacing: this.player.facing,
          title: meta.title,
          subtitle: meta.subtitle,
          accentColor: meta.accentColor,
          badge: meta.badge,
        },
        'playing',
      );
      return;
    }

    this.phase = 'playing';
    this.inputManager.setInGame(true);
    this.soundEngine.setLowHpWarning(false);
    this.soundEngine.setPaused(false);
    this.soundEngine.setBgmTrack('normal', 1);
    this.soundEngine.startBgm();
    this.showBanner(startBanner.text, startBanner.color);
    this.syncHudSnapshot();
  }

  /** 与 HUD 的最高血量优先不同，配乐跟随最后登场且仍存活的 Boss。 */
  private syncBattleBgm(): void {
    if (this.phase !== 'playing' && this.phase !== 'support_pick') return;
    const enemies = this.enemyManager.enemies;
    // 敌人按生成顺序追加，清理阵亡单位时保持相对顺序。
    for (let i = enemies.length - 1; i >= 0; i--) {
      const boss = enemies[i];
      if (!boss.isBoss || boss.hp <= 0) continue;
      const kind = boss.kind;
      if (kind !== 'boss_samukai' && kind !== 'boss_pythor' && kind !== 'boss_garmadon') continue;

      // 萨穆凯仅更新 AI 内部阶段，transformStage 会停在初始值 1。
      const hp = boss.hp / Math.max(1, boss.maxHp);
      const hpStage = hp <= 0.35 ? 3 : hp <= 0.7 ? 2 : 1;
      const stage = boss.transformStage;
      const intensity = !stage || (kind === 'boss_samukai' && stage === 1) ? hpStage : stage;
      this.soundEngine.setBgmTrack(kind, intensity);
      return;
    }
    this.soundEngine.setBgmTrack('normal', 1);
  }

  private returnToMenu(): void {
    this.cinematicDirector.skip();
    this.devStudio.exit();
    this.clearRunEntities();
    this.phase = 'menu';
    this.soundEngine.stopBgm();
    this.inputManager.setInGame(false);
    this.soundEngine.setLowHpWarning(false);
    this.soundEngine.setPaused(true);
    this.uiManager.setSaveData(this.saveData);
    this.uiManager.showScreen('menu');
  }

  private resumeGame(): void {
    if (this.phase === 'paused' || this.phase === 'map') {
      this.phase = 'playing';
      this.inputManager.setInGame(true);
      this.soundEngine.setPaused(false);
      this.syncHudSnapshot();
    }
  }

  private togglePause(): void {
    if (this.uiManager.closeTopOverlay()) {
      return;
    }
    if (this.phase === 'menu' || this.phase === 'victory' || this.phase === 'gameover') {
      return;
    }
    if (this.phase === 'map') {
      this.resumeGame();
      return;
    }
    if (this.phase === 'playing') {
      this.phase = 'paused';
      this.inputManager.setInGame(false);
      this.soundEngine.setPaused(true);
      this.syncHudSnapshot();
    } else if (this.phase === 'paused') {
      this.resumeGame();
    }
  }

  private toggleMap(): void {
    if (this.phase === 'playing') {
      this.phase = 'map';
      this.inputManager.setInGame(false);
      this.soundEngine.setPaused(true);
      this.syncHudSnapshot();
    } else if (this.phase === 'map') {
      this.resumeGame();
    }
  }

  private finishRun(victory: boolean): void {
    if (this.phase === 'victory' || this.phase === 'gameover') return;
    if (victory && this.saveData.settings.cinematicsEnabled) {
      const slotId = `victory_${this.ninjaId}` as CinematicSlotId;
      const meta = CINEMATIC_SLOT_META[slotId];
      this.playCinematic(
        {
          kind: 'victory',
          slotId,
          ninjaId: this.ninjaId,
          focusX: this.player.x,
          focusZ: this.player.z,
          focusFacing: this.player.facing,
          title: meta.title,
          subtitle: meta.subtitle,
          accentColor: meta.accentColor,
          badge: meta.badge,
        },
        'victory_summary',
      );
      return;
    }
    this.finalizeFinishRun(victory);
  }

  private finalizeFinishRun(victory: boolean): void {
    if (this.phase === 'victory' || this.phase === 'gameover') return;

    const diffMult = resolveDifficultyModifiers(
      this.difficulty,
      this.saveData.customDifficulty,
    ).studsMult;
    const clearBonus = victory ? Math.round(150 * diffMult) : 0;
    const totalStuds = this.studsThisRun + clearBonus;
    this.studsThisRun = totalStuds;

    const summary: RunSummary = {
      mode: this.mode,
      difficulty: this.difficulty,
      ninjaId: this.ninjaId,
      victory,
      elapsedSec: this.elapsedSec,
      level: this.player.level,
      kills: this.kills,
      maxCombo: this.maxCombo,
      studsEarned: this.devCheatUsedThisRun ? 0 : totalStuds,
      peakDps: this.flowDirector.getPeakDps(),
      secondWindCount: this.player.secondWindCount,
      goblinsKilled: this.goblinsKilled,
      defeatedBy: victory ? undefined : this.enemyManager.getLastDamageSource(),
      flowDirectorEnabled: this.saveData.settings.flowDirectorEnabled,
      devModeRun: this.devCheatUsedThisRun,
      skills: this.combatSystem.getSkills(),
      synergies: this.combatSystem.getSynergies(),
      support: this.supportSystem.getState()?.id ?? null,
      mods: { ...this.player.mods },
    };

    this.currentSummary = summary;
    if (!this.devCheatUsedThisRun) {
      this.saveData = this.storageManager.recordRun(this.saveData, summary);
      this.uiManager.setSaveData(this.saveData);
    }

    this.phase = victory ? 'victory' : 'gameover';
    this.soundEngine.stopBgm();
    this.inputManager.setInGame(false);
    this.soundEngine.setLowHpWarning(false);
    this.soundEngine.setPaused(true);
    this.soundEngine.playSfx(victory ? 'victory' : 'gameover');
    this.syncHudSnapshot();
  }

  // ============================================================
  // 升级 / 支援三选一逻辑
  // ============================================================

  private openLevelUpModal(): void {
    this.currentUpgradeCards = this.combatSystem.rollUpgradeCards(this.player);
    this.phase = 'levelup';
    this.inputManager.setInGame(false);
    this.soundEngine.setPaused(true);
    this.soundEngine.playSfx('levelup');
    this.syncHudSnapshot();
  }

  private pickUpgradeCard(index: 0 | 1 | 2): void {
    if (this.phase !== 'levelup') return;
    const card = this.currentUpgradeCards[index];
    if (!card) return;

    this.combatSystem.applyUpgradeCard(
      this.player,
      card,
      this.combatCallbacks,
    );
    this.flowDirector.notifyPowerSpike(12);
    this.soundEngine.playSfx('upgrade_pick');
    this.currentUpgradeCards = [];

    if (this.pendingLevelUps > 0) {
      this.pendingLevelUps -= 1;
      this.openLevelUpModal();
      return;
    }

    this.phase = 'playing';
    this.inputManager.setInGame(true);
    this.soundEngine.setPaused(false);
    this.syncHudSnapshot();
  }

  private rerollUpgradeCards(): void {
    if (this.phase !== 'levelup' || this.player.rerollsLeft <= 0) return;
    this.player.rerollsLeft -= 1;
    this.currentUpgradeCards = this.combatSystem.rollUpgradeCards(this.player);
    this.soundEngine.playSfx('ui_click');
    this.syncHudSnapshot();
  }

  private openSupportPickModal(): void {
    this.currentSupportCards = this.supportSystem.rollSupportCards();
    this.phase = 'support_pick';
    this.inputManager.setInGame(false);
    this.soundEngine.setPaused(true);
    this.syncHudSnapshot();
  }

  private pickSupportCard(index: 0 | 1 | 2): void {
    if (this.phase !== 'support_pick') return;
    const card = this.currentSupportCards[index];
    if (!card) return;

    this.supportSystem.applySupportCard(
      card,
      this.player,
      this.combatCallbacks,
    );
    this.flowDirector.notifyPowerSpike(12);
    this.currentSupportCards = [];
    this.phase = 'playing';
    this.inputManager.setInGame(true);
    this.soundEngine.setPaused(false);
    this.syncHudSnapshot();
  }

  // ============================================================
  // 设置与局外天赋操作
  // ============================================================

  private applySettings(settings: GameSettings): void {
    this.soundEngine.applySettings(settings);
    this.cinematicDirector.setSfxVolume(settings.sfxVolume);
    this.world.setQuality(settings.quality);
    if (settings.bloomEnabled && !this.composer) {
      const composer = new EffectComposer(this.renderer);
      composer.addPass(new RenderPass(this.scene, this.camera));
      const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
      composer.addPass(new UnrealBloomPass(size, 0.42, 0.36, 0.82));
      composer.addPass(new OutputPass());
      this.composer = composer;
    } else if (!settings.bloomEnabled) {
      this.disposeComposer();
    }
    this.fxSystem.setPixelRatio(this.renderer.getPixelRatio());
    this.inputManager.setTouchMode(settings.showTouchControls);
    this.flowDirector.setEnabled(settings.flowDirectorEnabled);
  }

  private updateAndSaveSettings(settings: GameSettings): void {
    this.saveData = this.storageManager.updateSettings(this.saveData, settings);
    this.applySettings(this.saveData.settings);
    this.uiManager.setSaveData(this.saveData);
    if (this.phase !== 'menu') {
      this.syncHudSnapshot();
    }
  }

  private handleUpdateCustomDifficulty(partial: Partial<CustomDifficultyConfig>): void {
    this.saveData = this.storageManager.updateCustomDifficulty(this.saveData, partial);
    this.uiManager.setSaveData(this.saveData);
  }

  private handleResetCustomDifficulty(): void {
    this.saveData = this.storageManager.resetCustomDifficulty(this.saveData);
    this.uiManager.setSaveData(this.saveData);
  }

  private adjustCameraZoom(delta: number): void {
    const nextDist = Math.max(
      MIN_CAMERA_ZOOM,
      Math.min(MAX_CAMERA_ZOOM, this.saveData.settings.cameraDistance + delta),
    );
    if (Math.abs(nextDist - this.saveData.settings.cameraDistance) > 0.001) {
      this.updateAndSaveSettings({
        ...this.saveData.settings,
        cameraDistance: Number(nextDist.toFixed(2)),
      });
    }
  }

  private resetCameraZoom(): void {
    if (Math.abs(this.saveData.settings.cameraDistance - DEFAULT_CAMERA_ZOOM) > 0.001) {
      this.updateAndSaveSettings({
        ...this.saveData.settings,
        cameraDistance: DEFAULT_CAMERA_ZOOM,
      });
    }
  }

  private handleUpgradeTalent(id: UpgradeTalentId): void {
    this.saveData = this.storageManager.upgradeTalent(this.saveData, id);
    this.uiManager.setSaveData(this.saveData);
    this.soundEngine.playSfx('upgrade_pick');
  }

  private handleRefundTalents(): void {
    this.saveData = this.storageManager.refundAllTalents(this.saveData);
    this.uiManager.setSaveData(this.saveData);
    this.soundEngine.playSfx('ui_click');
  }

  // ============================================================
  // 过场动画与开发者模式（摄影棚 / 局内调试）
  // ============================================================

  private setDevModeEnabled(enabled: boolean): void {
    this.devModeEnabled = enabled;
    this.uiManager.setDevModeEnabled(enabled);
    if (!enabled && this.phase === 'dev_studio') {
      this.exitDevStudio();
    }
  }

  private readonly handleGlobalKeyDown = (e: KeyboardEvent): void => {
    if (this.disposed) return;

    if (e.key === 'F9') {
      e.preventDefault();
      this.setDevModeEnabled(!this.devModeEnabled);
      this.soundEngine.playSfx('ui_click');
      if (this.phase === 'playing') {
        this.showBanner(
          this.devModeEnabled ? '🛠️ 开发者模式已解锁（调试局不入真实存档）' : '开发者模式已关闭',
          '#38bdf8',
        );
      }
      return;
    }

    if (
      this.phase === 'cinematic' &&
      (e.key === ' ' || e.key === 'Escape' || e.key === 'Enter')
    ) {
      e.preventDefault();
      e.stopPropagation();
      this.cinematicDirector.skip();
    }
  };

  private enterDevStudio(): void {
    if (!this.devModeEnabled) return;
    this.clearRunEntities();
    this.phase = 'dev_studio';
    this.soundEngine.stopBgm();
    this.inputManager.setInGame(false);
    this.soundEngine.setLowHpWarning(false);
    this.soundEngine.setPaused(true);
    this.devStudio.enter('intro_kai');
    this.uiManager.showScreen('dev_studio');
  }

  private exitDevStudio(): void {
    this.cinematicDirector.skip();
    this.devStudio.exit();
    this.phase = 'menu';
    this.inputManager.setInGame(false);
    this.soundEngine.setPaused(true);
    this.uiManager.setSaveData(this.saveData);
    this.uiManager.showScreen('menu');
  }

  private previewStudioCinematic(forceRealtime3D: boolean): void {
    if (this.phase !== 'dev_studio') return;
    const req = this.devStudio.buildPreviewRequest();
    this.playCinematic(req, 'dev_studio', forceRealtime3D);
  }

  private bindStudioLocalVideo(slotId: CinematicSlotId, file: File): void {
    const url = URL.createObjectURL(file);
    this.cinematicDirector.setLocalVideoOverride(slotId, url, file.name);
    this.devStudio.refreshVideoStatus();
  }

  private triggerBossIntroCinematic(boss: EnemyState): void {
    const kind = boss.kind as BossKind;
    const meta = CINEMATIC_SLOT_META[kind];
    if (!meta) return;
    this.cinematicFocusBossId = boss.id;
    this.playCinematic(
      {
        kind: 'boss_intro',
        slotId: kind,
        bossKind: kind,
        focusX: boss.x,
        focusZ: boss.z,
        focusFacing: Math.atan2(this.player.x - boss.x, this.player.z - boss.z),
        title: meta.title,
        subtitle: meta.subtitle,
        accentColor: meta.accentColor,
        badge: meta.badge,
      },
      'playing',
    );
  }

  private playCinematic(
    req: CinematicRequest,
    returnPhase: 'playing' | 'dev_studio' | 'victory_summary',
    forceRealtime3D = false,
  ): void {
    this.cinematicReturnPhase = returnPhase;
    this.phase = 'cinematic';
    this.inputManager.setInGame(false);
    this.soundEngine.setLowHpWarning(false);
    this.soundEngine.setPaused(true);
    this.soundEngine.stopBgm();
    this.uiManager.showScreen('cinematic');

    this.cinematicDirector.start(
      req,
      this.uiManager.getCinematicOverlay(),
      {
        onScreenShake: (intensity) => this.triggerScreenShake(intensity),
        onComplete: () => {
          this.cinematicFocusBossId = null;

          if (this.cinematicReturnPhase === 'dev_studio') {
            this.phase = 'dev_studio';
            this.uiManager.showScreen('dev_studio');
            return;
          }

          if (this.cinematicReturnPhase === 'victory_summary') {
            this.finalizeFinishRun(true);
            return;
          }

          // 返回战斗：赋予 1 秒结束保护无敌，防止开局或 Boss 登场贴脸暴毙
          this.player.invulnTimer = Math.max(this.player.invulnTimer, 1.0);
          this.phase = 'playing';
          this.inputManager.setInGame(true);
          this.soundEngine.setPaused(false);
          this.syncBattleBgm();
          this.soundEngine.startBgm();
          if (this.cinematicAfterBanner) {
            this.showBanner(
              this.cinematicAfterBanner.text,
              this.cinematicAfterBanner.color,
            );
            this.cinematicAfterBanner = null;
          }
          this.syncHudSnapshot();
        },
      },
      forceRealtime3D,
    );
  }

  private devSpawnBoss(bossKind: BossKind): void {
    if (!this.devModeEnabled || this.phase !== 'playing') return;
    this.devCheatUsedThisRun = true;

    const angle = this.player.facing;
    const rawX = this.player.x + Math.sin(angle) * 14;
    const rawZ = this.player.z + Math.cos(angle) * 14;
    const pos = this.world.resolveMovement(rawX, rawZ, 1.8);
    const diff = resolveDifficultyModifiers(
      this.difficulty,
      this.saveData.customDifficulty,
    );

    const boss = this.enemyManager.spawnBoss(
      bossKind,
      pos.x,
      pos.z,
      diff.enemyHpMult,
      diff.enemyDamageMult,
      this.combatCallbacks,
    );
    this.syncPlayerRig(0);
    this.syncEnemyRigs(0);

    if (this.saveData.settings.cinematicsEnabled) {
      this.triggerBossIntroCinematic(boss);
    } else {
      this.syncBattleBgm();
      this.showBanner(`🛠️ 调试召唤：${BOSSES[bossKind].name}`, '#c084fc');
    }
  }

  private devTriggerVictory(): void {
    if (!this.devModeEnabled || this.phase !== 'playing') return;
    this.devCheatUsedThisRun = true;
    this.finishRun(true);
  }

  private devToggleGodMode(): void {
    if (!this.devModeEnabled || this.phase !== 'playing') return;
    this.devCheatUsedThisRun = true;
    this.devGodMode = !this.devGodMode;
    this.uiManager.setDevGodMode(this.devGodMode);
    this.showBanner(
      this.devGodMode ? '🛠️ 调试无敌已开启（本局不计入真实存档）' : '🛠️ 调试无敌已关闭',
      '#38bdf8',
    );
  }

  private devLevelUp(): void {
    if (!this.devModeEnabled || this.phase !== 'playing') return;
    this.devCheatUsedThisRun = true;
    this.player.level += 1;
    this.player.xp = 0;
    this.player.xpToNext = Math.round(this.player.xpToNext * 1.15);
    this.soundEngine.playSfx('levelup');
    this.openLevelUpModal();
  }

  private devDamageBoss(): void {
    if (!this.devModeEnabled || this.phase !== 'playing') return;
    const boss = this.enemyManager.enemies.find((e) => e.isBoss && e.hp > 0);
    if (!boss) {
      this.showBanner('🛠️ 当前场上没有存活 Boss，请先召唤 Boss', '#fca5a5');
      return;
    }
    if (boss.invulnerable) {
      this.showBanner('⚡ Boss 正在无敌形态蜕变中，请待变身结束', '#38bdf8');
      return;
    }
    this.devCheatUsedThisRun = true;
    const dmg = Math.max(1, Math.round(boss.maxHp * 0.35));
    boss.hp = Math.max(1, boss.hp - dmg);
    boss.flashTimer = 0.16;
    this.soundEngine.playSfx('hit');
    this.showBanner(`🛠️ 已削减 ${boss.bossName ?? 'Boss'} 35% 生命值`, '#fde047');
  }

  private devCaptureBattleScreenshot(): void {
    if (!this.devModeEnabled) return;
    let ok = false;
    try {
      this.resizeView(1920, 1080, 1);
      this.renderFrame(0);
      const link = document.createElement('a');
      link.download = `battle_${this.ninjaId}_${Math.floor(this.elapsedSec)}s.png`;
      link.href = this.renderer.domElement.toDataURL('image/png');
      link.click();
      ok = true;
    } catch {
      ok = false;
    } finally {
      this.handleResize();
    }
    if (this.phase === 'playing') {
      this.showBanner(
        ok ? '📸 已导出 1920×1080 纯净战局截图' : '❌ 战局截图失败',
        '#34d399',
      );
    }
  }

  // ============================================================
  // 主循环
  // ============================================================

  private readonly loop = (nowMs: number): void => {
    if (this.disposed) return;

    const rawDt = (nowMs - this.lastTimeMs) / 1000;
    this.lastTimeMs = nowMs;
    const dt = Math.min(Math.max(rawDt, 0), 0.05);

    this.tick(dt);
    this.renderFrame(dt);

    this.rafId = requestAnimationFrame(this.loop);
  };

  private tick(dt: number): void {
    const input = this.inputManager.consumeInput();

    // 滚轮 / +/- / 双指捏合 / 0键复位镜距（过场与摄影棚中交由各自控制器接管）
    if (this.phase !== 'dev_studio' && this.phase !== 'cinematic') {
      if (input.resetZoomPressed) {
        this.resetCameraZoom();
      } else if (Math.abs(input.zoomDelta) > 0.001) {
        this.adjustCameraZoom(input.zoomDelta);
      }
    }

    // 主菜单：渲染古镇巡游预览背景
    if (this.phase === 'menu') {
      this.menuOrbitAngle += dt * 0.14;
      const dist = 34;
      this.camera.position.set(
        Math.sin(this.menuOrbitAngle) * dist,
        24,
        Math.cos(this.menuOrbitAngle) * dist,
      );
      this.camera.lookAt(0, 1.5, 0);
      this.world.update(dt, 0, 0);
      return;
    }

    // 开发者摄影棚摆拍模式
    if (this.phase === 'dev_studio') {
      this.devStudio.update(dt);
      const focus = this.devStudio.getActorFocus();
      const zId = this.devStudio.getState().zoneId;
      if (zId !== this.studioPrevZoneId) {
        this.studioPrevZoneId = zId;
      }
      this.world.update(dt, focus.x, focus.z);
      this.fxSystem.update(dt);
      return;
    }

    // 电影过场演出模式（暂停战斗与计时）
    if (this.phase === 'cinematic') {
      const req = this.cinematicDirector.getCurrentRequest();
      const focusX = req?.focusX ?? this.player.x;
      const focusZ = req?.focusZ ?? this.player.z;
      const ninjaRig =
        this.cinematicReturnPhase === 'dev_studio'
          ? this.devStudio.getNinjaRig()
          : this.playerRig;
      const bossRig =
        this.cinematicReturnPhase === 'dev_studio'
          ? this.devStudio.getBossRig()
          : this.cinematicFocusBossId !== null
            ? (this.enemyRigs.get(this.cinematicFocusBossId) ?? null)
            : null;
      this.cinematicDirector.update(dt, this.camera, ninjaRig, bossRig, this.fxSystem);
      this.world.update(dt, focusX, focusZ);
      this.fxSystem.update(dt);
      return;
    }

    // 全局快捷键处理
    if (input.togglePausePressed) {
      this.togglePause();
      return;
    }
    if (input.toggleMapPressed && (this.phase === 'playing' || this.phase === 'map')) {
      this.toggleMap();
      return;
    }

    // 三选一界面快捷键 1/2/3 与 R 重抽
    if (this.phase === 'levelup') {
      if (input.rerollPressed) {
        this.rerollUpgradeCards();
      } else if (input.pickCardIndex !== null) {
        this.pickUpgradeCard(input.pickCardIndex);
      }
      this.updateCamera(dt);
      return;
    }

    if (this.phase === 'support_pick') {
      if (input.pickCardIndex !== null) {
        this.pickSupportCard(input.pickCardIndex);
      }
      this.updateCamera(dt);
      return;
    }

    if (this.phase !== 'playing') {
      this.updateCamera(dt);
      return;
    }

    // 形态变换 1.25s 全局短暂时停（冻结小怪/弹幕/计时，双方无敌 + 镜头聚焦特写）
    if (this.bossTransformFreeze) {
      this.stepBossTransformFreeze(dt);
      this.syncBattleBgm();
      return;
    }

    // ------------------ 进行中核心更新 ------------------
    this.elapsedSec += dt;

    // 1. 触发主动能力：Space 瞬步、Q 旋风、E 设施交互
    if (input.dashPressed) {
      this.combatSystem.triggerDash(
        this.player,
        input.moveX,
        input.moveZ,
        this.ninjaId,
        this.combatCallbacks,
      );
    }
    if (input.spinjitzuPressed) {
      this.combatSystem.triggerSpinjitzu(
        this.player,
        this.ninjaId,
        this.combatCallbacks,
      );
    }
    if (input.interactPressed) {
      const triggered = this.facilityManager.tryInteract(
        this.player.x,
        this.player.z,
      );
      if (triggered) {
        this.soundEngine.playSfx('facility_start');
        this.showBanner(`启动设施事件：${triggered.name}`, '#38bdf8');
      }
    }

    // 2. 玩家移动与世界碰撞推挤
    this.updatePlayerMovement(dt, input.moveX, input.moveZ);

    // 3. 战斗技能与第 5 格援护更新
    const dmgAdapter = (
      enemy: EnemyState,
      dmg: number,
      elem: ElementType,
      isCrit?: boolean,
      isSynergy?: boolean,
    ): void => {
      const res = this.enemyManager.damageEnemy(
        enemy,
        dmg,
        elem,
        this.player,
        this.combatCallbacks,
        isCrit,
        isSynergy,
      );
      if (res.finalDamage > 0) {
        this.flowDirector.recordDamage(res.finalDamage);
      }
    };

    this.combatSystem.update(
      dt,
      this.player,
      this.enemyManager.enemies,
      this.combatCallbacks,
      dmgAdapter,
    );

    this.supportSystem.update(
      dt,
      this.player,
      this.enemyManager.enemies,
      this.combatCallbacks,
      (enemy, dmg, elem) => dmgAdapter(enemy, dmg, elem, false, false),
    );

    // 4. 温和心流导演、波次折线节奏与敌人/Boss AI 更新
    const flowOut = this.flowDirector.update(
      dt,
      this.player.hp / Math.max(1, this.player.maxHp),
    );
    const waveResult = this.waveSpawner.update(
      dt,
      this.elapsedSec,
      this.player.x,
      this.player.z,
      this.world,
      this.enemyManager,
      this.combatCallbacks,
      flowOut,
    );
    this.currentPacing = waveResult.pacing;
    if (waveResult.spawnBreatherHeal) {
      const a = Math.random() * Math.PI * 2;
      const clamped = this.world.clampToArena(
        this.player.x + Math.cos(a) * 4.5,
        this.player.z + Math.sin(a) * 4.5,
        2,
      );
      this.spawnPickup('heal', 18, clamped.x, clamped.z);
    }

    if (this.devGodMode) {
      this.player.invulnTimer = Math.max(this.player.invulnTimer, 0.25);
    }

    this.enemyManager.update(
      dt,
      this.player,
      this.world,
      this.combatCallbacks,
      (info) => this.handlePlayerDamaged(info),
      () => {},
      () => this.handlePerfectDodge(),
      (evt) => this.startBossTransformFreeze(evt),
    );

    // 若玩家死亡且无复活次数 -> 结算失败
    if (this.player.hp <= 0 && this.player.revivesLeft <= 0) {
      this.finishRun(false);
      return;
    }

    // 若 10 分钟模式击杀终极 Boss 加满都 -> 通关胜利
    if (waveResult.victoryTriggered) {
      this.finishRun(true);
      return;
    }

    // 若当帧刷出了阶段/无尽 Boss -> 同步 Boss 3D 模型后触发 Boss 登场过场动画
    if (waveResult.spawnedBoss && this.saveData.settings.cinematicsEnabled) {
      this.syncPlayerRig(dt);
      this.syncEnemyRigs(0);
      this.triggerBossIntroCinematic(waveResult.spawnedBoss);
      return;
    }

    // 5. 设施事件推进
    if (this.recentKillsDecayTimer > 0) {
      this.recentKillsDecayTimer -= dt;
      if (this.recentKillsDecayTimer <= 0) {
        this.recentKillsInZone = 0;
      }
    }
    this.facilityManager.update(
      dt,
      this.player.x,
      this.player.z,
      this.recentKillsInZone,
      (fac) => this.handleFacilitySpawnGuard(fac),
      (fac) => this.handleFacilityCompleted(fac),
    );

    // 6. 地面掉落物磁吸与经验/Studs 拾取
    this.updatePickups(dt);
    this.syncBattleBgm();

    // 7. 3D 实体同步：玩家、敌人、第5格援护、飞行投射物、古镇世界与粒子特效
    this.syncPlayerRig(dt);
    this.syncEnemyRigs(dt);
    this.syncSupportMesh(dt);
    this.syncProjectiles(dt);
    this.world.update(dt, this.player.x, this.player.z);
    this.fxSystem.update(dt);

    // 8. 计时衰减：连击、横幅、相机跟随、伤害飘字、HUD 同步
    if (this.perfectDodgeBoostTimer > 0) {
      this.perfectDodgeBoostTimer = Math.max(0, this.perfectDodgeBoostTimer - dt);
    }
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer <= 0) {
        this.combo = 0;
      }
    }
    if (this.bannerTimer > 0) {
      this.bannerTimer = Math.max(0, this.bannerTimer - dt);
      if (this.bannerTimer <= 0) {
        this.bannerText = '';
      }
    }

    this.updateCamera(dt);

    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.uiManager.renderDamageNumbers(dt, this.camera, w, h);
    this.uiManager.updateWorldPlayerHp(this.player, this.camera, w, h);

    const isLowHp = this.player.hp > 0 && this.player.hp / Math.max(1, this.player.maxHp) <= 0.3;
    this.soundEngine.setLowHpWarning(isLowHp && this.phase === 'playing');

    // 9. 检查是否触发升级弹窗（优先确保不覆盖刚触发的 support_pick）
    if (this.pendingLevelUps > 0 && this.phase === 'playing') {
      this.pendingLevelUps -= 1;
      this.openLevelUpModal();
      return;
    }

    const nearby = this.facilityManager.getNearbyInteractable(
      this.player.x,
      this.player.z,
    );
    this.inputManager.setTouchButtonHints(
      this.player.spinjitzuCharge >= 100 && this.player.spinjitzuActiveTimer <= 0,
      nearby !== null,
    );

    this.syncHudSnapshot();
  }

  private updatePlayerMovement(dt: number, moveX: number, moveZ: number): void {
    if (!this.player.isDashing) {
      const len = Math.hypot(moveX, moveZ);
      const frenzySpeedBoost = this.player.frenzyTimer > 0 ? 1.25 : 1.0;
      const dodgeSpeedBoost = this.perfectDodgeBoostTimer > 0 ? 1.2 : 1.0;
      const speed =
        NINJAS[this.ninjaId].baseSpeed *
        this.player.speedMultiplier *
        frenzySpeedBoost *
        dodgeSpeedBoost;
      if (len > 0.01) {
        const nx = moveX / Math.max(1, len);
        const nz = moveZ / Math.max(1, len);
        this.player.vx = nx * speed;
        this.player.vz = nz * speed;
        this.player.facing = Math.atan2(nx, nz);
      } else {
        this.player.vx = 0;
        this.player.vz = 0;
      }
    }

    const nextX = this.player.x + this.player.vx * dt;
    const nextZ = this.player.z + this.player.vz * dt;
    const resolved = this.world.resolveMovement(nextX, nextZ, 0.55);
    this.player.x = resolved.x;
    this.player.z = resolved.z;
  }

  private updateCamera(dt: number): void {
    const smooth = Math.min(1, dt * 8.5);
    this.camTargetX += (this.player.x - this.camTargetX) * smooth;
    this.camTargetZ += (this.player.z - this.camTargetZ) * smooth;

    const zoomSmooth = Math.min(1, dt * 10);
    this.currentCamZoom += (this.saveData.settings.cameraDistance - this.currentCamZoom) * zoomSmooth;
    const dist = BASE_CAMERA_DISTANCE * this.currentCamZoom;
    let shakeX = 0;
    let shakeY = 0;
    let shakeZ = 0;

    if (this.shakeTimer > 0 && this.saveData.settings.screenShake) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const amp = this.shakeIntensity * (this.shakeTimer / 0.28);
      shakeX = (Math.random() - 0.5) * amp;
      shakeY = (Math.random() - 0.5) * amp * 0.5;
      shakeZ = (Math.random() - 0.5) * amp;
    }

    this.camera.position.set(
      this.camTargetX + shakeX,
      dist * 0.84 + shakeY,
      this.camTargetZ + dist * 0.58 + shakeZ,
    );
    this.camera.lookAt(this.camTargetX, 0.65, this.camTargetZ);
  }

  // ============================================================
  // 3D 实体同步（玩家 / 敌人 / 援护 / 投射物）
  // ============================================================

  private syncPlayerRig(dt: number): void {
    if (!this.playerRig) return;
    if (this.playerHitFlashTimer > 0) {
      this.playerHitFlashTimer = Math.max(0, this.playerHitFlashTimer - dt);
    }
    const cfg = NINJAS[this.ninjaId];
    const speed = Math.hypot(this.player.vx, this.player.vz);
    const { x, z } = this.player;
    if (dt > 0 && this.player.spinjitzuActiveTimer > 0) {
      const prev = Math.floor(this.spinTrailTime * 60);
      this.spinTrailTime += dt;
      // 固定频率采样两条绕锥面上升的螺旋，避免高刷新率下重复发射。
      for (let step = prev + 1; step <= this.spinTrailTime * 60; step++) {
        for (let arm = 0; arm < 2; arm++) {
          const phase = ((step + arm * 14) % 28) / 28;
          const angle = step * 0.34 + arm * Math.PI;
          const r = 0.48 + phase * 1.18;
          this.fxSystem.spawnTrailSpark(x + r * Math.cos(angle), 0.32 + phase * 2,
            z + r * Math.sin(angle), arm ? cfg.accentColor : '#fff7d6', 17, 0.26);
        }
      }
    } else {
      this.spinTrailTime = 0;
    }
    if (dt > 0 && this.player.isDashing) {
      const prev = this.playerRig.group.position;
      const steps = Math.min(8, Math.ceil(Math.hypot(x - prev.x, z - prev.z) / 0.22));
      for (let i = 0; i < steps; i++) {
        const px = prev.x + (x - prev.x) * i / steps;
        const pz = prev.z + (z - prev.z) * i / steps;
        this.fxSystem.spawnTrailSpark(px, 0.78, pz, cfg.accentColor, 25, 0.27);
        this.fxSystem.spawnTrailSpark(px, 0.48, pz, '#e0faff', 13, 0.17);
      }
    }
    this.playerRig.group.position.set(this.player.x, 0, this.player.z);
    this.playerRig.setFlash(
      this.playerHitFlashTimer > 0 ||
        (this.player.invulnTimer > 0 && Math.floor(this.player.invulnTimer * 18) % 2 === 0),
    );
    this.playerRig.update(
      dt,
      speed,
      this.player.facing,
      this.player.isDashing,
      this.player.spinjitzuActiveTimer > 0,
      cfg.accentColor,
    );
  }

  private syncEnemyRigs(dt: number): void {
    const aliveIds = new Set<number>();

    for (const e of this.enemyManager.enemies) {
      if (e.hp <= 0) continue;
      aliveIds.add(e.id);

      let rig = this.enemyRigs.get(e.id);
      if (!rig) {
        rig = createLegoEnemyMesh(e.kind);
        if (e.isElite && !e.isBoss) {
          rig.group.scale.setScalar(1.24);
        }
        this.scene.add(rig.group);
        this.enemyRigs.set(e.id, rig);
      }

      rig.group.position.set(e.x, e.visualY ?? 0, e.z);
      const speed = Math.hypot(e.vx, e.vz);
      const facing =
        speed > 0.15
          ? Math.atan2(e.vx, e.vz)
          : Math.atan2(this.player.x - e.x, this.player.z - e.z);
      const isTransforming = this.bossTransformFreeze?.evt.bossId === e.id;
      rig.update(dt, speed, facing, e.flashTimer, e.chillTimer, e.burnTimer, {
        stealthAlpha: e.stealthAlpha,
        transformStage: e.transformStage,
        isTransforming,
        elementColor: e.elementTag ? ELEMENT_COLORS[e.elementTag] : undefined,
      });
    }

    for (const [id, rig] of this.enemyRigs.entries()) {
      if (!aliveIds.has(id)) {
        this.scene.remove(rig.group);
        this.enemyRigs.delete(id);
      }
    }
  }

  private syncSupportMesh(dt: number): void {
    const sup = this.supportSystem.getState();
    if (!sup) {
      if (this.supportMesh) {
        this.scene.remove(this.supportMesh);
        this.supportMesh = null;
        this.supportMeshId = null;
      }
      return;
    }

    if (!this.supportMesh || this.supportMeshId !== sup.id) {
      if (this.supportMesh) {
        this.scene.remove(this.supportMesh);
      }
      this.supportMesh = createLegoSupportMesh(sup.id);
      this.supportMeshId = sup.id;
      this.scene.add(this.supportMesh);
    }

    this.supportMesh.visible = sup.activeTimer > 0;
    if (this.supportMesh.visible) {
      this.supportMesh.position.set(
        sup.x,
        Math.sin(this.elapsedSec * 4) * 0.14,
        sup.z,
      );
      if (sup.id === 'spinjitzu_turret' || sup.id === 'wu_lantern') {
        this.supportMesh.rotation.y += dt * 3.2;
      } else {
        this.supportMesh.rotation.y = Math.atan2(
          this.player.x - sup.x,
          this.player.z - sup.z,
        );
      }
    }
  }

  private syncProjectiles(dt: number): void {
    const activeKeys = new Set<string>();

    const syncOne = (
      key: string,
      isOrb: boolean,
      x: number,
      y: number,
      z: number,
      color: string,
      scale: number,
      golden = false,
    ): void => {
      activeKeys.add(key);
      let mesh = this.activeProjMeshes.get(key);
      if (!mesh) {
        const pool = isOrb ? this.freeProjOrbPool : this.freeProjStarPool;
        mesh =
          pool.pop() ??
          new THREE.Mesh(
            isOrb ? this.projGeoOrb : this.projGeoStar,
            this.getProjMat(color),
          );
        mesh.material = this.getProjMat(color);
        mesh.visible = true;
        this.projRoot.add(mesh);
        this.activeProjMeshes.set(key, mesh);
      } else if (dt > 0) {
        const dx = x - mesh.position.x;
        const dz = z - mesh.position.z;
        const distance = Math.hypot(dx, dz);
        // 敌方弹幕按索引复用，跳到另一枚弹体时不能跨场景连线。
        if (distance > 0 && distance < 3) {
          const samples = Math.min(5, Math.ceil(distance / (golden ? 0.26 : 0.48)));
          for (let i = 0; i < samples; i++) {
            const px = mesh.position.x + dx * i / samples;
            const pz = mesh.position.z + dz * i / samples;
            this.fxSystem.spawnTrailSpark(px, y, pz, color, golden ? 21 : 14, golden ? 0.28 : 0.17);
            if (golden) this.fxSystem.spawnTrailSpark(px, y + 0.06, pz, '#fff1a1', 12, 0.2);
          }
        }
      }
      mesh.position.set(x, y, z);
      mesh.scale.setScalar(scale);
      mesh.rotation.y += dt * 14;
      mesh.rotation.x += dt * 8;
    };

    for (const p of this.combatSystem.getProjectiles()) {
      syncOne(
        `p:${p.id}`,
        p.kind === 'energy_bolt',
        p.x,
        0.95,
        p.z,
        p.color,
        p.isGolden ? 1.35 : 1.0,
        p.isGolden,
      );
    }

    const enemyProjs = this.enemyManager.getProjectiles();
    for (let i = 0; i < enemyProjs.length; i++) {
      const ep = enemyProjs[i];
      syncOne(
        `e:${i}`,
        true,
        ep.x,
        0.95,
        ep.z,
        ep.color,
        1.15,
      );
    }

    for (const [key, mesh] of this.activeProjMeshes.entries()) {
      if (!activeKeys.has(key)) {
        mesh.visible = false;
        if (mesh.geometry === this.projGeoOrb) {
          this.freeProjOrbPool.push(mesh);
        } else {
          this.freeProjStarPool.push(mesh);
        }
        this.activeProjMeshes.delete(key);
      }
    }
  }

  private getProjMat(color: string): THREE.MeshBasicMaterial {
    let mat = this.projMatCache.get(color);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({ color });
      this.projMatCache.set(color, mat);
    }
    return mat;
  }

  // ============================================================
  // 掉落物拾取、连杀、设施事件与回调处理
  // ============================================================

  private handlePlayerDamaged(info: PlayerDamageInfo): void {
    this.flowDirector.recordPlayerHit(
      this.player.hp / Math.max(1, this.player.maxHp),
    );
    this.uiManager.triggerHitFeedback(info);

    if (info.secondWindTriggered) {
      // 绝境逢生：爆出 3 碗治愈茶碗 + Q 旋风充能 +45%
      this.combatSystem.addCharge(this.player, 45);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + Math.random() * 0.4;
        const pos = this.world.clampToArena(
          this.player.x + Math.cos(a) * 2.5,
          this.player.z + Math.sin(a) * 2.5,
          1.5,
        );
        this.spawnPickup('heal', 18, pos.x, pos.z);
      }
    }

    if (info.hpLost > 0) {
      this.playerHitFlashTimer = 0.24;
      this.handleDamageNumber({
        id: this.nextDamageFloatId++,
        worldX: this.player.x,
        worldY: 2.35,
        worldZ: this.player.z,
        amount: info.hpLost,
        color: '#ef4444',
        isCrit: true,
        label: '-',
      });
    } else if (info.shieldLost > 0) {
      this.handleDamageNumber({
        id: this.nextDamageFloatId++,
        worldX: this.player.x,
        worldY: 2.35,
        worldZ: this.player.z,
        amount: info.shieldLost,
        color: '#38bdf8',
        label: '盾 -',
      });
    }
  }

  private handleDamageNumber(evt: DamageNumberEvent): void {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.uiManager.spawnDamageNumber(evt, this.camera, w, h);
  }

  private startBossTransformFreeze(evt: BossTransformEvent): void {
    this.bossTransformFreeze = {
      evt,
      timer: 1.25,
      duration: 1.25,
    };
    this.player.invulnTimer = Math.max(this.player.invulnTimer, 1.85);
    this.soundEngine.playSfx('boss_transform');
    this.triggerScreenShake(0.6);
    this.fxSystem.spawnSkillFx('shadow_pillar', {
      x: evt.x,
      z: evt.z,
      radius: 5.5,
      color: evt.accentColor,
    });
    this.syncHudSnapshot();
  }

  private stepBossTransformFreeze(dt: number): void {
    const freeze = this.bossTransformFreeze;
    if (!freeze) return;

    freeze.timer -= dt;
    const progress = Math.max(0, Math.min(1, 1 - freeze.timer / freeze.duration));
    this.player.invulnTimer = Math.max(this.player.invulnTimer, 1.0);

    // P3 蜕变在时停中段即可在特写镜头下实时展现外观切换
    const boss = this.enemyManager.enemies.find((e) => e.id === freeze.evt.bossId);
    if (boss) {
      boss.invulnerable = true;
      if (freeze.evt.stage === 3 && progress >= 0.42) {
        boss.transformStage = 3;
      }
    }

    // 相机焦点丝滑推近 Boss 展示变身，末尾回归原玩家视角
    const focusX = boss?.x ?? freeze.evt.x;
    const focusZ = boss?.z ?? freeze.evt.z;
    const zoomWeight =
      progress < 0.25
        ? progress / 0.25
        : progress > 0.78
          ? (1 - progress) / 0.22
          : 1;
    const tx = this.player.x + (focusX - this.player.x) * zoomWeight;
    const tz = this.player.z + (focusZ - this.player.z) * zoomWeight;
    const baseDist = BASE_CAMERA_DISTANCE * this.currentCamZoom;
    const dist = baseDist + (13.5 - baseDist) * zoomWeight;

    this.camTargetX += (tx - this.camTargetX) * Math.min(1, dt * 12);
    this.camTargetZ += (tz - this.camTargetZ) * Math.min(1, dt * 12);
    this.camera.position.set(
      this.camTargetX,
      dist * (0.84 - 0.3 * zoomWeight),
      this.camTargetZ + dist * (0.58 + 0.12 * zoomWeight),
    );
    this.camera.lookAt(this.camTargetX, 0.65 + 1.1 * zoomWeight, this.camTargetZ);

    this.syncPlayerRig(dt);
    this.syncEnemyRigs(dt);
    this.world.update(dt, focusX, focusZ);
    this.fxSystem.update(dt);

    if (freeze.timer <= 0) {
      // 结束瞬间：震退周围小怪与贴脸玩家拉开安全距离，落地新阶段机制
      for (const e of this.enemyManager.enemies) {
        if (e.isBoss || e.hp <= 0) continue;
        const dx = e.x - focusX;
        const dz = e.z - focusZ;
        const d = Math.hypot(dx, dz) || 0.01;
        if (d < 8.5) {
          const push = this.world.clampToArena(
            focusX + (dx / d) * 9.0,
            focusZ + (dz / d) * 9.0,
            1.0,
          );
          e.x = push.x;
          e.z = push.z;
        }
      }
      const pdx = this.player.x - focusX;
      const pdz = this.player.z - focusZ;
      const pDist = Math.hypot(pdx, pdz) || 0.01;
      if (pDist < 5.5) {
        const safe = this.world.resolveMovement(
          focusX + (pdx / pDist) * 5.8,
          focusZ + (pdz / pDist) * 5.8,
          0.6,
        );
        const clamped = this.world.clampToArena(safe.x, safe.z, 1.0);
        this.player.x = clamped.x;
        this.player.z = clamped.z;
      }
      this.player.invulnTimer = Math.max(this.player.invulnTimer, 0.9);
      this.fxSystem.spawnSkillFx('shockwave', {
        x: focusX,
        z: focusZ,
        radius: 8.0,
        duration: 0.45,
        color: freeze.evt.accentColor,
      });
      this.bossTransformFreeze = null;
      this.enemyManager.completeBossTransform(
        freeze.evt.bossId,
        freeze.evt.stage,
        this.world,
        this.combatCallbacks,
      );
    }

    this.syncHudSnapshot();
  }

  private handleSynergyTriggered(id: SynergyId): void {
    this.soundEngine.playSfx('synergy');
    this.triggerScreenShake(id === 'quake_pull' ? 0.25 : 0.16);
  }

  private handlePerfectDodge(): void {
    this.fxSystem.spawnSparkBurst(this.player.x, 0.85, this.player.z, '#42dcff', 30, 9, 19, -2);
    this.fxSystem.spawnSparkBurst(this.player.x, 0.95, this.player.z, '#fffbdc', 16, 6, 23, 2);
    this.soundEngine.playSfx('perfect_dodge');
    this.uiManager.triggerPerfectDodgeFeedback();
    this.combatSystem.addCharge(this.player, 25);
    this.perfectDodgeBoostTimer = 2.5;
    this.handleDamageNumber({
      id: this.nextDamageFloatId++,
      worldX: this.player.x,
      worldY: 2.4,
      worldZ: this.player.z,
      amount: 25,
      color: '#38bdf8',
      isCrit: true,
      label: '✨ 极限闪避 +',
    });
    this.showBanner('✨ 极限闪避成功！免伤并奖励 +25% 旋风充能与 2.5s 疾行！', '#38bdf8');
  }

  private handleKillEnemy(enemy: EnemyState): void {
    this.kills += 1;
    this.flowDirector.recordKill();
    const comboStep = this.player.frenzyTimer > 0 ? 2 : 1;
    this.combo += comboStep;
    this.comboTimer = COMBO_DECAY_SEC;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
    }

    this.recentKillsInZone += 1;
    this.recentKillsDecayTimer = 2.5;

    // 充能 Q 键旋风术（击碎图腾/祭坛/暗影柱额外充能 +15% 并掉治愈茶碗）
    const isStruct =
      enemy.kind === 'blood_totem' ||
      enemy.kind === 'fang_altar' ||
      enemy.kind === 'shadow_pillar';
    const chargeAmt = enemy.isBoss ? 36 : isStruct ? 15 : enemy.isElite ? 12 : 4;
    this.combatSystem.addCharge(this.player, chargeAmt);
    if (isStruct) {
      this.soundEngine.playSfx('totem_break');
      this.spawnPickup('heal', 18, enemy.x, enemy.z);
    }

    // 乐高散架积木碎片特效
    this.fxSystem.spawnBrickBurst(
      enemy.x,
      enemy.z,
      ENEMY_BRICK_COLORS[enemy.kind] ?? '#e2e8f0',
      enemy.kind === 'treasure_goblin'
        ? 22
        : enemy.isBoss
          ? 26
          : enemy.isElite
            ? 15
            : 8,
    );

    // 黄金盗宝骷髅专属大奖：8颗金币 + 秘宝 + 1次免费升级
    if (enemy.kind === 'treasure_goblin') {
      this.goblinsKilled += 1;
      this.pendingLevelUps += 1;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        this.spawnPickup(
          'stud',
          i % 2 === 0 ? 25 : 15,
          enemy.x + Math.cos(a) * 1.6,
          enemy.z + Math.sin(a) * 1.6,
          i % 3 === 0 ? 'purple' : 'gold',
        );
      }
      const relicKind: 'magnet' | 'frenzy' = Math.random() < 0.5 ? 'magnet' : 'frenzy';
      this.spawnPickup(relicKind, 1, enemy.x, enemy.z);
      this.showBanner(
        '🎉 击破黄金盗宝骷髅！爆出宝箱金币雨与免费升级！',
        '#fde047',
      );
    }

    // 掉落 XP 方块与 Studs 圆钉颗粒
    const xpVal = enemy.isBoss ? 75 : enemy.isElite ? 22 : 7;
    this.spawnPickup('xp', xpVal, enemy.x, enemy.z);

    // 精英怪 28% 概率掉落随机战场秘宝（磁铁/治愈茶碗/黄金狂热）
    if (enemy.isElite && !enemy.isBoss && Math.random() < 0.28) {
      const r = Math.random();
      const relic: 'heal' | 'magnet' | 'frenzy' =
        r < 0.42 ? 'heal' : r < 0.72 ? 'magnet' : 'frenzy';
      this.spawnPickup(relic, 18, enemy.x + 0.6, enemy.z - 0.6);
    }

    const studChance = enemy.isBoss ? 1.0 : enemy.isElite ? 0.95 : 0.34;
    if (Math.random() < studChance) {
      const diffMult = resolveDifficultyModifiers(
        this.difficulty,
        this.saveData.customDifficulty,
      ).studsMult;
      const tier: PickupItem['tier'] = enemy.isBoss
        ? 'purple'
        : enemy.isElite
          ? 'blue'
          : Math.random() < 0.35
            ? 'gold'
            : 'silver';
      const rawVal =
        tier === 'purple' ? 80 : tier === 'blue' ? 25 : tier === 'gold' ? 10 : 4;
      this.spawnPickup(
        'stud',
        Math.round(rawVal * diffMult),
        enemy.x + (Math.random() - 0.5) * 0.7,
        enemy.z + (Math.random() - 0.5) * 0.7,
        tier,
      );
    }

    // 检查铁匠熔炉精英守卫击杀
    if (this.forgeGuardIds.has(enemy.id)) {
      this.forgeGuardIds.delete(enemy.id);
      this.facilityManager.onGuardKilled('fac_forge');
    }

    // 阶段 Boss 击败提示
    if (enemy.isBoss && enemy.kind !== 'boss_garmadon') {
      const bCfg =
        BOSSES[
          enemy.kind as 'boss_samukai' | 'boss_pythor' | 'boss_garmadon'
        ];
      this.showBanner(`✔ 已击败 ${bCfg.name}！爆出大量 Studs！`, '#facc15');
    }
  }

  private spawnPickup(
    kind: PickupItem['kind'],
    value: number,
    x: number,
    z: number,
    tier?: PickupItem['tier'],
  ): void {
    const isRelic = kind === 'magnet' || kind === 'heal' || kind === 'frenzy';
    if (!isRelic && this.pickups.length >= MAX_PICKUPS_ON_GROUND) {
      // 合并最早的同类拾取物以维持上限
      const idx = this.pickups.findIndex((p) => p.kind === kind && !p.magnetized);
      if (idx >= 0) {
        this.pickups[idx].value += value;
        return;
      }
      const removeIdx = this.pickups.findIndex(
        (p) => p.kind === 'xp' || p.kind === 'stud',
      );
      if (removeIdx >= 0) {
        this.pickups.splice(removeIdx, 1);
      }
    }

    this.pickups.push({
      id: this.nextPickupId++,
      kind,
      value,
      x,
      z,
      tier,
      magnetized: false,
    });
  }

  private updatePickups(dt: number): void {
    const magR2 = this.player.magnetRadius * this.player.magnetRadius;
    const xpMult = this.ninjaId === 'lloyd' ? 1.15 : 1.0;

    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      const dx = this.player.x - p.x;
      const dz = this.player.z - p.z;
      const d2 = dx * dx + dz * dz;

      if (d2 <= magR2) {
        p.magnetized = true;
      }

      if (p.magnetized) {
        const dist = Math.sqrt(d2) || 0.001;
        const flySpeed = 16.5;
        p.x += (dx / dist) * flySpeed * dt;
        p.z += (dz / dist) * flySpeed * dt;
      }

      if (d2 <= 0.95 * 0.95) {
        this.pickups.splice(i, 1);
        if (p.kind === 'xp') {
          this.player.xp += Math.max(1, Math.round(p.value * xpMult));
          this.soundEngine.playSfx('xp_pickup');
          while (this.player.xp >= this.player.xpToNext) {
            this.player.xp -= this.player.xpToNext;
            this.player.level += 1;
            this.player.xpToNext = Math.round(this.player.xpToNext * 1.24 + 10);
            this.pendingLevelUps += 1;
          }
        } else if (p.kind === 'stud') {
          this.studsThisRun += p.value;
          this.soundEngine.playSfx('stud_pickup');
        } else if (p.kind === 'heal') {
          const healAmt = Math.max(12, Math.round(this.player.maxHp * 0.18));
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + healAmt);
          this.soundEngine.playSfx('heal_pickup');
          this.handleDamageNumber({
            id: this.nextDamageFloatId++,
            worldX: this.player.x,
            worldY: 2.4,
            worldZ: this.player.z,
            amount: healAmt,
            color: '#34d399',
            label: '治愈 +',
          });
        } else if (p.kind === 'magnet') {
          for (let j = 0; j < this.pickups.length; j++) {
            const item = this.pickups[j];
            if (item.kind === 'xp' || item.kind === 'stud') {
              item.magnetized = true;
            }
          }
          this.soundEngine.playSfx('magnet_pickup');
          this.showBanner('🧲 旋风吸星！全图经验与 Studs 极速汇聚！', '#38bdf8');
        } else if (p.kind === 'frenzy') {
          this.player.frenzyTimer = 8.0;
          this.player.frenzyMaxTimer = 8.0;
          this.soundEngine.playSfx('frenzy_pickup');
          this.triggerScreenShake(0.24);
          this.showBanner(
            '⚡ 黄金狂热！8 秒全忍术冷却减半 · 移速与连击飙升！',
            '#fde047',
          );
        }
      }
    }

    this.fxSystem.syncPickups(this.pickups);
  }

  private handleFacilitySpawnGuard(fac: FacilityState): void {
    const diff = resolveDifficultyModifiers(
      this.difficulty,
      this.saveData.customDifficulty,
    );
    const timeScale = 1 + this.elapsedSec / 360;
    const hpMult = diff.enemyHpMult * timeScale;
    const dmgMult = diff.enemyDamageMult;

    if (fac.type === 'forge_purge') {
      const guard = this.enemyManager.spawnEnemy(
        'shadow_elite',
        fac.x + 3.5,
        fac.z + 2.5,
        hpMult * 1.35,
        dmgMult,
        true,
      );
      guard.speed *= diff.enemySpeedMult;
      this.forgeGuardIds.add(guard.id);
      this.showBanner('熔炉暗影守卫现身！击败它以净化熔炉！', '#ef4444');
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const minion = this.enemyManager.spawnEnemy(
          'skeleton',
          fac.x + Math.cos(a) * 5,
          fac.z + Math.sin(a) * 5,
          hpMult,
          dmgMult,
        );
        minion.speed *= diff.enemySpeedMult;
      }
      return;
    }

    const kinds: EnemyKind[] =
      fac.type === 'escort_cart'
        ? ['serpentine', 'serpentine', 'bone_archer', 'skeleton', 'serpentine']
        : ['skeleton', 'skeleton', 'stone_charger', 'bone_archer', 'serpentine'];
    for (let i = 0; i < kinds.length; i++) {
      const a = (i / kinds.length) * Math.PI * 2;
      const minion = this.enemyManager.spawnEnemy(
        kinds[i],
        fac.x + Math.cos(a) * (fac.radius + 1.5),
        fac.z + Math.sin(a) * (fac.radius + 1.5),
        hpMult,
        dmgMult,
      );
      minion.speed *= diff.enemySpeedMult;
    }
  }

  private handleFacilityCompleted(fac: FacilityState): void {
    this.soundEngine.playSfx('facility_done');
    this.triggerScreenShake(0.28);
    this.fxSystem.spawnSkillFx('facility_complete', {
      x: fac.cartX ?? fac.x,
      z: fac.cartZ ?? fac.z,
      radius: 7,
      color: '#facc15',
    });

    if (fac.type === 'altar_hold') {
      this.player.hp = Math.min(
        this.player.maxHp,
        this.player.hp + Math.round(this.player.maxHp * 0.55),
      );
      this.player.maxShield = Math.max(this.player.maxShield, 40);
      this.player.shield = Math.min(this.player.maxShield, this.player.shield + 40);
      this.showBanner('元素神坛净化成功！全员恢复 + 援护增援！', '#f472b6');
      this.openSupportPickModal();
      return;
    }

    if (fac.type === 'escort_cart') {
      const cx = fac.cartX ?? 0;
      const cz = fac.cartZ ?? 22;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        this.spawnPickup(
          'stud',
          20,
          cx + Math.cos(a) * 2.2,
          cz + Math.sin(a) * 2.2,
          i % 3 === 0 ? 'blue' : 'gold',
        );
        this.spawnPickup(
          'xp',
          15,
          cx + Math.cos(a + 0.3) * 1.6,
          cz + Math.sin(a + 0.3) * 1.6,
        );
      }
      this.showBanner('面条补给车安全抵达！爆出海量 Studs 与经验！', '#fb923c');
      return;
    }

    if (fac.type === 'forge_purge') {
      this.player.damageMultiplier *= 1.15;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        this.spawnPickup(
          'stud',
          25,
          fac.x + Math.cos(a) * 2.5,
          fac.z + Math.sin(a) * 2.5,
          'blue',
        );
      }
      this.showBanner('凯氏熔炉净化完成！全武器伤害永久 +15%！', '#ef4444');
      return;
    }

    if (fac.type === 'bell_guardian') {
      this.enemyManager.stunAllEnemies(4.5);
      this.combatSystem.addCharge(this.player, 60);
      this.showBanner('翡翠古钟鸣响！全场敌军震晕 + 第5格援护唤醒！', '#10b981');
      this.openSupportPickModal();
      return;
    }

    // harbor_beacon: 旧港灯塔炮击清场
    const r2 = 28 * 28;
    for (const e of this.enemyManager.enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - fac.x;
      const dz = e.z - fac.z;
      if (dx * dx + dz * dz <= r2) {
        const dmg = e.isBoss ? 480 : 9999;
        this.enemyManager.damageEnemy(
          e,
          dmg,
          'fire',
          this.player,
          this.combatCallbacks,
          true,
          true,
        );
      }
    }
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      this.spawnPickup(
        'stud',
        22,
        fac.x + Math.cos(a) * 2.5,
        fac.z + Math.sin(a) * 2.5,
        'gold',
      );
    }
    this.showBanner('旧港灯塔已点亮！命运赏金号完成火力洗地清场！', '#38bdf8');
  }

  private dispatchSpawnFx(
    fxType: string,
    params: Record<string, number | string>,
  ): void {
    const mapped: Record<string, number | string> = { ...params };
    let targetType = fxType;

    // 参数名标准化适配：targetX/targetZ -> tx/tz；dirX/dirZ -> angle
    if (mapped.targetX !== undefined && mapped.tx === undefined) {
      mapped.tx = mapped.targetX;
    }
    if (mapped.targetZ !== undefined && mapped.tz === undefined) {
      mapped.tz = mapped.targetZ;
    }
    if (
      mapped.dirX !== undefined &&
      mapped.dirZ !== undefined &&
      mapped.angle === undefined
    ) {
      mapped.angle = Math.atan2(Number(mapped.dirX), Number(mapped.dirZ));
    }

    if (fxType === 'thunder_bolt') {
      targetType = 'lightning';
    } else if (fxType === 'earth_quake') {
      targetType = 'quake';
    } else if (fxType === 'revive_wave') {
      targetType = 'shockwave';
    } else if (fxType === 'enemy_projectile') {
      return;
    }

    this.fxSystem.spawnSkillFx(targetType, mapped);
  }

  private triggerScreenShake(intensity: number): void {
    if (!this.saveData.settings.screenShake) return;
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity * 1.8);
    this.shakeTimer = Math.max(this.shakeTimer, 0.28);
  }

  private showBanner(text: string, color = '#facc15'): void {
    this.bannerText = text;
    this.bannerColor = color;
    this.bannerTimer = 3.6;
  }

  private syncHudSnapshot(): void {
    const zone = this.world.getZoneAt(this.player.x, this.player.z) ?? ZONES[0];
    const nearbyFacility = this.facilityManager.getNearbyInteractable(
      this.player.x,
      this.player.z,
    );

    const minimapEnemies: MinimapEnemyDot[] = [];
    for (let i = 0; i < this.enemyManager.enemies.length; i++) {
      const e = this.enemyManager.enemies[i];
      if (e.hp <= 0) continue;
      minimapEnemies.push({
        x: e.x,
        z: e.z,
        isElite: e.isElite,
        isBoss: e.isBoss,
        isTreasure: e.kind === 'treasure_goblin',
      });
    }
    const isLowHp =
      this.player.hp > 0 && this.player.hp / Math.max(1, this.player.maxHp) <= 0.3;

    const bossTransform: BossTransformHudState | null = this.bossTransformFreeze
      ? {
          bossName: this.bossTransformFreeze.evt.bossName,
          formTitle: this.bossTransformFreeze.evt.formTitle,
          subtitle: this.bossTransformFreeze.evt.subtitle,
          accentColor: this.bossTransformFreeze.evt.accentColor,
          progress01:
            1 -
            Math.max(
              0,
              this.bossTransformFreeze.timer / this.bossTransformFreeze.duration,
            ),
        }
      : null;

    const snapshot: HudSnapshot = {
      phase: this.phase,
      mode: this.mode,
      difficulty: this.difficulty,
      ninjaId: this.ninjaId,
      player: {
        ...this.player,
        mods: { ...this.player.mods },
      },
      zone,
      elapsedSec: this.elapsedSec,
      kills: this.kills,
      combo: this.combo,
      comboTimer: this.comboTimer,
      studsThisRun: this.studsThisRun,
      skills: this.combatSystem.getSkills(),
      synergies: this.combatSystem.getSynergies(),
      support: this.supportSystem.getState(),
      boss: this.enemyManager.getActiveBossHud(),
      dodgePrompt: this.enemyManager.getActiveDodgePrompt(),
      bossTransform,
      nearbyFacility,
      facilities: this.facilityManager.getStates(),
      minimapEnemies,
      cameraZoom: this.saveData.settings.cameraDistance,
      isLowHp,
      pacing: this.currentPacing,
      frenzyTimer: this.player.frenzyTimer,
      frenzyMaxTimer: this.player.frenzyMaxTimer,
      flowDirectorActive: this.saveData.settings.flowDirectorEnabled,
      bannerText: this.bannerTimer > 0 ? this.bannerText : undefined,
      bannerColor: this.bannerTimer > 0 ? this.bannerColor : undefined,
      upgradeCards:
        this.phase === 'levelup' ? this.currentUpgradeCards : undefined,
      supportCards:
        this.phase === 'support_pick' ? this.currentSupportCards : undefined,
      summary:
        this.phase === 'victory' || this.phase === 'gameover'
          ? this.currentSummary
          : undefined,
    };

    this.uiManager.updateHud(snapshot);
  }

  // ============================================================
  // 清理与销毁
  // ============================================================

  private clearRunEntities(): void {
    this.nextHitSparkTime = 0;
    this.spinTrailTime = 0;
    this.fxSystem.clearEffects();
    if (this.playerRig) {
      this.scene.remove(this.playerRig.group);
      this.playerRig = null;
    }

    for (const rig of this.enemyRigs.values()) {
      this.scene.remove(rig.group);
    }
    this.enemyRigs.clear();

    if (this.supportMesh) {
      this.scene.remove(this.supportMesh);
      this.supportMesh = null;
      this.supportMeshId = null;
    }

    for (const mesh of this.activeProjMeshes.values()) {
      mesh.visible = false;
      if (mesh.geometry === this.projGeoOrb) {
        this.freeProjOrbPool.push(mesh);
      } else {
        this.freeProjStarPool.push(mesh);
      }
    }
    this.activeProjMeshes.clear();

    this.pickups = [];
    this.forgeGuardIds.clear();
    this.fxSystem.syncPickups([]);
    this.uiManager.clearDamageNumbers();
  }

  private readonly handleResize = (): void => {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.resizeView(w, h, Math.min(window.devicePixelRatio || 1, 2));
  };

  private resizeView(w: number, h: number, pixelRatio: number): void {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (pixelRatio !== this.renderer.getPixelRatio()) {
      this.renderer.setPixelRatio(pixelRatio);
      this.composer?.setPixelRatio(pixelRatio);
    }
    this.renderer.setSize(w, h, false);
    this.composer?.setSize(w, h);
    this.fxSystem.setPixelRatio(pixelRatio);
  }

  private renderFrame(dt: number): void {
    if (this.composer) this.composer.render(dt);
    else this.renderer.render(this.scene, this.camera);
  }

  private disposeComposer(): void {
    if (!this.composer) return;
    for (const pass of this.composer.passes) pass.dispose();
    this.composer.dispose();
    this.composer = null;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('keydown', this.handleGlobalKeyDown, true);
    this.cinematicDirector.dispose();
    this.devStudio.dispose();
    this.clearRunEntities();

    this.projGeoStar.dispose();
    this.projGeoOrb.dispose();
    for (const mat of this.projMatCache.values()) {
      mat.dispose();
    }
    this.projMatCache.clear();
    this.scene.remove(this.projRoot);

    this.disposeComposer();
    this.fxSystem.dispose();
    this.facilityManager.dispose();
    this.world.dispose();
    this.soundEngine.dispose();
    this.inputManager.dispose();
    this.uiManager.dispose();
    disposeMinifigCaches();
    disposeVfxTextures();
    disposeLegoTextures();

    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
