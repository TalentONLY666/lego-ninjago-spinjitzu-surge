// ============================================================
// 乐高幻影忍者：旋风电涌 | SPINJITZU SURGE
// 全局共享类型契约（严禁使用 any）
// ============================================================

/** 游戏模式：10分钟Boss闯关 | 无尽波次挑战 */
export type GameMode = 'boss_10m' | 'endless';

/** 难度等级：标准 | 困难 | 自定义 */
export type DifficultyId = 'standard' | 'hard' | 'custom';

/** 自定义难度倍率配置 */
export interface CustomDifficultyConfig {
  enemyHpMult: number;
  enemyDamageMult: number;
  enemySpeedMult: number;
  spawnRateMult: number;
}

/** 可选乐高忍者角色 */
export type NinjaId = 'kai' | 'jay' | 'zane' | 'cole' | 'lloyd';

/** 元素属性类型 */
export type ElementType =
  | 'fire'
  | 'lightning'
  | 'ice'
  | 'earth'
  | 'energy'
  | 'wind'
  | 'water'
  | 'gold';

/** 8 种主动/自动触发武器技能 */
export type SkillId =
  | 'flame_slash'
  | 'thunder_shuriken'
  | 'frost_shuriken'
  | 'earth_hammer'
  | 'green_orb'
  | 'cyclone_chain'
  | 'water_shield'
  | 'gold_kunai';

/** 6 条双元素即时连携技 */
export type SynergyId =
  | 'overload_blast'
  | 'superconduct_storm'
  | 'quake_pull'
  | 'melt_steam'
  | 'golden_barrage'
  | 'tide_counter';

/** 5 种第5格强力召唤援护 */
export type SupportId =
  | 'gold_titan'
  | 'element_dragon'
  | 'bounty_barrage'
  | 'spinjitzu_turret'
  | 'wu_lantern';

/** 8 种秘卷改装词条 */
export type ModId =
  | 'twin_echo'
  | 'magnet_amp'
  | 'wind_step'
  | 'crit_art'
  | 'elem_overload'
  | 'shield_regen'
  | 'spin_extend'
  | 'reroll_blessing';

/** 5 处地图交互设施事件类型 */
export type FacilityEventType =
  | 'altar_hold'
  | 'escort_cart'
  | 'forge_purge'
  | 'bell_guardian'
  | 'harbor_beacon';

/** 敌人与 Boss 类型 */
export type EnemyKind =
  | 'skeleton'
  | 'serpentine'
  | 'stone_charger'
  | 'bone_archer'
  | 'shadow_elite'
  | 'treasure_goblin'
  | 'blood_totem'
  | 'fang_altar'
  | 'shadow_pillar'
  | 'boss_samukai'
  | 'boss_pythor'
  | 'boss_garmadon';

/** 局外 Studs 永久天赋 */
export type UpgradeTalentId = 'hp' | 'attack' | 'magnet' | 'speed' | 'revive';

/** 游戏核心状态机阶段 */
export type GamePhase =
  | 'menu'
  | 'cinematic'
  | 'dev_studio'
  | 'playing'
  | 'paused'
  | 'levelup'
  | 'support_pick'
  | 'map'
  | 'victory'
  | 'gameover';

/** 阶段 Boss 种类 */
export type BossKind = 'boss_samukai' | 'boss_pythor' | 'boss_garmadon';

/** 过场动画大类 */
export type CinematicKind = 'intro' | 'boss_intro' | 'victory';

/** 13 个专属过场视频/场景槽位 */
export type CinematicSlotId =
  | 'intro_kai'
  | 'intro_jay'
  | 'intro_zane'
  | 'intro_cole'
  | 'intro_lloyd'
  | 'boss_samukai'
  | 'boss_pythor'
  | 'boss_garmadon'
  | 'victory_kai'
  | 'victory_jay'
  | 'victory_zane'
  | 'victory_cole'
  | 'victory_lloyd';

export interface CinematicRequest {
  kind: CinematicKind;
  slotId: CinematicSlotId;
  ninjaId?: NinjaId;
  bossKind?: BossKind;
  focusX: number;
  focusZ: number;
  focusFacing: number;
  title: string;
  subtitle: string;
  accentColor: string;
  badge: string;
}

