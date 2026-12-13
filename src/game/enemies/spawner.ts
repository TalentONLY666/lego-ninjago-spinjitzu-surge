import {
  BOSSES,
  DEFAULT_CUSTOM_DIFFICULTY,
  resolveDifficultyModifiers,
  type ResolvedDifficultyModifiers,
} from '../config';
import type {
  CombatCallbacks,
  CustomDifficultyConfig,
  DifficultyId,
  EnemyKind,
  EnemyState,
  GameMode,
  WavePacingHudState,
  WorldQuery,
} from '../types';
import type { EnemyManager } from './enemyManager';
import type { FlowDirectorOutput } from './flowDirector';

const ENDLESS_BOSS_ORDER: Array<
  'boss_samukai' | 'boss_pythor' | 'boss_garmadon'
> = ['boss_samukai', 'boss_pythor', 'boss_garmadon'];

type TideTheme = 'skeleton_ring' | 'serpentine_rush' | 'stone_phalanx';

const TIDE_THEMES: ReadonlyArray<{
  id: TideTheme;
  label: string;
  color: string;
  banner: string;
}> = [
  {
    id: 'skeleton_ring',
    label: '骷髅围攻环',
    color: '#ef4444',
    banner: '💀 暗影潮汐 · 骷髅围攻环正在合围！',
  },
  {
    id: 'serpentine_rush',
    label: '蛇怪疾风潮',
    color: '#84cc16',
    banner: '🐍 暗影潮汐 · 蛇怪疾风潮突袭来袭！',
  },
  {
    id: 'stone_phalanx',
    label: '石甲冲锋阵',
    color: '#f97316',
    banner: '🛡 暗影潮汐 · 石甲冲锋阵集结推进！',
  },
];

export interface SpawnerStepResult {
  victoryTriggered: boolean;
  spawnBreatherHeal: boolean;
  pacing: WavePacingHudState | null;
  spawnedBoss?: EnemyState;
}

/**
 * 双模式波次刷怪与折线心流调度器：
 * - 模式一 boss_10m：0~10分钟逐步升级敌潮，180s 萨穆凯、360s 派梭、600s 暗影加满都；击败加满都触发胜利
 * - 模式二 endless：每30秒强化刷怪速率/上限/血量/移速，每120秒轮番空降递增强化 Boss
 * - 折线波浪节奏：3s 预警 -> 18s 主题怪潮 -> 10s 旋风喘息期（降刷怪+掉茶碗）
 * - 限时黄金盗宝骷髅：每 75~95s 随机刷出，逃跑 22s，击杀大爆宝箱奖励
 */
export class WaveSpawner {
  private mode: GameMode = 'boss_10m';
  private difficulty: DifficultyId = 'standard';
  private customDifficulty: CustomDifficultyConfig = { ...DEFAULT_CUSTOM_DIFFICULTY };
  private spawnTimer = 0;

  private samukaiSpawned = false;
  private pythorSpawned = false;
  private garmadonSpawned = false;
  private garmadonId: number | null = null;
  private victoryEmitted = false;

  private nextEndlessBossAtSec = 120;
  private endlessBossCount = 0;
  private lastEndlessTier = 0;

  // 折线波浪节奏状态
  private pacingPhase: 'normal' | 'tide_warning' | 'tide_active' | 'breather' = 'normal';
  private pacingTimer = 42;
  private tideThemeIndex = 0;
  private activeTideTheme: TideTheme = 'skeleton_ring';
  private tideBurstDone = false;

  // 黄金盗宝骷髅计时
  private nextGoblinAtSec = 58;

