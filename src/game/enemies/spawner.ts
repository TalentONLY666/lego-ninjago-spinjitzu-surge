import { BOSSES, DIFFICULTY_MODIFIERS } from '../config';
import type {
  CombatCallbacks,
  DifficultyId,
  EnemyKind,
  GameMode,
  WorldQuery,
} from '../types';
import type { EnemyManager } from './enemyManager';

const ENDLESS_BOSS_ORDER: Array<
  'boss_samukai' | 'boss_pythor' | 'boss_garmadon'
> = ['boss_samukai', 'boss_pythor', 'boss_garmadon'];

/**
 * 双模式波次刷怪与 Boss 战调度器：
 * - 模式一 boss_10m：0~10分钟逐步升级敌潮，180s 萨穆凯、360s 派梭、600s 暗影加满都；击败加满都触发胜利
 * - 模式二 endless：每30秒强化刷怪速率/上限(最高140)/血量/移速，每120秒轮番空降递增强化 Boss
 */
export class WaveSpawner {
  private mode: GameMode = 'boss_10m';
  private difficulty: DifficultyId = 'standard';
  private spawnTimer = 0;

  private samukaiSpawned = false;
  private pythorSpawned = false;
  private garmadonSpawned = false;
  private garmadonId: number | null = null;
  private victoryEmitted = false;

  private nextEndlessBossAtSec = 120;
  private endlessBossCount = 0;
  private lastEndlessTier = 0;

  reset(mode: GameMode, difficulty: DifficultyId): void {
    this.mode = mode;
    this.difficulty = difficulty;
    this.spawnTimer = 0.6;

    this.samukaiSpawned = false;
    this.pythorSpawned = false;
    this.garmadonSpawned = false;
    this.garmadonId = null;
    this.victoryEmitted = false;

    this.nextEndlessBossAtSec = 120;
    this.endlessBossCount = 0;
    this.lastEndlessTier = 0;
  }