/** 摄影棚姿势枚举 */
export type DevStudioPose =
  | 'idle'
  | 'run'
  | 'dash'
  | 'spinjitzu'
  | 'victory'
  | 'boss_roar';

export type DevStudioKeyframe = 'start' | 'end' | 'custom';

export interface DevStudioCameraPreset {
  yaw: number;
  pitch: number;
  distance: number;
  heightOffset: number;
  lateralOffset: number;
  actorFacing: number;
  pose: DevStudioPose;
}

export interface CinematicSlotMeta {
  slotId: CinematicSlotId;
  kind: CinematicKind;
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  accentColor: string;
  ninjaId?: NinjaId;
  bossKind?: BossKind;
  defaultZoneId: string;
  defaultPos: { x: number; z: number };
  fallbackFile?: string;
  startPreset: DevStudioCameraPreset;
  endPreset: DevStudioCameraPreset;
}

export type CinematicVideoSourceKind = 'local_override' | 'slot_file' | 'fallback_file' | '3d_realtime';

export interface DevStudioState {
  slotId: CinematicSlotId;
  zoneId: string;
  pose: DevStudioPose;
  frozen: boolean;
  keyframe: DevStudioKeyframe;
  yaw: number;
  pitch: number;
  distance: number;
  heightOffset: number;
  lateralOffset: number;
  videoSourceKind: CinematicVideoSourceKind;
  videoFileName: string | null;
  expectedFileName: string;
  statusMessage: string;
}

// ------------------------------------------------------------
// 静态配置表结构
// ------------------------------------------------------------

export interface NinjaConfig {
  id: NinjaId;
  name: string;
  title: string;
  element: ElementType;
  initialSkill: SkillId;
  color: string;
  accentColor: string;
  visorColor: string;
  weaponType: 'katana' | 'nunchaku' | 'shuriken' | 'scythe' | 'dao';
  baseHp: number;
  baseSpeed: number;
  baseDamage: number;
  passiveName: string;
  passiveDesc: string;
  spinjitzuName: string;
  spinjitzuDesc: string;
}

export interface SkillConfig {
  id: SkillId;
  name: string;
  element: ElementType;
  color: string;
  iconLabel: string;
  description: string;
  lv5Name: string;
  lv5Description: string;
  baseCooldown: number;
  baseDamage: number;
  range: number;
  projectileCount?: number;
  tag: string;
}

export interface SynergyConfig {
  id: SynergyId;
  name: string;
  elements: [ElementType, ElementType];
  skillsHint: [SkillId, SkillId];
  color: string;
  description: string;
  cooldown: number;
  baseDamage: number;
  radius: number;
}

export interface ModConfig {
  id: ModId;
  name: string;
  color: string;
  description: string;
  maxStacks: number;
}

export interface SupportConfig {
  id: SupportId;
  name: string;
  subtitle: string;
  color: string;
  description: string;
  cooldown: number;
  duration: number;
}

export interface ZoneInfo {
  id: string;
  name: string;
  subtitle: string;
  themeColor: string;
  groundColor: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  dangerLevel: number;
  description: string;
}

export interface FacilityConfig {
  id: string;
  type: FacilityEventType;
  name: string;
  zoneId: string;
  zoneName: string;
  x: number;
  z: number;
  radius: number;
  target: number;
  duration: number;
  rewardDesc: string;
  color: string;
}

export interface BossConfig {
  kind: 'boss_samukai' | 'boss_pythor' | 'boss_garmadon';
  name: string;
  title: string;
  spawnTimeSec: number;
  baseHp: number;
  speed: number;
  damage: number;
  radius: number;
  color: string;
  accentColor: string;
  skillsDesc: string;
}

export interface MetaTalentConfig {
  id: UpgradeTalentId;
  name: string;
  description: string;
  maxLevel: number;
  baseCost: number;
  costStep: number;
  bonusPerLevel: number;
  unit: string;
}

// ------------------------------------------------------------
// 运行时状态结构
// ------------------------------------------------------------