  reset(
    mode: GameMode,
    difficulty: DifficultyId,
    customDifficulty?: CustomDifficultyConfig,
  ): void {
    this.mode = mode;
    this.difficulty = difficulty;
    this.customDifficulty = customDifficulty
      ? { ...customDifficulty }
      : { ...DEFAULT_CUSTOM_DIFFICULTY };
    this.spawnTimer = 0.6;

    this.samukaiSpawned = false;
    this.pythorSpawned = false;
    this.garmadonSpawned = false;
    this.garmadonId = null;
    this.victoryEmitted = false;

    this.nextEndlessBossAtSec = 120;
    this.endlessBossCount = 0;
    this.lastEndlessTier = 0;

    this.pacingPhase = 'normal';
    this.pacingTimer = 42;
    this.tideThemeIndex = 0;
    this.activeTideTheme = 'skeleton_ring';
    this.tideBurstDone = false;

    this.nextGoblinAtSec = 55 + Math.random() * 14;
  }

  private getDifficultyMods(): ResolvedDifficultyModifiers {
    return resolveDifficultyModifiers(this.difficulty, this.customDifficulty);
  }

  update(
    dt: number,
    elapsedSec: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
    callbacks: CombatCallbacks,
    flow?: FlowDirectorOutput,
  ): SpawnerStepResult {
    const diff = this.getDifficultyMods();
    const flowSpawn = flow?.spawnRateFactor ?? 1.0;
    const flowSpeed = flow?.enemySpeedFactor ?? 1.0;

    // 1. 推进折线波浪节奏状态机
    const pacingStep = this.advancePacing(
      dt,
      elapsedSec,
      playerX,
      playerZ,
      world,
      enemyManager,
      callbacks,
      diff,
      flowSpeed,
    );

    // 2. 限时黄金盗宝骷髅刷出
    if (elapsedSec >= this.nextGoblinAtSec) {
      this.nextGoblinAtSec = elapsedSec + 75 + Math.random() * 20;
      const goblinPos = this.pickSpawnPoint(playerX, playerZ, world, 14, 19);
      const hpMult = diff.enemyHpMult * (1 + Math.min(2.2, elapsedSec / 300));
      const g = enemyManager.spawnEnemy(
        'treasure_goblin',
        goblinPos.x,
        goblinPos.z,
        hpMult,
        1.0,
        false,
      );
      g.speed *= Math.min(1.18, diff.enemySpeedMult);
      callbacks.onPlaySfx('goblin_spawn');
      callbacks.onBanner(
        '💰 黄金盗宝骷髅现身！快追击抢夺宝箱与免费升级（留意小地图金标）！',
        '#fde047',
      );
    }

    if (this.mode === 'boss_10m') {
      // 检查终极 Boss 加满都是否已被击败
      if (this.garmadonSpawned && !this.victoryEmitted) {
        const garmadonAlive = enemyManager.enemies.some(
          (e) =>
            (this.garmadonId !== null
              ? e.id === this.garmadonId
              : e.kind === 'boss_garmadon') && e.hp > 0,
        );
        if (!garmadonAlive) {
          this.victoryEmitted = true;
          return {
            victoryTriggered: true,
            spawnBreatherHeal: pacingStep.spawnBreatherHeal,
            pacing: pacingStep.hud,
          };
        }
      }

      let spawnedBoss: EnemyState | undefined;

      // 阶段 Boss 节点刷出
      if (!this.samukaiSpawned && elapsedSec >= BOSSES.boss_samukai.spawnTimeSec) {
        this.samukaiSpawned = true;
        const pos = this.pickSpawnPoint(playerX, playerZ, world, 17, 21);
        const boss = enemyManager.spawnBoss(
          'boss_samukai',
          pos.x,
          pos.z,
          diff.enemyHpMult * 1.15,
          diff.enemyDamageMult * 1.2,
          callbacks,
        );
        boss.speed *= diff.enemySpeedMult;
        spawnedBoss = boss;
      }

      if (!this.pythorSpawned && elapsedSec >= BOSSES.boss_pythor.spawnTimeSec) {
        this.pythorSpawned = true;
        const pos = this.pickSpawnPoint(playerX, playerZ, world, 17, 21);
        const boss = enemyManager.spawnBoss(
          'boss_pythor',
          pos.x,
          pos.z,
          diff.enemyHpMult * 1.15,
          diff.enemyDamageMult * 1.2,
          callbacks,
        );
        boss.speed *= diff.enemySpeedMult;
        spawnedBoss = boss;
      }

      if (!this.garmadonSpawned && elapsedSec >= BOSSES.boss_garmadon.spawnTimeSec) {
        this.garmadonSpawned = true;
        const pos = this.pickSpawnPoint(playerX, playerZ, world, 18, 22);
        const boss = enemyManager.spawnBoss(
          'boss_garmadon',
          pos.x,
          pos.z,
          diff.enemyHpMult * 1.15,
          diff.enemyDamageMult * 1.2,
          callbacks,
        );
        boss.speed *= diff.enemySpeedMult;
        this.garmadonId = boss.id;
        spawnedBoss = boss;
      }

      this.updateBossModeWaves(
        dt,
        elapsedSec,
        playerX,
        playerZ,
        world,
        enemyManager,
        flowSpawn,
        flowSpeed,
      );
      return {
        victoryTriggered: false,
        spawnBreatherHeal: pacingStep.spawnBreatherHeal,
        pacing: pacingStep.hud,
        spawnedBoss,
      };
    }

    // ------------------------------------------------------------------
    // 模式二：独立无尽刷怪
    // ------------------------------------------------------------------
    const tier = Math.floor(elapsedSec / 30);
    if (tier > this.lastEndlessTier) {
      this.lastEndlessTier = tier;
      if (tier % 2 === 0) {
        callbacks.onBanner(`无尽第 ${tier + 1} 浪：敌潮强度再次提升！`, '#f97316');
      }
    }

    let spawnedEndlessBoss: EnemyState | undefined;
    if (elapsedSec >= this.nextEndlessBossAtSec) {
      const bossKind =
        ENDLESS_BOSS_ORDER[this.endlessBossCount % ENDLESS_BOSS_ORDER.length];
      this.endlessBossCount += 1;
      this.nextEndlessBossAtSec += 120;

      const cycleScale = 1 + (this.endlessBossCount - 1) * 0.45;
      const pos = this.pickSpawnPoint(playerX, playerZ, world, 18, 22);
      const boss = enemyManager.spawnBoss(
        bossKind,
        pos.x,
        pos.z,
        diff.enemyHpMult * 1.15 * cycleScale,
        diff.enemyDamageMult * 1.2 * (1 + (this.endlessBossCount - 1) * 0.18),
        callbacks,
      );
      boss.speed *= diff.enemySpeedMult;
      spawnedEndlessBoss = boss;
    }

    this.updateEndlessWaves(
      dt,
      tier,
      playerX,
      playerZ,
      world,
      enemyManager,
      flowSpawn,
      flowSpeed,
    );
    return {
      victoryTriggered: false,
      spawnBreatherHeal: pacingStep.spawnBreatherHeal,
      pacing: pacingStep.hud,
      spawnedBoss: spawnedEndlessBoss,
    };
  }

