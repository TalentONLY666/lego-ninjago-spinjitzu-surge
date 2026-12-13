import { BOSSES, ENEMY_DISPLAY_NAMES } from '../config';
import type {
  BossHudState,
  CombatCallbacks,
  ElementType,
  EnemyKind,
  EnemyState,
  NinjaId,
  PlayerDamageInfo,
  PlayerState,
  WorldQuery,
} from '../types';

interface EnemyBaseSpec {
  hp: number;
  speed: number;
  damage: number;
  radius: number;
}

const ENEMY_SPECS: Record<
  Exclude<EnemyKind, 'boss_samukai' | 'boss_pythor' | 'boss_garmadon'>,
  EnemyBaseSpec
> = {
  skeleton: { hp: 48, speed: 3.75, damage: 13, radius: 0.55 },
  serpentine: { hp: 40, speed: 4.8, damage: 12, radius: 0.52 },
  stone_charger: { hp: 110, speed: 3.1, damage: 23, radius: 0.72 },
  bone_archer: { hp: 43, speed: 3.4, damage: 16, radius: 0.54 },
  shadow_elite: { hp: 245, speed: 4.3, damage: 29, radius: 0.85 },
  treasure_goblin: { hp: 155, speed: 5.5, damage: 0, radius: 0.62 },
};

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

interface EnemyProjectile {
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  damage: number;
  life: number;
  color: string;
  sourceName?: string;
}

interface BossRuntimeState {
  skillStep: number;
  phase: 'chase' | 'windup_aoe' | 'windup_charge' | 'charging' | 'whirlwind';
  phaseTimer: number;
  targetX: number;
  targetZ: number;
  aoeRadius: number;
  whirlTick: number;
  phaseText: string;
}

const GRID_CELL_SIZE = 3.5;

/**
 * 敌人与 Boss AI 管理器：
 * 1. 基于空间哈希网格的高效邻近分离，保障 120+ 怪同屏流畅 60fps
 * 2. 多兵种行为（骷髅兵、S形蛇怪、红线蓄力冲锋石甲怪、风筝骨弓手、暗影精英）
 * 3. 三位阶段/无尽 Boss 的专属招式循环与红线/红圈地面预警
 * 4. 玩家护盾抵伤、受击无敌帧与不屈复活震退
 */
export class EnemyManager {
  enemies: EnemyState[] = [];
  private projectiles: EnemyProjectile[] = [];
  private stunTimers: Map<number, number> = new Map();
  private burnTickTimers: Map<number, number> = new Map();
  private bossStates: Map<number, BossRuntimeState> = new Map();
  private spatialGrid: Map<number, EnemyState[]> = new Map();

  private nextEnemyId = 1;
  private elapsedSec = 0;
  private ninjaId: NinjaId = 'kai';
  private lastDamageSourceName = '暗影敌潮';

  reset(ninjaId: NinjaId = 'kai'): void {
    this.enemies = [];
    this.projectiles = [];
    this.stunTimers.clear();
    this.burnTickTimers.clear();
    this.bossStates.clear();
    this.spatialGrid.clear();
    this.nextEnemyId = 1;
    this.elapsedSec = 0;
    this.ninjaId = ninjaId;
    this.lastDamageSourceName = '暗影敌潮';
  }

  getLastDamageSource(): string {
    return this.lastDamageSourceName;
  }

  setNinjaId(ninjaId: NinjaId): void {
    this.ninjaId = ninjaId;
  }

  getProjectiles(): ReadonlyArray<EnemyProjectile> {
    return this.projectiles;
  }