export interface PlayerState {
  x: number;
  z: number;
  vx: number;
  vz: number;
  facing: number;
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  level: number;
  xp: number;
  xpToNext: number;
  revivesLeft: number;
  dashCooldown: number;
  dashMaxCooldown: number;
  isDashing: boolean;
  spinjitzuCharge: number;
  spinjitzuActiveTimer: number;
  spinjitzuMaxTimer: number;
  invulnTimer: number;
  speedMultiplier: number;
  damageMultiplier: number;
  critChance: number;
  magnetRadius: number;
  rerollsLeft: number;
  frenzyTimer: number;
  frenzyMaxTimer: number;
  secondWindCount: number;
  secondWindCooldown: number;
  mods: Record<ModId, number>;
}

export interface SkillSlotState {
  id: SkillId;
  level: number;
  maxLevel: 5;
  cooldownTimer: number;
  maxCooldown: number;
  isGolden: boolean;
}

export interface SynergyStat {
  id: SynergyId;
  active: boolean;
  triggerCount: number;
  totalDamage: number;
  lastTriggeredAt: number;
}

export interface SupportState {
  id: SupportId;
  cooldownTimer: number;
  activeTimer: number;
  x: number;
  z: number;
}

export interface EnemyState {
  id: number;
  kind: EnemyKind;
  x: number;
  z: number;
  vx: number;
  vz: number;
  hp: number;
  maxHp: number;
  radius: number;
  speed: number;
  damage: number;
  isElite: boolean;
  isBoss: boolean;
  bossName?: string;
  flashTimer: number;
  burnTimer: number;
  burnDps: number;
  shockTimer: number;
  chillTimer: number;
  stateTimer: number;
  chargeDirX?: number;
  chargeDirZ?: number;
  chargePhase?: 'idle' | 'windup' | 'charging';
  attackCooldown: number;
  visualY?: number;
  damageReduction?: number;
  vulnTimer?: number;
  ownerBossId?: number;
  invulnerable?: boolean;
  stealthAlpha?: number;
  transformStage?: 1 | 2 | 3;
  elementTag?: ElementType;
}

export interface BossTransformEvent {
  bossId: number;
  bossKind: BossKind;
  stage: 2 | 3;
  x: number;
  z: number;
  bossName: string;
  formTitle: string;
  subtitle: string;
  accentColor: string;
}

export interface BossTransformHudState {
  bossName: string;
  formTitle: string;
  subtitle: string;
  accentColor: string;
  progress01: number;
}

export interface DodgePromptHudState {
  title: string;
  keyHint: string;
  timeLeftSec: number;
  maxSec: number;
  color: string;
}

export interface BossHudState {
  id: number;
  kind: EnemyKind;
  name: string;
  title: string;
  hp: number;
  maxHp: number;
  phaseText?: string;
}

export interface FacilityState {
  id: string;
  type: FacilityEventType;
  name: string;
  zoneName: string;
  x: number;
  z: number;
  radius: number;
  state: 'idle' | 'active' | 'completed';
  progress: number;
  target: number;
  cartX?: number;
  cartZ?: number;
  timer: number;
  spawnedGuard?: boolean;
}

export interface DamageNumberEvent {
  id: number;
  worldX: number;
  worldY: number;
  worldZ: number;
  amount: number;
  color: string;
  isCrit?: boolean;
  isSynergy?: boolean;
  label?: string;
}

export interface PickupItem {
  id: number;
  kind: 'xp' | 'stud' | 'magnet' | 'heal' | 'frenzy';
  value: number;
  x: number;
  z: number;
  tier?: 'silver' | 'gold' | 'blue' | 'purple';
  magnetized: boolean;
}

export interface UpgradeCard {
  kind: 'new_skill' | 'upgrade_skill' | 'mod';
  skillId?: SkillId;
  modId?: ModId;
  title: string;
  subtitle: string;
  description: string;
  currentLevel?: number;
  nextLevel?: number;
  isGoldenNext?: boolean;
  unlocksSynergies?: SynergyId[];
  badgeColor: string;
}

export interface SupportCard {
  kind: 'support' | 'supply';
  supportId?: SupportId;
  title: string;
  subtitle: string;
  description: string;
  color: string;
}

export interface GameSettings {
  sfxVolume: number;
  bgmVolume: number;
  showDamageNumbers: boolean;
  screenShake: boolean;
  cameraDistance: number;
  quality: 'high' | 'low';
  bloomEnabled: boolean;
  showTouchControls: 'auto' | 'on' | 'off';
  flowDirectorEnabled: boolean;
  cinematicsEnabled: boolean;
}