  private advancePacing(
    dt: number,
    elapsedSec: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
    callbacks: CombatCallbacks,
    diff: ResolvedDifficultyModifiers,
    flowSpeed: number,
  ): { spawnBreatherHeal: boolean; hud: WavePacingHudState | null } {
    let spawnBreatherHeal = false;
    this.pacingTimer -= dt;

    if (this.pacingTimer <= 0) {
      if (this.pacingPhase === 'normal') {
        const themeCfg = TIDE_THEMES[this.tideThemeIndex % TIDE_THEMES.length];
        this.tideThemeIndex += 1;
        this.activeTideTheme = themeCfg.id;
        this.pacingPhase = 'tide_warning';
        this.pacingTimer = 3.0;
        this.tideBurstDone = false;
        callbacks.onPlaySfx('tide_warn');
        callbacks.onBanner(`⚠ 3秒后触发【${themeCfg.label}】！准备迎战！`, themeCfg.color);
      } else if (this.pacingPhase === 'tide_warning') {
        const themeCfg =
          TIDE_THEMES.find((t) => t.id === this.activeTideTheme) ?? TIDE_THEMES[0];
        this.pacingPhase = 'tide_active';
        this.pacingTimer = 18.0;
        callbacks.onBanner(themeCfg.banner, themeCfg.color);
        if (!this.tideBurstDone) {
          this.tideBurstDone = true;
          this.spawnTideFormation(
            this.activeTideTheme,
            elapsedSec,
            playerX,
            playerZ,
            world,
            enemyManager,
            diff,
            flowSpeed,
          );
        }
      } else if (this.pacingPhase === 'tide_active') {
        this.pacingPhase = 'breather';
        this.pacingTimer = 10.0;
        spawnBreatherHeal = true;
        callbacks.onBanner('🍵 旋风喘息期！敌潮放缓，吴大师治愈茶碗已送达！', '#34d399');
      } else {
        this.pacingPhase = 'normal';
        this.pacingTimer = 29.0;
      }
    }

    let hud: WavePacingHudState | null = null;
    if (this.pacingPhase === 'tide_warning') {
      const cfg = TIDE_THEMES.find((t) => t.id === this.activeTideTheme) ?? TIDE_THEMES[0];
      hud = {
        kind: 'tide_warning',
        label: `⚠ 潮汐预警 · ${cfg.label}`,
        timeLeftSec: Math.max(0, this.pacingTimer),
        color: cfg.color,
      };
    } else if (this.pacingPhase === 'tide_active') {
      const cfg = TIDE_THEMES.find((t) => t.id === this.activeTideTheme) ?? TIDE_THEMES[0];
      hud = {
        kind: 'tide_active',
        label: `🌊 暗影潮汐 · ${cfg.label}`,
        timeLeftSec: Math.max(0, this.pacingTimer),
        color: cfg.color,
      };
    } else if (this.pacingPhase === 'breather') {
      hud = {
        kind: 'breather',
        label: '🍵 旋风喘息期 · 恢复整备',
        timeLeftSec: Math.max(0, this.pacingTimer),
        color: '#34d399',
      };
    }

    return { spawnBreatherHeal, hud };
  }