  /** 生成常规/精英敌人 */
  spawnEnemy(
    kind: EnemyKind,
    x: number,
    z: number,
    hpMult: number,
    dmgMult: number,
    isElite = false,
  ): EnemyState {
    if (
      kind === 'boss_samukai' ||
      kind === 'boss_pythor' ||
      kind === 'boss_garmadon'
    ) {
      const bCfg = BOSSES[kind];
      const boss: EnemyState = {
        id: this.nextEnemyId++,
        kind,
        x,
        z,
        vx: 0,
        vz: 0,
        hp: Math.round(bCfg.baseHp * hpMult),
        maxHp: Math.round(bCfg.baseHp * hpMult),
        radius: bCfg.radius,
        speed: bCfg.speed,
        damage: Math.round(bCfg.damage * dmgMult),
        isElite: true,
        isBoss: true,
        bossName: bCfg.name,
        flashTimer: 0,
        burnTimer: 0,
        burnDps: 0,
        shockTimer: 0,
        chillTimer: 0,
        stateTimer: 0,
        attackCooldown: 2.2,
      };
      this.enemies.push(boss);
      this.bossStates.set(boss.id, {
        skillStep: 0,
        phase: 'chase',
        phaseTimer: 0,
        targetX: x,
        targetZ: z,
        aoeRadius: 4.5,
        whirlTick: 0,
        phaseText: bCfg.skillsDesc,
      });
      return boss;
    }

    const spec = ENEMY_SPECS[kind];
    const eliteFlag = isElite || kind === 'shadow_elite';
    const eliteHpScale = isElite && kind !== 'shadow_elite' ? 2.4 : 1.0;
    const eliteDmgScale = isElite && kind !== 'shadow_elite' ? 1.35 : 1.0;
    const finalHp = Math.max(10, Math.round(spec.hp * hpMult * eliteHpScale));

    const enemy: EnemyState = {
      id: this.nextEnemyId++,
      kind,
      x,
      z,
      vx: 0,
      vz: 0,
      hp: finalHp,
      maxHp: finalHp,
      radius: spec.radius * (isElite && kind !== 'shadow_elite' ? 1.25 : 1.0),
      speed: spec.speed,
      damage: Math.max(4, Math.round(spec.damage * dmgMult * eliteDmgScale)),
      isElite: eliteFlag,
      isBoss: false,
      flashTimer: 0,
      burnTimer: 0,
      burnDps: 0,
      shockTimer: 0,
      chillTimer: 0,
      stateTimer: kind === 'treasure_goblin' ? 22.0 : 0,
      chargePhase: kind === 'stone_charger' ? 'idle' : undefined,
      attackCooldown:
        kind === 'stone_charger'
          ? 1.5 + Math.random() * 1.2
          : kind === 'bone_archer'
            ? 1.2 + Math.random() * 1.0
            : 0.4,
    };
    this.enemies.push(enemy);
    return enemy;
  }

  /** 生成阶段或无尽 Boss 并播报横幅与音效 */
  spawnBoss(
    kind: 'boss_samukai' | 'boss_pythor' | 'boss_garmadon',
    x: number,
    z: number,
    hpMult: number,
    dmgMult: number,
    callbacks: CombatCallbacks,
  ): EnemyState {
    const cfg = BOSSES[kind];
    const boss = this.spawnEnemy(kind, x, z, hpMult, dmgMult, true);

    callbacks.onPlaySfx('boss_spawn');
    callbacks.onScreenShake(0.45);
    callbacks.onBanner(
      `⚠ ${cfg.title} · ${cfg.name} 降临战场！`,
      cfg.accentColor,
    );
    callbacks.onSpawnFx('synergy_burst', {
      x,
      z,
      radius: 5.5,
      color: cfg.accentColor,
    });
    return boss;
  }

  /** 对单个敌人结算伤害、元素异常、闪白、伤害数字与击杀判定 */
  damageEnemy(
    enemy: EnemyState,
    rawDamage: number,
    element: ElementType,
    player: PlayerState,
    callbacks: CombatCallbacks,
    isCrit = false,
    isSynergy = false,
  ): { killed: boolean; finalDamage: number } {
    if (enemy.hp <= 0) {
      return { killed: false, finalDamage: 0 };
    }

    // 感电易伤 +15%；赞被动对冰冻/减速敌人额外增伤 +12%
    const shockVuln = enemy.shockTimer > 0 ? 1.15 : 1.0;
    const zaneIceVuln =
      this.ninjaId === 'zane' && enemy.chillTimer > 0 ? 1.12 : 1.0;

    const finalDamage = Math.max(
      1,
      Math.round(rawDamage * shockVuln * zaneIceVuln),
    );
    enemy.hp -= finalDamage;
    enemy.flashTimer = 0.12;

    // 附着元素状态
    if (element === 'fire') {
      enemy.burnTimer = Math.max(enemy.burnTimer, 3.0);
      enemy.burnDps = Math.max(enemy.burnDps, finalDamage * 0.24);
    } else if (element === 'lightning') {
      enemy.shockTimer = Math.max(enemy.shockTimer, 3.5);
    } else if (element === 'ice') {
      enemy.chillTimer = Math.max(enemy.chillTimer, 3.0);
    }

    callbacks.onDamageNumber({
      id: Math.floor(Math.random() * 1_000_000_000),
      worldX: enemy.x + (Math.random() - 0.5) * 0.4,
      worldY: enemy.isBoss ? 2.6 : 1.35,
      worldZ: enemy.z,
      amount: finalDamage,
      color: isSynergy
        ? '#fde047'
        : isCrit
          ? '#fb923c'
          : ELEMENT_COLORS[element],
      isCrit,
      isSynergy,
      label: isSynergy ? '连携' : isCrit ? '暴击' : undefined,
    });

    callbacks.onHitEnemy(enemy, finalDamage, element, isCrit);

    if (enemy.hp <= 0) {
      enemy.hp = 0;
      callbacks.onKillEnemy(enemy);
      callbacks.onPlaySfx('brick_break');
      return { killed: true, finalDamage };
    }

    return { killed: false, finalDamage };
  }