  update(
    dt: number,
    elapsedSec: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
    callbacks: CombatCallbacks,
  ): { victoryTriggered: boolean } {
    const diff = DIFFICULTY_MODIFIERS[this.difficulty];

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
          return { victoryTriggered: true };
        }
      }

      // 阶段 Boss 节点刷出
      if (!this.samukaiSpawned && elapsedSec >= BOSSES.boss_samukai.spawnTimeSec) {
        this.samukaiSpawned = true;
        const pos = this.pickSpawnPoint(playerX, playerZ, world, 17, 21);
        enemyManager.spawnBoss(
          'boss_samukai',
          pos.x,
          pos.z,
          diff.enemyHpMult,
          diff.enemyDamageMult,
          callbacks,
        );
      }

      if (!this.pythorSpawned && elapsedSec >= BOSSES.boss_pythor.spawnTimeSec) {
        this.pythorSpawned = true;
        const pos = this.pickSpawnPoint(playerX, playerZ, world, 17, 21);
        enemyManager.spawnBoss(
          'boss_pythor',
          pos.x,
          pos.z,
          diff.enemyHpMult,
          diff.enemyDamageMult,
          callbacks,
        );
      }

      if (!this.garmadonSpawned && elapsedSec >= BOSSES.boss_garmadon.spawnTimeSec) {
        this.garmadonSpawned = true;
        const pos = this.pickSpawnPoint(playerX, playerZ, world, 18, 22);
        const boss = enemyManager.spawnBoss(
          'boss_garmadon',
          pos.x,
          pos.z,
          diff.enemyHpMult,
          diff.enemyDamageMult,
          callbacks,
        );
        this.garmadonId = boss.id;
      }

      this.updateBossModeWaves(
        dt,
        elapsedSec,
        playerX,
        playerZ,
        world,
        enemyManager,
      );
      return { victoryTriggered: false };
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

    if (elapsedSec >= this.nextEndlessBossAtSec) {
      const bossKind =
        ENDLESS_BOSS_ORDER[this.endlessBossCount % ENDLESS_BOSS_ORDER.length];
      this.endlessBossCount += 1;
      this.nextEndlessBossAtSec += 120;

      const cycleScale = 1 + (this.endlessBossCount - 1) * 0.45;
      const pos = this.pickSpawnPoint(playerX, playerZ, world, 18, 22);
      enemyManager.spawnBoss(
        bossKind,
        pos.x,
        pos.z,
        diff.enemyHpMult * cycleScale,
        diff.enemyDamageMult * (1 + (this.endlessBossCount - 1) * 0.18),
        callbacks,
      );
    }

    this.updateEndlessWaves(
      dt,
      tier,
      playerX,
      playerZ,
      world,
      enemyManager,
    );
    return { victoryTriggered: false };
  }

  private updateBossModeWaves(
    dt: number,
    elapsedSec: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
  ): void {
    const diff = DIFFICULTY_MODIFIERS[this.difficulty];
    const progress = Math.min(1.0, elapsedSec / 600);
    const maxOnScreen = Math.round(28 + progress * 82);

    this.spawnTimer -= dt;
    if (this.spawnTimer > 0) return;

    const baseInterval = Math.max(0.32, 1.15 - progress * 0.78);
    this.spawnTimer = baseInterval / diff.spawnRateMult;

    if (enemyManager.enemies.length >= maxOnScreen) return;

    const batchSize =
      elapsedSec < 90 ? 2 : elapsedSec < 270 ? 3 : elapsedSec < 480 ? 4 : 5;
    const hpMult = diff.enemyHpMult * (1 + progress * 2.1);
    const dmgMult = diff.enemyDamageMult * (1 + progress * 0.75);

    for (let i = 0; i < batchSize; i++) {
      if (enemyManager.enemies.length >= maxOnScreen) break;
      const kind = this.pickBossModeEnemyKind(elapsedSec);
      const isElite =
        kind !== 'shadow_elite' &&
        elapsedSec > 150 &&
        Math.random() < 0.04 + progress * 0.06;
      const pos = this.pickSpawnPoint(playerX, playerZ, world, 17, 23);
      enemyManager.spawnEnemy(kind, pos.x, pos.z, hpMult, dmgMult, isElite);
    }
  }

  private updateEndlessWaves(
    dt: number,
    tier: number,
    playerX: number,
    playerZ: number,
    world: WorldQuery,
    enemyManager: EnemyManager,
  ): void {
    const diff = DIFFICULTY_MODIFIERS[this.difficulty];
    // 每 30 秒上限逐步递增，最高约 140
    const maxOnScreen = Math.min(140, 32 + tier * 6);

    this.spawnTimer -= dt;
    if (this.spawnTimer > 0) return;

    const baseInterval = Math.max(0.22, 1.05 * Math.pow(0.92, tier));
    this.spawnTimer = baseInterval / diff.spawnRateMult;

    if (enemyManager.enemies.length >= maxOnScreen) return;

    const batchSize = Math.min(6, 2 + Math.floor(tier / 3));
    const hpMult =
      diff.enemyHpMult * (1 + tier * 0.24 + Math.pow(tier, 1.32) * 0.035);
    const dmgMult = diff.enemyDamageMult * (1 + tier * 0.09);
    const speedBoost = Math.min(1.45, 1 + tier * 0.025);

    for (let i = 0; i < batchSize; i++) {
      if (enemyManager.enemies.length >= maxOnScreen) break;
      const kind = this.pickEndlessEnemyKind(tier);
      const isElite =
        kind !== 'shadow_elite' &&
        tier >= 3 &&
        Math.random() < Math.min(0.18, 0.03 + tier * 0.01);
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
    if (elapsedSec < 60) {
      return r < 0.72 ? 'skeleton' : 'serpentine';
    }
    if (elapsedSec < 140) {
      if (r < 0.45) return 'skeleton';
      if (r < 0.8) return 'serpentine';
      return 'stone_charger';
    }
    if (elapsedSec < 260) {
      if (r < 0.34) return 'skeleton';
      if (r < 0.62) return 'serpentine';
      if (r < 0.82) return 'stone_charger';
      return 'bone_archer';
    }
    if (r < 0.28) return 'skeleton';
    if (r < 0.52) return 'serpentine';
    if (r < 0.72) return 'stone_charger';
    if (r < 0.9) return 'bone_archer';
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