  private spawnTideFormation(
    theme: TideTheme,
    elapsedSec: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
    diff: ResolvedDifficultyModifiers,
    flowSpeed: number,
  ): void {
    const progress = Math.min(1.5, elapsedSec / 600);
    const hpMult = diff.enemyHpMult * (1 + progress * 1.9);
    const dmgMult = diff.enemyDamageMult * (1 + progress * 0.75);
    const spdMult = diff.enemySpeedMult * flowSpeed;

    if (theme === 'skeleton_ring') {
      const count = 12;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const rawX = playerX + Math.cos(a) * 15;
        const rawZ = playerZ + Math.sin(a) * 15;
        const c = world.clampToArena(rawX, rawZ, 1.5);
        const r = world.resolveMovement(c.x, c.z, 0.8);
        const e = enemyManager.spawnEnemy(
          i % 4 === 0 ? 'bone_archer' : 'skeleton',
          r.x,
          r.z,
          hpMult,
          dmgMult,
          i === 0,
        );
        e.speed *= spdMult;
      }
      return;
    }

    if (theme === 'serpentine_rush') {
      const baseAngle = Math.random() * Math.PI * 2;
      for (let i = 0; i < 12; i++) {
        const a = baseAngle + (i - 5.5) * 0.14;
        const dist = 15 + (i % 3) * 1.8;
        const c = world.clampToArena(
          playerX + Math.cos(a) * dist,
          playerZ + Math.sin(a) * dist,
          1.5,
        );
        const r = world.resolveMovement(c.x, c.z, 0.8);
        const e = enemyManager.spawnEnemy('serpentine', r.x, r.z, hpMult, dmgMult, i === 6);
        e.speed *= spdMult * 1.08;
      }
      return;
    }