  /** 定身/震晕全场敌人（翡翠古钟等设施事件使用） */
  stunAllEnemies(duration: number): void {
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const d = e.isBoss ? duration * 0.45 : duration;
      const curr = this.stunTimers.get(e.id) ?? 0;
      this.stunTimers.set(e.id, Math.max(curr, d));
    }
  }

  /** 获取当前场上存活 Boss 的 HUD 血条状态 */
  getActiveBossHud(): BossHudState | null {
    let best: EnemyState | null = null;
    for (const e of this.enemies) {
      if (e.isBoss && e.hp > 0) {
        if (!best || e.maxHp >= best.maxHp) {
          best = e;
        }
      }
    }
    if (!best) return null;
    if (
      best.kind !== 'boss_samukai' &&
      best.kind !== 'boss_pythor' &&
      best.kind !== 'boss_garmadon'
    ) {
      return null;
    }

    const cfg = BOSSES[best.kind];
    const runtime = this.bossStates.get(best.id);
    return {
      id: best.id,
      kind: best.kind,
      name: cfg.name,
      title: cfg.title,
      hp: Math.ceil(best.hp),
      maxHp: best.maxHp,
      phaseText: runtime?.phaseText ?? cfg.skillsDesc,
    };
  }

  /** 每帧更新怪物异常状态、AI 移动、投射物、玩家受击与复活 */
  update(
    dt: number,
    player: PlayerState,
    world: WorldQuery,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
  ): void {
    this.elapsedSec += dt;

    // 1. 更新状态计时与灼烧跳字，同时剔除已死亡怪物
    const alive: EnemyState[] = [];
    for (const e of this.enemies) {
      if (e.hp <= 0) {
        this.cleanupEnemyMaps(e.id);
        continue;
      }

      if (e.flashTimer > 0) e.flashTimer = Math.max(0, e.flashTimer - dt);
      if (e.shockTimer > 0) e.shockTimer = Math.max(0, e.shockTimer - dt);
      if (e.chillTimer > 0) e.chillTimer = Math.max(0, e.chillTimer - dt);
      if (e.attackCooldown > 0) {
        e.attackCooldown = Math.max(0, e.attackCooldown - dt);
      }

      const stun = this.stunTimers.get(e.id) ?? 0;
      if (stun > 0) {
        const nextStun = stun - dt;
        if (nextStun <= 0) {
          this.stunTimers.delete(e.id);
        } else {
          this.stunTimers.set(e.id, nextStun);
        }
      }

      if (e.burnTimer > 0) {
        e.burnTimer = Math.max(0, e.burnTimer - dt);
        const tick = (this.burnTickTimers.get(e.id) ?? 0) + dt;
        if (tick >= 0.5) {
          this.burnTickTimers.set(e.id, tick - 0.5);
          const burnAmt = Math.max(1, Math.round(e.burnDps * 0.5));
          const res = this.damageEnemy(
            e,
            burnAmt,
            'fire',
            player,
            callbacks,
            false,
            false,
          );
          if (res.killed || e.hp <= 0) {
            this.cleanupEnemyMaps(e.id);
            continue;
          }
        } else {
          this.burnTickTimers.set(e.id, tick);
        }
      }

      alive.push(e);
    }
    this.enemies = alive;

    // 2. 构建空间哈希网格用于 O(N) 邻近分离排斥
    this.rebuildSpatialGrid();

    // 3. 逐个更新怪物移动/AI/碰撞玩家
    let playerTookDamageThisFrame = false;

    for (const e of this.enemies) {
      if (e.hp <= 0) continue;

      const isStunned = (this.stunTimers.get(e.id) ?? 0) > 0;
      const chillFactor = e.chillTimer > 0 ? 0.55 : 1.0;

      if (!isStunned) {
        if (e.isBoss) {
          this.updateBossBehavior(
            e,
            dt,
            chillFactor,
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
          );
        } else {
          this.updateMinionBehavior(e, dt, chillFactor, player, callbacks);
        }
      } else {
        e.vx = 0;
        e.vz = 0;
      }

      // 非冲锋状态施加邻近排斥分离力，防止怪物全部挤成一团
      if (e.chargePhase !== 'charging') {
        const sep = this.computeSeparationForce(e);
        e.x += sep.fx * dt;
        e.z += sep.fz * dt;
      }

      // 贴合世界碰撞与边界约束
      const resolved = world.resolveMovement(e.x, e.z, e.radius);
      const clamped = world.clampToArena(resolved.x, resolved.z, e.radius + 0.5);
      e.x = clamped.x;
      e.z = clamped.z;

      // 与玩家身体接触扣血判定（盗宝骷髅不造成碰撞伤害）
      if (
        e.kind !== 'treasure_goblin' &&
        !playerTookDamageThisFrame &&
        player.invulnTimer <= 0 &&
        player.hp > 0
      ) {
        const dx = player.x - e.x;
        const dz = player.z - e.z;
        const hitDist = e.radius + 0.52;
        if (dx * dx + dz * dz <= hitDist * hitDist) {
          playerTookDamageThisFrame = true;
          this.applyDamageToPlayer(
            e.damage,
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES[e.kind],
          );
        }
      }
    }

    // 4. 更新敌方投射物
    this.updateEnemyProjectiles(
      dt,
      player,
      world,
      callbacks,
      onPlayerDamaged,
      onPlayerRevived,
    );
  }

  // ------------------------------------------------------------------
  // 常规怪 AI 行为
  // ------------------------------------------------------------------

  private updateMinionBehavior(
    e: EnemyState,
    dt: number,
    chillFactor: number,
    player: PlayerState,
    callbacks: CombatCallbacks,
  ): void {
    // 通用短暂受击硬直（盗宝骷髅单独走逃跑计时）
    if (e.kind !== 'stone_charger' && e.kind !== 'treasure_goblin' && e.stateTimer > 0) {
      e.stateTimer = Math.max(0, e.stateTimer - dt);
      e.vx = 0;
      e.vz = 0;
      return;
    }

    const dx = player.x - e.x;
    const dz = player.z - e.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    const dirX = dx / dist;
    const dirZ = dz / dist;

    switch (e.kind) {
      case 'treasure_goblin': {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          e.hp = 0;
          callbacks.onBanner('💨 黄金盗宝骷髅带着宝箱逃走了…', '#94a3b8');
          return;
        }
        // 朝远离玩家方向高速逃窜；若靠近边缘则加上切线绕行
        const spd = e.speed * chillFactor;
        const awayX = -dirX;
        const awayZ = -dirZ;
        const edgeDist = Math.max(Math.abs(e.x), Math.abs(e.z));
        let moveX = awayX;
        let moveZ = awayZ;
        if (edgeDist > 64) {
          const sign = e.id % 2 === 0 ? 1 : -1;
          moveX = awayX * 0.35 - awayZ * 0.9 * sign;
          moveZ = awayZ * 0.35 + awayX * 0.9 * sign;
          const mLen = Math.hypot(moveX, moveZ) || 1;
          moveX /= mLen;
          moveZ /= mLen;
        }
        e.vx = moveX * spd;
        e.vz = moveZ * spd;
        e.x += e.vx * dt;
        e.z += e.vz * dt;
        break;
      }

      case 'skeleton':
      case 'shadow_elite': {
        const spd = e.speed * chillFactor;
        e.vx = dirX * spd;
        e.vz = dirZ * spd;
        e.x += e.vx * dt;
        e.z += e.vz * dt;
        break;
      }

      case 'serpentine': {
        // S 型灵巧蛇行追击
        const sway = Math.sin(this.elapsedSec * 5.2 + e.id * 1.3) * 0.45;
        const perpX = -dirZ;
        const perpZ = dirX;
        const spd = e.speed * chillFactor;
        e.vx = (dirX + perpX * sway) * spd;
        e.vz = (dirZ + perpZ * sway) * spd;
        e.x += e.vx * dt;
        e.z += e.vz * dt;
        break;
      }

      case 'stone_charger': {
        if (e.chargePhase === 'windup') {
          e.vx = 0;
          e.vz = 0;
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.chargePhase = 'charging';
            e.stateTimer = 0.55;
          }
        } else if (e.chargePhase === 'charging') {
          const chargeSpeed = 13.8 * chillFactor;
          const cx = e.chargeDirX ?? dirX;
          const cz = e.chargeDirZ ?? dirZ;
          e.vx = cx * chargeSpeed;
          e.vz = cz * chargeSpeed;
          e.x += e.vx * dt;
          e.z += e.vz * dt;
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.chargePhase = 'idle';
            e.attackCooldown = 3.6;
          }
        } else {
          // 接近玩家 9.5m 内停顿 0.8s 拉红线预警
          if (dist <= 9.5 && e.attackCooldown <= 0) {
            e.chargePhase = 'windup';
            e.stateTimer = 0.8;
            e.chargeDirX = dirX;
            e.chargeDirZ = dirZ;
            e.vx = 0;
            e.vz = 0;
            callbacks.onSpawnFx('charge_line', {
              x: e.x,
              z: e.z,
              dirX,
              dirZ,
              length: 10.5,
              width: 1.3,
              duration: 0.8,
              color: '#ef4444',
            });
          } else {
            const spd = e.speed * chillFactor;
            e.vx = dirX * spd;
            e.vz = dirZ * spd;
            e.x += e.vx * dt;
            e.z += e.vz * dt;
          }
        }
        break;
      }

      case 'bone_archer': {
        const spd = e.speed * chillFactor;
        if (dist > 11.5) {
          e.vx = dirX * spd;
          e.vz = dirZ * spd;
        } else if (dist < 7.2) {
          e.vx = -dirX * spd * 0.75;
          e.vz = -dirZ * spd * 0.75;
        } else {
          // 横移走位并远程放箭
          const strafe = (e.id % 2 === 0 ? 1 : -1) * 0.55;
          e.vx = -dirZ * spd * strafe;
          e.vz = dirX * spd * strafe;
        }
        e.x += e.vx * dt;
        e.z += e.vz * dt;

        if (dist <= 14.5 && e.attackCooldown <= 0) {
          e.attackCooldown = 2.45;
          const arrowSpeed = 11.5;
          this.projectiles.push({
            x: e.x,
            z: e.z,
            vx: dirX * arrowSpeed,
            vz: dirZ * arrowSpeed,
            radius: 0.35,
            damage: e.damage,
            life: 1.75,
            color: '#e2e8f0',
            sourceName: ENEMY_DISPLAY_NAMES.bone_archer,
          });
          callbacks.onSpawnFx('enemy_projectile', {
            x: e.x,
            z: e.z,
            dirX,
            dirZ,
            speed: arrowSpeed,
            life: 1.75,
            color: '#e2e8f0',
          });
        }
        break;
      }
    }
  }

  // ------------------------------------------------------------------
  // 3 位 Boss 专属招式循环 + 预警
  // ------------------------------------------------------------------

  private updateBossBehavior(
    boss: EnemyState,
    dt: number,
    chillFactor: number,
    player: PlayerState,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
  ): void {
    const state = this.bossStates.get(boss.id);
    if (!state) return;

    const dx = player.x - boss.x;
    const dz = player.z - boss.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    const dirX = dx / dist;
    const dirZ = dz / dist;

    // 1. 正在执行招式阶段
    if (state.phase === 'windup_aoe') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        // 引爆红圈 AOE 攻击
        const r = state.aoeRadius;
        const pdx = player.x - state.targetX;
        const pdz = player.z - state.targetZ;
        if (pdx * pdx + pdz * pdz <= (r + 0.5) ** 2) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.25),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES[boss.kind],
          );
        }
        callbacks.onScreenShake(0.3);
        callbacks.onSpawnFx('synergy_burst', {
          x: state.targetX,
          z: state.targetZ,
          radius: r,
          color:
            boss.kind === 'boss_garmadon'
              ? '#a855f7'
              : boss.kind === 'boss_pythor'
                ? '#a3e635'
                : '#dc2626',
        });

        // 加满都魔王冲击波附带 8 向暗影弹
        if (boss.kind === 'boss_garmadon') {
          this.spawnRadialProjectiles(
            boss.x,
            boss.z,
            8,
            10.5,
            Math.round(boss.damage * 0.85),
            '#a855f7',
          );
        }

        state.phase = 'chase';
        boss.attackCooldown = 2.6;
      }
      return;
    }

    if (state.phase === 'windup_charge') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        state.phase = 'charging';
        state.phaseTimer = 0.65;
      }
      return;
    }

    if (state.phase === 'charging') {
      const spd = 15.5 * chillFactor;
      boss.vx = (boss.chargeDirX ?? dirX) * spd;
      boss.vz = (boss.chargeDirZ ?? dirZ) * spd;
      boss.x += boss.vx * dt;
      boss.z += boss.vz * dt;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        state.phase = 'chase';
        boss.attackCooldown = 2.5;
      }
      return;
    }

    if (state.phase === 'whirlwind') {
      const spd = boss.speed * 1.45 * chillFactor;
      boss.vx = dirX * spd;
      boss.vz = dirZ * spd;
      boss.x += boss.vx * dt;
      boss.z += boss.vz * dt;

      state.whirlTick -= dt;
      if (state.whirlTick <= 0) {
        state.whirlTick = 0.45;
        callbacks.onSpawnFx('spinjitzu', {
          x: boss.x,
          z: boss.z,
          radius: 3.4,
          color: '#18181b',
          accentColor: '#a855f7',
        });
        if (dist <= 3.5) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 0.75),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES[boss.kind],
          );
        }
      }

      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        state.phase = 'chase';
        boss.attackCooldown = 2.8;
      }
      return;
    }

    // 2. 追击移动与技能触发决策
    const chaseSpd = boss.speed * chillFactor;
    boss.vx = dirX * chaseSpd;
    boss.vz = dirZ * chaseSpd;
    boss.x += boss.vx * dt;
    boss.z += boss.vz * dt;

    if (boss.attackCooldown > 0) return;

    const step = state.skillStep % 3;
    state.skillStep += 1;

    if (boss.kind === 'boss_samukai') {
      if (step === 0) {
        // 四臂骨刃横扫（圆圈红圈预警）
        state.phase = 'windup_aoe';
        state.phaseTimer = 0.85;
        state.targetX = boss.x;
        state.targetZ = boss.z;
        state.aoeRadius = 4.6;
        state.phaseText = '四臂骨刃横扫蓄力中！';
        callbacks.onSpawnFx('warn_circle', {
          x: boss.x,
          z: boss.z,
          radius: state.aoeRadius,
          duration: 0.85,
          color: '#ef4444',
        });
      } else if (step === 1) {
        // 狂暴红线冲锋
        state.phase = 'windup_charge';
        state.phaseTimer = 0.9;
        boss.chargeDirX = dirX;
        boss.chargeDirZ = dirZ;
        state.phaseText = '狂暴冲锋瞄准！';
        callbacks.onSpawnFx('charge_line', {
          x: boss.x,
          z: boss.z,
          dirX,
          dirZ,
          length: 13.0,
          width: 2.2,
          duration: 0.9,
          color: '#ef4444',
        });
      } else {
        // 召唤骷髅突击队
        state.phaseText = '召唤骷髅突击队！';
        this.summonMinionsAround(boss.x, boss.z, 'skeleton', 4, boss.maxHp / 2600, boss.damage / 24);
        boss.attackCooldown = 2.6;
      }
    } else if (boss.kind === 'boss_pythor') {
      if (step === 0) {
        // 毒液扇形弹幕
        state.phaseText = '毒液扇形弹幕！';
        const baseAngle = Math.atan2(dirX, dirZ);
        for (let i = -2; i <= 2; i++) {
          const a = baseAngle + i * 0.22;
          const spd = 10.5;
          const vx = Math.sin(a) * spd;
          const vz = Math.cos(a) * spd;
          this.projectiles.push({
            x: boss.x,
            z: boss.z,
            vx,
            vz,
            radius: 0.45,
            damage: Math.round(boss.damage * 0.85),
            life: 2.0,
            color: '#a3e635',
            sourceName: ENEMY_DISPLAY_NAMES.boss_pythor,
          });
          callbacks.onSpawnFx('enemy_projectile', {
            x: boss.x,
            z: boss.z,
            dirX: Math.sin(a),
            dirZ: Math.cos(a),
            speed: spd,
            life: 2.0,
            color: '#a3e635',
          });
        }
        boss.attackCooldown = 2.4;
      } else if (step === 1) {
        // 毒雾突袭预警爆破
        state.phase = 'windup_aoe';
        state.phaseTimer = 0.8;
        state.targetX = player.x;
        state.targetZ = player.z;
        state.aoeRadius = 4.2;
        state.phaseText = '蛇怪毒爆锁定！';
        callbacks.onSpawnFx('warn_circle', {
          x: state.targetX,
          z: state.targetZ,
          radius: state.aoeRadius,
          duration: 0.8,
          color: '#a3e635',
        });
      } else {
        state.phaseText = '蛇怪大军围剿！';
        this.summonMinionsAround(boss.x, boss.z, 'serpentine', 4, boss.maxHp / 5600, boss.damage / 32);
        boss.attackCooldown = 2.6;
      }
    } else {
      // boss_garmadon
      if (step === 0) {
        // 暗影冲击波 + 环形暗影弹
        state.phase = 'windup_aoe';
        state.phaseTimer = 0.95;
        state.targetX = boss.x;
        state.targetZ = boss.z;
        state.aoeRadius = 6.2;
        state.phaseText = '暗影冲击波蓄力！';
        callbacks.onSpawnFx('warn_circle', {
          x: boss.x,
          z: boss.z,
          radius: state.aoeRadius,
          duration: 0.95,
          color: '#a855f7',
        });
      } else if (step === 1) {
        // 四武器毁灭旋风
        state.phase = 'whirlwind';
        state.phaseTimer = 2.4;
        state.whirlTick = 0.1;
        state.phaseText = '四武器毁灭旋风！';
        callbacks.onBanner('加满都发动「四武器毁灭旋风」注意走位！', '#a855f7');
      } else {
        // 暗影精英召唤
        state.phaseText = '暗影军团降临！';
        this.summonMinionsAround(boss.x, boss.z, 'shadow_elite', 2, boss.maxHp / 11500, boss.damage / 42);
        boss.attackCooldown = 3.0;
      }
    }
  }

  private summonMinionsAround(
    cx: number,
    cz: number,
    kind: EnemyKind,
    count: number,
    hpScale: number,
    dmgScale: number,
  ): void {
    if (this.enemies.length >= 145) return;
    for (let i = 0; i < count; i++) {
      if (this.enemies.length >= 148) break;
      const a = (i * Math.PI * 2) / count + Math.random() * 0.4;
      const r = 3.2 + Math.random() * 1.5;
      this.spawnEnemy(
        kind,
        cx + Math.cos(a) * r,
        cz + Math.sin(a) * r,
        Math.max(0.9, hpScale),
        Math.max(0.9, dmgScale),
      );
    }
  }

  private spawnRadialProjectiles(
    cx: number,
    cz: number,
    count: number,
    speed: number,
    damage: number,
    color: string,
  ): void {
    for (let i = 0; i < count; i++) {
      const a = (i * Math.PI * 2) / count;
      this.projectiles.push({
        x: cx,
        z: cz,
        vx: Math.sin(a) * speed,
        vz: Math.cos(a) * speed,
        radius: 0.42,
        damage,
        life: 2.2,
        color,
        sourceName: ENEMY_DISPLAY_NAMES.boss_garmadon,
      });
    }
  }

  private updateEnemyProjectiles(
    dt: number,
    player: PlayerState,
    world: WorldQuery,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
  ): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.projectiles.splice(i, 1);
        continue;
      }

      p.x += p.vx * dt;
      p.z += p.vz * dt;

      // 出界销毁
      const half = world.worldSize * 0.5;
      if (Math.abs(p.x) > half || Math.abs(p.z) > half) {
        this.projectiles.splice(i, 1);
        continue;
      }

      if (player.invulnTimer <= 0 && player.hp > 0) {
        const dx = player.x - p.x;
        const dz = player.z - p.z;
        const r = p.radius + 0.5;
        if (dx * dx + dz * dz <= r * r) {
          this.projectiles.splice(i, 1);
          this.applyDamageToPlayer(
            p.damage,
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            p.sourceName ?? '敌方弹幕',
          );
        }
      }
    }
  }

  private applyDamageToPlayer(
    amount: number,
    player: PlayerState,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
    sourceName = '暗影敌潮',
  ): void {
    if (player.invulnTimer > 0 || player.hp <= 0) return;

    this.lastDamageSourceName = sourceName;
    const totalDamage = Math.max(1, Math.round(amount));
    let remaining = totalDamage;
    let shieldLost = 0;
    if (player.shield > 0) {
      shieldLost = Math.min(player.shield, remaining);
      player.shield -= shieldLost;
      remaining -= shieldLost;
    }

    let hpLost = 0;
    if (remaining > 0) {
      const prevHp = player.hp;
      player.hp = Math.max(0, player.hp - remaining);
      hpLost = Math.max(0, Math.round(prevHp - player.hp));
    }

    // 绝境逢生递减概率翻盘判定：首次 100% -> 第2次 30% -> 第3次起 3%（45s 冷却）
    let secondWindTriggered = false;
    const hpRatioAfter = player.hp / Math.max(1, player.maxHp);
    if (
      hpLost > 0 &&
      player.secondWindCooldown <= 0 &&
      (player.hp <= 0 || hpRatioAfter <= 0.15)
    ) {
      const prob =
        player.secondWindCount === 0
          ? 1.0
          : player.secondWindCount === 1
            ? 0.3
            : 0.03;
      if (Math.random() < prob) {
        secondWindTriggered = true;
        player.secondWindCount += 1;
        player.secondWindCooldown = 45;
        if (player.hp <= 0) {
          player.hp = Math.max(1, Math.round(player.maxHp * 0.12));
        }
        player.invulnTimer = 1.8;

        // 震飞并眩晕 9m 内非 Boss 敌群
        const swR2 = 81;
        for (const e of this.enemies) {
          if (e.hp <= 0 || e.isBoss) continue;
          const dx = e.x - player.x;
          const dz = e.z - player.z;
          const d2 = dx * dx + dz * dz;
          if (d2 <= swR2 && d2 > 0.001) {
            const dist = Math.sqrt(d2);
            e.x += (dx / dist) * 5.5;
            e.z += (dz / dist) * 5.5;
            this.stunTimers.set(e.id, 1.2);
          }
        }

        callbacks.onPlaySfx('second_wind');
        callbacks.onScreenShake(0.5);
        callbacks.onBanner(
          `⚡ 绝境逢生（第${player.secondWindCount}次）！黄金锁血 · 治愈茶碗已爆出！`,
          '#facc15',
        );
        callbacks.onSpawnFx('revive_wave', {
          x: player.x,
          z: player.z,
          radius: 9,
          color: '#facc15',
        });
      }
    }

    if (!secondWindTriggered) {
      player.invulnTimer = 0.42;
      callbacks.onPlaySfx(hpLost > 0 ? 'hurt' : 'shield_hit');
      callbacks.onScreenShake(hpLost > 0 ? 0.34 : 0.16);
    }

    onPlayerDamaged({
      totalDamage,
      hpLost,
      shieldLost: Math.round(shieldLost),
      sourceName,
      secondWindTriggered,
    });

    if (player.hp <= 0 && player.revivesLeft > 0) {
      player.revivesLeft -= 1;
      player.hp = Math.round(player.maxHp * 0.75);
      player.maxShield = Math.max(player.maxShield, 40);
      player.shield = Math.round(player.maxShield * 0.6);
      player.invulnTimer = 2.5;

      // 复活震退周围 10m 内非 Boss 敌群
      const pushR2 = 100;
      for (const e of this.enemies) {
        if (e.hp <= 0 || e.isBoss) continue;
        const dx = e.x - player.x;
        const dz = e.z - player.z;
        const d2 = dx * dx + dz * dz;
        if (d2 <= pushR2 && d2 > 0.001) {
          const dist = Math.sqrt(d2);
          e.x += (dx / dist) * 6.5;
          e.z += (dz / dist) * 6.5;
          this.stunTimers.set(e.id, 1.5);
        }
      }

      callbacks.onPlaySfx('revive');
      callbacks.onScreenShake(0.45);
      callbacks.onBanner('吴大师不屈契约生效！原地复苏震退敌群！', '#facc15');
      callbacks.onSpawnFx('revive_wave', {
        x: player.x,
        z: player.z,
        radius: 10,
        color: '#facc15',
      });
      onPlayerRevived();
    }
  }

  // ------------------------------------------------------------------
  // 空间哈希网格分离排斥
  // ------------------------------------------------------------------

  private rebuildSpatialGrid(): void {
    this.spatialGrid.clear();
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const key = this.cellKey(
        Math.floor(e.x / GRID_CELL_SIZE),
        Math.floor(e.z / GRID_CELL_SIZE),
      );
      let bucket = this.spatialGrid.get(key);
      if (!bucket) {
        bucket = [];
        this.spatialGrid.set(key, bucket);
      }
      bucket.push(e);
    }
  }

  private computeSeparationForce(e: EnemyState): { fx: number; fz: number } {
    const cx = Math.floor(e.x / GRID_CELL_SIZE);
    const cz = Math.floor(e.z / GRID_CELL_SIZE);
    let fx = 0;
    let fz = 0;
    let checks = 0;

    for (let gx = cx - 1; gx <= cx + 1; gx++) {
      for (let gz = cz - 1; gz <= cz + 1; gz++) {
        const bucket = this.spatialGrid.get(this.cellKey(gx, gz));
        if (!bucket) continue;
        for (const other of bucket) {
          if (other === e) continue;
          const dx = e.x - other.x;
          const dz = e.z - other.z;
          const minDist = e.radius + other.radius + 0.12;
          const d2 = dx * dx + dz * dz;
          if (d2 < minDist * minDist) {
            if (d2 > 0.0004) {
              const dist = Math.sqrt(d2);
              const strength = ((minDist - dist) / minDist) * 5.2;
              fx += (dx / dist) * strength;
              fz += (dz / dist) * strength;
            } else {
              fx += ((e.id % 2 === 0 ? 1 : -1) * 2.5);
              fz += ((e.id % 3 === 0 ? 1 : -1) * 2.5);
            }
          }
          checks += 1;
          if (checks >= 16) return { fx, fz };
        }
      }
    }
    return { fx, fz };
  }

  private cellKey(gx: number, gz: number): number {
    return ((gx + 512) << 10) | (gz + 512);
  }

  private cleanupEnemyMaps(id: number): void {
    this.stunTimers.delete(id);
    this.burnTickTimers.delete(id);
    this.bossStates.delete(id);
  }
}