export interface ModeRecord {
  bestTimeSec: number;
  bestKills: number;
  bestCombo: number;
  clearedCount: number;
}

export interface MetaSaveData {
  studs: number;
  talents: Record<UpgradeTalentId, number>;
  settings: GameSettings;
  customDifficulty: CustomDifficultyConfig;
  records: Record<GameMode, ModeRecord>;
}

/** 实时小地图敌怪点位 */
export interface MinimapEnemyDot {
  x: number;
  z: number;
  isElite: boolean;
  isBoss: boolean;
  isTreasure?: boolean;
}

/** 玩家单次受击结算信息 */
export interface PlayerDamageInfo {
  totalDamage: number;
  hpLost: number;
  shieldLost: number;
  sourceName?: string;
  secondWindTriggered?: boolean;
}

/** 波浪节奏阶段状态 */
export type WavePacingKind = 'normal' | 'tide_warning' | 'tide_active' | 'breather';

export interface WavePacingHudState {
  kind: WavePacingKind;
  label: string;
  timeLeftSec: number;
  color: string;
}

export interface RunSummary {
  mode: GameMode;
  difficulty: DifficultyId;
  ninjaId: NinjaId;
  victory: boolean;
  elapsedSec: number;
  level: number;
  kills: number;
  maxCombo: number;
  studsEarned: number;
  peakDps: number;
  secondWindCount: number;
  goblinsKilled: number;
  defeatedBy?: string;
  flowDirectorEnabled: boolean;
  devModeRun?: boolean;
  skills: SkillSlotState[];
  synergies: SynergyStat[];
  support: SupportId | null;
  mods: Partial<Record<ModId, number>>;
}

export interface HudSnapshot {
  phase: GamePhase;
  mode: GameMode;
  difficulty: DifficultyId;
  ninjaId: NinjaId;
  player: PlayerState;
  zone: ZoneInfo;
  elapsedSec: number;
  kills: number;
  combo: number;
  comboTimer: number;
  studsThisRun: number;
  skills: SkillSlotState[];
  synergies: SynergyStat[];
  support: SupportState | null;
  boss: BossHudState | null;
  dodgePrompt?: DodgePromptHudState | null;
  bossTransform?: BossTransformHudState | null;
  nearbyFacility: FacilityState | null;
  facilities: FacilityState[];
  minimapEnemies: MinimapEnemyDot[];
  cameraZoom: number;
  isLowHp: boolean;
  pacing: WavePacingHudState | null;
  frenzyTimer: number;
  frenzyMaxTimer: number;
  flowDirectorActive: boolean;
  bannerText?: string;
  bannerColor?: string;
  upgradeCards?: UpgradeCard[];
  supportCards?: SupportCard[];
  summary?: RunSummary;
}

export interface InputState {
  moveX: number;
  moveZ: number;
  dashPressed: boolean;
  spinjitzuPressed: boolean;
  interactPressed: boolean;
  toggleMapPressed: boolean;
  togglePausePressed: boolean;
  pickCardIndex: 0 | 1 | 2 | null;
  rerollPressed: boolean;
  zoomDelta: number;
  resetZoomPressed: boolean;
}

// ------------------------------------------------------------
// 跨模块查询与回调契约接口
// ------------------------------------------------------------

export interface WorldQuery {
  readonly worldSize: number;
  resolveMovement(x: number, z: number, radius: number): { x: number; z: number };
  getZoneAt(x: number, z: number): ZoneInfo;
  isInsideDojo(x: number, z: number): boolean;
  clampToArena(x: number, z: number, margin?: number): { x: number; z: number };
}

export interface CombatCallbacks {
  onDamageNumber(evt: DamageNumberEvent): void;
  onHitEnemy(enemy: EnemyState, damage: number, element: ElementType, isCrit?: boolean): void;
  onKillEnemy(enemy: EnemyState): void;
  onSynergyTriggered(id: SynergyId, damage: number, x: number, z: number): void;
  onSpawnFx(fxType: string, params: Record<string, number | string>): void;
  onScreenShake(intensity: number): void;
  onPlaySfx(sfx: string): void;
  onBanner(text: string, color?: string): void;
}