    // stone_phalanx
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const c = world.clampToArena(
        playerX + Math.cos(a) * 16.5,
        playerZ + Math.sin(a) * 16.5,
        1.5,
      );
      const r = world.resolveMovement(c.x, c.z, 0.9);
      const kind: EnemyKind = i % 2 === 0 ? 'stone_charger' : 'bone_archer';
      const e = enemyManager.spawnEnemy(kind, r.x, r.z, hpMult, dmgMult, i === 0);
      e.speed *= spdMult;
    }
  }

  private getPacingSpawnMult(): number {
    if (this.pacingPhase === 'tide_active') return 1.68;
    if (this.pacingPhase === 'breather') return 0.45;
    return 1.0;
  }

  private pickEnemyByPacingOrDefault(fallback: EnemyKind): EnemyKind {
    if (this.pacingPhase !== 'tide_active') return fallback;
    const r = Math.random();
    if (this.activeTideTheme === 'skeleton_ring') {
      return r < 0.72 ? 'skeleton' : 'bone_archer';
    }
    if (this.activeTideTheme === 'serpentine_rush') {
      return r < 0.82 ? 'serpentine' : 'shadow_elite';
    }
    return r < 0.55 ? 'stone_charger' : r < 0.85 ? 'bone_archer' : 'skeleton';
  }

  private updateBossModeWaves(
    dt: number,
    elapsedSec: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
    flowSpawn: number,
    flowSpeed: number,
  ): void {
    const diff = this.getDifficultyMods();
    const pacingMult = this.getPacingSpawnMult();
    const progress = Math.min(1.0, elapsedSec / 600);
    const maxOnScreen = Math.round(
      (30 + progress * 88) *
        Math.min(1.4, Math.max(0.7, diff.spawnRateMult)) *
        (this.pacingPhase === 'tide_active' ? 1.15 : 1.0),
    );

    this.spawnTimer -= dt;
    if (this.spawnTimer > 0) return;

    const baseInterval = Math.max(0.3, 1.08 - progress * 0.75);
    this.spawnTimer = baseInterval / Math.max(0.35, diff.spawnRateMult * pacingMult * flowSpawn);

    if (enemyManager.enemies.length >= maxOnScreen) return;

    const batchSize =
      elapsedSec < 75 ? 2 : elapsedSec < 240 ? 3 : elapsedSec < 450 ? 4 : 5;
    const hpMult = diff.enemyHpMult * (1 + progress * 2.2);
    const dmgMult = diff.enemyDamageMult * (1 + progress * 0.85);

    for (let i = 0; i < batchSize; i++) {
      if (enemyManager.enemies.length >= maxOnScreen) break;
      const kind = this.pickEnemyByPacingOrDefault(this.pickBossModeEnemyKind(elapsedSec));
      const isElite =
        kind !== 'shadow_elite' &&
        elapsedSec > 90 &&
        Math.random() < 0.05 + progress * 0.07;
      const pos = this.pickSpawnPoint(playerX, playerZ, world, 17, 23);
      const spawned = enemyManager.spawnEnemy(kind, pos.x, pos.z, hpMult, dmgMult, isElite);
      spawned.speed *= diff.enemySpeedMult * flowSpeed;
    }
  }

  private updateEndlessWaves(
    dt: number,
    tier: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
    flowSpawn: number,
    flowSpeed: number,
  ): void {
    const diff = this.getDifficultyMods();
    const pacingMult = this.getPacingSpawnMult();
    const maxOnScreen = Math.min(
      155,
      Math.round(
        (34 + tier * 6) *
          Math.min(1.35, Math.max(0.75, diff.spawnRateMult)) *
          (this.pacingPhase === 'tide_active' ? 1.12 : 1.0),
      ),
    );

    this.spawnTimer -= dt;
    if (this.spawnTimer > 0) return;

    const baseInterval = Math.max(0.22, 1.0 * Math.pow(0.92, tier));
    this.spawnTimer = baseInterval / Math.max(0.35, diff.spawnRateMult * pacingMult * flowSpawn);

    if (enemyManager.enemies.length >= maxOnScreen) return;

    const batchSize = Math.min(6, 2 + Math.floor(tier / 3));
    const hpMult =
      diff.enemyHpMult * (1 + tier * 0.25 + Math.pow(tier, 1.32) * 0.038);
    const dmgMult = diff.enemyDamageMult * (1 + tier * 0.1);
    const speedBoost = Math.min(1.55, 1 + tier * 0.025) * diff.enemySpeedMult * flowSpeed;

    for (let i = 0; i < batchSize; i++) {
      if (enemyManager.enemies.length >= maxOnScreen) break;
      const kind = this.pickEnemyByPacingOrDefault(this.pickEndlessEnemyKind(tier));
      const isElite =
        kind !== 'shadow_elite' &&
        tier >= 2 &&
        Math.random() < Math.min(0.2, 0.04 + tier * 0.012);
      const pos = this.pickSpawnPoint(playerX, playerZ, world, 17, 24);
      const spawned = enemyManager.spawnEnemy(
        kind,
        pos.x,
        pos.z,
        hpMult,
        dmgMult,
        isElite,
      );
      spawned.speed *= speedBoost;
    }
  }

  private pickBossModeEnemyKind(elapsedSec: number): EnemyKind {
    const r = Math.random();
    if (elapsedSec < 40) {
      return r < 0.7 ? 'skeleton' : 'serpentine';
    }
    if (elapsedSec < 105) {
      if (r < 0.44) return 'skeleton';
      if (r < 0.78) return 'serpentine';
      return 'stone_charger';
    }
    if (elapsedSec < 220) {
      if (r < 0.32) return 'skeleton';
      if (r < 0.6) return 'serpentine';
      if (r < 0.8) return 'stone_charger';
      return 'bone_archer';
    }
    if (r < 0.26) return 'skeleton';
    if (r < 0.5) return 'serpentine';
    if (r < 0.7) return 'stone_charger';
    if (r < 0.88) return 'bone_archer';
    return 'shadow_elite';
  }

  private pickEndlessEnemyKind(tier: number): EnemyKind {
    const r = Math.random();
    if (tier < 2) {
      return r < 0.6 ? 'skeleton' : 'serpentine';
    }
    if (tier < 4) {
      if (r < 0.4) return 'skeleton';
      if (r < 0.7) return 'serpentine';
      if (r < 0.88) return 'stone_charger';
      return 'bone_archer';
    }
    if (r < 0.25) return 'skeleton';
    if (r < 0.48) return 'serpentine';
    if (r < 0.68) return 'stone_charger';
    if (r < 0.86) return 'bone_archer';
    return 'shadow_elite';
  }

  private pickSpawnPoint(
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    minDist: number,
    maxDist: number,
  ): { x: number; z: number } {
    for (let attempt = 0; attempt < 5; attempt++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = minDist + Math.random() * (maxDist - minDist);
      const rawX = playerX + Math.cos(angle) * dist;
      const rawZ = playerZ + Math.sin(angle) * dist;
      const clamped = world.clampToArena(rawX, rawZ, 2.0);
      const resolved = world.resolveMovement(clamped.x, clamped.z, 1.0);
      const d2 =
        (resolved.x - playerX) * (resolved.x - playerX) +
        (resolved.z - playerZ) * (resolved.z - playerZ);
      if (d2 >= 11 * 11) {
        return resolved;
      }
    }

    const fallback = world.clampToArena(
      playerX + (playerX > 0 ? -minDist : minDist),
      playerZ + (playerZ > 0 ? -minDist : minDist),
      2.0,
    );
    return world.resolveMovement(fallback.x, fallback.z, 1.0);
  }
}
