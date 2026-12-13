import { BOSSES, ENEMY_DISPLAY_NAMES } from '../config';
import type {
  BossHudState,
  BossTransformEvent,
  CombatCallbacks,
  DodgePromptHudState,
  ElementType,
  EnemyKind,
  EnemyState,
  NinjaId,
  PlayerDamageInfo,
  PlayerState,
  WorldQuery,
} from '../types';

function isMechanicStructure(kind: EnemyKind): boolean {
  return kind === 'blood_totem' || kind === 'fang_altar' || kind === 'shadow_pillar';
}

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
  blood_totem: { hp: 550, speed: 0, damage: 0, radius: 0.72 },
  fang_altar: { hp: 1150, speed: 0, damage: 0, radius: 0.78 },
  shadow_pillar: { hp: 1650, speed: 0, damage: 0, radius: 0.8 },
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

interface PendingBloodStrike {
  x: number;
  z: number;
  radius: number;
  timer: number;
  damage: number;
  sourceName: string;
  fxKind?: string;
  color?: string;
}

interface BossRuntimeState {
  skillStep: number;
  stage: 1 | 2 | 3;
  phase:
    | 'chase'
    | 'windup_aoe'
    | 'windup_charge'
    | 'charging'
    | 'whirlwind'
    | 'leap_up'
    | 'leap_slam'
    | 'windup_screen_pulse'
    | 'stealth_stalk'
    | 'ambush_strike';
  phaseTimer: number;
  phaseMaxTimer: number;
  targetX: number;
  targetZ: number;
  aoeRadius: number;
  whirlTick: number;
  phaseText: string;
  leapSlamsLeft: number;
  ambushCountLeft: number;
  weaponIndex: number;
  p2Triggered: boolean;
  p3Triggered: boolean;
  hadTotemsAlive: boolean;
  totemAttackTimer: number;
  totemLinkFxTimer: number;
  p3StrikeTimer: number;
  chargeTrailTimer: number;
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
  private pendingStrikes: PendingBloodStrike[] = [];
  private activeDodgePrompt: DodgePromptHudState | null = null;

  private nextEnemyId = 1;
  private elapsedSec = 0;
  private ninjaId: NinjaId = 'kai';
  private lastDamageSourceName = '暗影敌潮';

  reset(ninjaId: NinjaId = 'kai'): void {
    this.enemies = [];
    this.projectiles = [];
    this.pendingStrikes = [];
    this.activeDodgePrompt = null;
    this.stunTimers.clear();
    this.burnTickTimers.clear();
    this.bossStates.clear();
    this.spatialGrid.clear();
    this.nextEnemyId = 1;
    this.elapsedSec = 0;
    this.ninjaId = ninjaId;
    this.lastDamageSourceName = '暗影敌潮';
  }

  getActiveDodgePrompt(): DodgePromptHudState | null {
    return this.activeDodgePrompt;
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
        attackCooldown: 1.75,
        visualY: 0,
        damageReduction: 0,
        vulnTimer: 0,
        invulnerable: false,
        stealthAlpha: 1,
        transformStage: 1,
      };
      this.enemies.push(boss);
      this.bossStates.set(boss.id, {
        skillStep: 0,
        stage: 1,
        phase: 'chase',
        phaseTimer: 0,
        phaseMaxTimer: 1,
        targetX: x,
        targetZ: z,
        aoeRadius: 4.5,
        whirlTick: 0,
        phaseText:
          kind === 'boss_samukai'
            ? '跃空砸地与赤刃冲锋'
            : kind === 'boss_pythor'
              ? '光学隐身潜行与剧毒齐射'
              : '四大黄金武器共鸣轮转',
        leapSlamsLeft: 1,
        ambushCountLeft: 1,
        weaponIndex: 0,
        p2Triggered: false,
        p3Triggered: false,
        hadTotemsAlive: false,
        totemAttackTimer: 2.2,
        totemLinkFxTimer: 0.3,
        p3StrikeTimer: 3.0,
        chargeTrailTimer: 0.18,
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
    if (enemy.invulnerable) {
      callbacks.onDamageNumber({
        id: Math.floor(Math.random() * 1_000_000_000),
        worldX: enemy.x,
        worldY: enemy.isBoss ? 2.8 + (enemy.visualY ?? 0) : 1.4,
        worldZ: enemy.z,
        amount: 0,
        color: '#38bdf8',
        label: '无敌变身中',
      });
      return { killed: false, finalDamage: 0 };
    }

    // 感电易伤 +15%；赞被动对冰冻/减速敌人额外增伤 +12%
    const shockVuln = enemy.shockTimer > 0 ? 1.15 : 1.0;
    const zaneIceVuln =
      this.ninjaId === 'zane' && enemy.chillTimer > 0 ? 1.12 : 1.0;
    const shieldMult = 1 - Math.max(0, Math.min(0.9, enemy.damageReduction ?? 0));
    const breakVuln = (enemy.vulnTimer ?? 0) > 0 ? 1.4 : 1.0;

    const finalDamage = Math.max(
      1,
      Math.round(rawDamage * shockVuln * zaneIceVuln * shieldMult * breakVuln),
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

    const isBrokenHit = breakVuln > 1.0;
    callbacks.onDamageNumber({
      id: Math.floor(Math.random() * 1_000_000_000),
      worldX: enemy.x + (Math.random() - 0.5) * 0.4,
      worldY: enemy.isBoss ? 2.6 + (enemy.visualY ?? 0) : 1.35,
      worldZ: enemy.z,
      amount: finalDamage,
      color: isBrokenHit
        ? '#f97316'
        : isSynergy
          ? '#fde047'
          : isCrit
            ? '#fb923c'
            : ELEMENT_COLORS[element],
      isCrit: isCrit || isBrokenHit,
      isSynergy,
      label: isBrokenHit
        ? '破防'
        : isSynergy
          ? '连携'
          : isCrit
            ? '暴击'
            : undefined,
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
    let phaseText = runtime?.phaseText ?? cfg.skillsDesc;
    if (runtime) {
      if (best.kind === 'boss_samukai') {
        const stagePrefix =
          runtime.stage === 3
            ? '[P3 · 猩红雷暴狂暴]'
            : runtime.stage === 2
              ? '[P2 · 血雷图腾阵]'
              : '[P1 · 血雷降临]';
        if ((best.vulnTimer ?? 0) > 0) {
          phaseText = `${stagePrefix} 💥 破防眩晕！全伤害 ×1.4 (${(best.vulnTimer ?? 0).toFixed(1)}s)`;
        } else if ((best.damageReduction ?? 0) > 0) {
          const left = this.enemies.filter(
            (e) => e.kind === 'blood_totem' && e.ownerBossId === best.id && e.hp > 0,
          ).length;
          phaseText = `${stagePrefix} 🛡 图腾庇护 75% 减伤 · 剩 ${left}/3 根图腾`;
        } else {
          phaseText = `${stagePrefix} ${runtime.phaseText}`;
        }
      } else if (best.kind === 'boss_pythor') {
        const stagePrefix =
          runtime.stage === 3
            ? '[P3 · 白化毒王蜕变]'
            : runtime.stage === 2
              ? '[P2 · 蛇族毒牙祭坛]'
              : '[P1 · 阿纳康德莱潜行]';
        if ((best.vulnTimer ?? 0) > 0) {
          phaseText = `${stagePrefix} 💥 祭坛全破眩晕！全伤害 ×1.4 (${(best.vulnTimer ?? 0).toFixed(1)}s)`;
        } else if ((best.damageReduction ?? 0) > 0) {
          const left = this.enemies.filter(
            (e) => e.kind === 'fang_altar' && e.ownerBossId === best.id && e.hp > 0,
          ).length;
          phaseText = `${stagePrefix} 🛡 毒牙庇护 65% 减伤+回血 · 剩 ${left}/3 座祭坛`;
        } else {
          phaseText = `${stagePrefix} ${runtime.phaseText}`;
        }
      } else if (best.kind === 'boss_garmadon') {
        const stagePrefix =
          runtime.stage === 3
            ? '[P3 · 鬼族真身 Oni]'
            : runtime.stage === 2
              ? '[P2 · 四元素暗影结界]'
              : '[P1 · 四黄金武器]';
        if ((best.vulnTimer ?? 0) > 0) {
          phaseText = `${stagePrefix} 💥 共鸣柱全破！全伤害 ×1.45 (${(best.vulnTimer ?? 0).toFixed(1)}s)`;
        } else if ((best.damageReduction ?? 0) > 0) {
          const left = this.enemies.filter(
            (e) => e.kind === 'shadow_pillar' && e.ownerBossId === best.id && e.hp > 0,
          ).length;
          phaseText = `${stagePrefix} 🛡 元素庇护 75% 减伤 · 剩 ${left}/4 根暗影柱`;
        } else {
          phaseText = `${stagePrefix} ${runtime.phaseText}`;
        }
      }
    }
    return {
      id: best.id,
      kind: best.kind,
      name: cfg.name,
      title: cfg.title,
      hp: Math.ceil(best.hp),
      maxHp: best.maxHp,
      phaseText,
    };
  }

  /** 形态变换短暂时停结束后由 GameEngine 调用，解除无敌并落地新阶段机制 */
  completeBossTransform(
    bossId: number,
    stage: 2 | 3,
    world: WorldQuery,
    callbacks: CombatCallbacks,
  ): void {
    const boss = this.enemies.find((e) => e.id === bossId && e.hp > 0);
    const state = this.bossStates.get(bossId);
    if (!boss || !state) return;

    boss.invulnerable = false;
    boss.transformStage = stage;
    boss.visualY = 0;
    boss.stealthAlpha = 1.0;
    state.stage = stage;
    state.phase = 'chase';
    boss.attackCooldown = 0.9;

    if (boss.kind === 'boss_pythor') {
      if (stage === 2) {
        this.spawnBossStructures(
          boss,
          state,
          'fang_altar',
          3,
          10.0,
          0.65,
          '#a3e635',
          'venom_pillar',
          '🛡 派梭开启【蛇族毒牙祭坛】65%减伤并持续回血！快击碎 3 座祭坛！',
          world,
          callbacks,
        );
      } else {
        boss.speed = Math.max(boss.speed, 6.7);
        state.phaseText = '白化毒王二连隐身突袭 + 大吞噬者震波！';
        callbacks.onSpawnFx('venom_pillar', {
          x: boss.x,
          z: boss.z,
          radius: 6.5,
          color: '#e879f9',
        });
        callbacks.onBanner(
          '👑 派梭褪鳞蜕变为【白化阿纳康德莱毒王】！二连隐身突袭来袭！',
          '#e879f9',
        );
      }
    } else if (boss.kind === 'boss_garmadon') {
      if (stage === 2) {
        this.spawnBossStructures(
          boss,
          state,
          'shadow_pillar',
          4,
          10.5,
          0.75,
          '#a855f7',
          'shadow_pillar',
          '⚔ 加满都唤醒【四元素暗影柱】获得 75% 减伤！快击碎 4 根共鸣柱！',
          world,
          callbacks,
          ['fire', 'lightning', 'ice', 'earth'],
        );
      } else {
        boss.speed = Math.max(boss.speed, 6.5);
        state.phaseText = '鬼族暗影真身 · 四武器齐发！';
        callbacks.onSpawnFx('shadow_pillar', {
          x: boss.x,
          z: boss.z,
          radius: 7.5,
          color: '#a855f7',
        });
        callbacks.onBanner(
          '👹 加满都觉醒【鬼族暗影真身 Oni Garmadon】！全武器狂暴解放！',
          '#c084fc',
        );
      }
    }
  }

  /** 每帧更新怪物异常状态、AI 移动、投射物、玩家受击与复活 */
  update(
    dt: number,
    player: PlayerState,
    world: WorldQuery,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
    onPerfectDodge?: () => void,
    onBossTransform?: (evt: BossTransformEvent) => void,
  ): void {
    this.elapsedSec += dt;
    this.activeDodgePrompt = null;

    // 1. 更新状态计时与灼烧跳字，同时剔除已死亡怪物
    const alive: EnemyState[] = [];
    for (const e of this.enemies) {
      if (e.hp <= 0) {
        if (e.isBoss) {
          for (const other of this.enemies) {
            if (isMechanicStructure(other.kind) && other.ownerBossId === e.id) {
              other.hp = 0;
            }
          }
        }
        this.cleanupEnemyMaps(e.id);
        continue;
      }

      if (e.flashTimer > 0) e.flashTimer = Math.max(0, e.flashTimer - dt);
      if (e.shockTimer > 0) e.shockTimer = Math.max(0, e.shockTimer - dt);
      if (e.chillTimer > 0) e.chillTimer = Math.max(0, e.chillTimer - dt);
      if ((e.vulnTimer ?? 0) > 0) e.vulnTimer = Math.max(0, (e.vulnTimer ?? 0) - dt);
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
            world,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            onPerfectDodge,
            onBossTransform,
          );
        } else if (!isMechanicStructure(e.kind)) {
          this.updateMinionBehavior(e, dt, chillFactor, player, callbacks);
        }
      } else {
        e.vx = 0;
        e.vz = 0;
        if (e.isBoss && (e.visualY ?? 0) > 0) {
          e.visualY = Math.max(0, (e.visualY ?? 0) - dt * 18);
        }
      }

      // 非冲锋状态且非图腾/祭坛/暗影柱施加邻近排斥分离力，防止怪物全部挤成一团
      if (e.chargePhase !== 'charging' && !isMechanicStructure(e.kind)) {
        const sep = this.computeSeparationForce(e);
        e.x += sep.fx * dt;
        e.z += sep.fz * dt;
      }

      // 贴合世界碰撞与边界约束
      const resolved = world.resolveMovement(e.x, e.z, e.radius);
      const clamped = world.clampToArena(resolved.x, resolved.z, e.radius + 0.5);
      e.x = clamped.x;
      e.z = clamped.z;

      // 与玩家身体接触扣血判定（盗宝骷髅、机制柱体、隐身态、以及高空 Boss 不造成碰撞伤害）
      if (
        e.kind !== 'treasure_goblin' &&
        !isMechanicStructure(e.kind) &&
        (e.stealthAlpha ?? 1) > 0.5 &&
        (e.visualY ?? 0) <= 0.8 &&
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

    // 4. 更新延迟血雷落点（萨穆凯冲锋/图腾/P3预判雷劈）
    this.updatePendingBloodStrikes(
      dt,
      player,
      callbacks,
      onPlayerDamaged,
      onPlayerRevived,
    );

    // 5. 更新敌方投射物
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
    world: WorldQuery,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
    onPerfectDodge?: () => void,
    onBossTransform?: (evt: BossTransformEvent) => void,
  ): void {
    const state = this.bossStates.get(boss.id);
    if (!state) return;

    if (boss.kind === 'boss_samukai') {
      this.updateSamukaiBehavior(
        boss,
        state,
        dt,
        chillFactor,
        player,
        world,
        callbacks,
        onPlayerDamaged,
        onPlayerRevived,
        onPerfectDodge,
      );
      return;
    }

    if (boss.kind === 'boss_pythor') {
      this.updatePythorBehavior(
        boss,
        state,
        dt,
        chillFactor,
        player,
        callbacks,
        onPlayerDamaged,
        onPlayerRevived,
        onPerfectDodge,
        onBossTransform,
      );
      return;
    }

    if (boss.kind === 'boss_garmadon') {
      this.updateGarmadonBehavior(
        boss,
        state,
        dt,
        chillFactor,
        player,
        callbacks,
        onPlayerDamaged,
        onPlayerRevived,
        onPerfectDodge,
        onBossTransform,
      );
    }
  }

  // ------------------------------------------------------------------
  // 萨穆凯 (Samukai) 专属三阶段「血雷天降」重做 AI
  // ------------------------------------------------------------------

  private updateSamukaiBehavior(
    boss: EnemyState,
    state: BossRuntimeState,
    dt: number,
    chillFactor: number,
    player: PlayerState,
    world: WorldQuery,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
    onPerfectDodge?: () => void,
  ): void {
    const hpRatio = boss.hp / Math.max(1, boss.maxHp);

    // 1. 阶段切换检查：70% 血进 P2 血雷图腾阵；35% 血进 P3 猩红雷暴狂暴
    if (!state.p2Triggered && hpRatio <= 0.7) {
      state.p2Triggered = true;
      state.stage = 2;
      this.spawnSamukaiBloodTotems(boss, state, world, callbacks);
    }
    if (!state.p3Triggered && hpRatio <= 0.35) {
      state.p3Triggered = true;
      state.stage = 3;
      boss.speed = Math.max(boss.speed, 6.3);
      callbacks.onScreenShake(0.65);
      callbacks.onPlaySfx('blood_thunder');
      callbacks.onSpawnFx('blood_pillar', {
        x: boss.x,
        z: boss.z,
        radius: 6.2,
        color: '#ef4444',
      });
      callbacks.onBanner(
        '🔥 萨穆凯狂暴觉醒【猩红雷暴形态】！二连跃空砸地 + 高频血雷天罚来袭！',
        '#ef4444',
      );
    }

    // 2. 血雷图腾存续监控与破防眩晕机制
    if (state.hadTotemsAlive) {
      const aliveTotems = this.enemies.filter(
        (e) => e.kind === 'blood_totem' && e.ownerBossId === boss.id && e.hp > 0,
      );
      if (aliveTotems.length > 0) {
        boss.damageReduction = 0.75;
        state.totemLinkFxTimer -= dt;
        if (state.totemLinkFxTimer <= 0) {
          state.totemLinkFxTimer = 0.45;
          for (const t of aliveTotems) {
            callbacks.onSpawnFx('lightning', {
              x: t.x,
              z: t.z,
              tx: boss.x,
              tz: boss.z,
              color: '#ef4444',
            });
          }
        }
        state.totemAttackTimer -= dt;
        if (state.totemAttackTimer <= 0) {
          state.totemAttackTimer = 2.6;
          this.scheduleBloodStrike(
            player.x + (Math.random() - 0.5) * 1.6,
            player.z + (Math.random() - 0.5) * 1.6,
            2.9,
            0.9,
            Math.round(boss.damage * 0.9),
            ENEMY_DISPLAY_NAMES.blood_totem,
            callbacks,
          );
        }
      } else {
        // 3 根图腾全破 -> 立刻解除减伤 + 3秒破防眩晕 + 6秒 1.4x 易伤！
        state.hadTotemsAlive = false;
        boss.damageReduction = 0;
        boss.vulnTimer = 6.0;
        boss.visualY = 0;
        state.phase = 'chase';
        this.activeDodgePrompt = null;
        this.stunTimers.set(boss.id, 3.0);
        callbacks.onPlaySfx('totem_break');
        callbacks.onScreenShake(0.7);
        callbacks.onSpawnFx('shockwave', {
          x: boss.x,
          z: boss.z,
          radius: 7.5,
          duration: 0.6,
          color: '#fde047',
        });
        callbacks.onBanner(
          '💥 血雷图腾全破！萨穆凯破防眩晕 3 秒，承受全伤害 ×1.4！',
          '#fde047',
        );
        return;
      }
    }

    // 3. P3 猩红雷暴期间每 3.2s 预判在玩家落位劈落一道血雷
    if (state.stage === 3 && state.phase !== 'windup_screen_pulse') {
      state.p3StrikeTimer -= dt;
      if (state.p3StrikeTimer <= 0) {
        state.p3StrikeTimer = 3.2;
        const predX = player.x + player.vx * 0.35;
        const predZ = player.z + player.vz * 0.35;
        this.scheduleBloodStrike(
          predX,
          predZ,
          2.8,
          0.85,
          Math.round(boss.damage * 0.95),
          ENEMY_DISPLAY_NAMES.boss_samukai,
          callbacks,
        );
      }
    }

    const dx = player.x - boss.x;
    const dz = player.z - boss.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    const dirX = dx / dist;
    const dirZ = dz / dist;
    const cdMult = state.stage === 3 ? 0.65 : 1.0;

    // 4. 招式进行中状态机
    if (state.phase === 'leap_up') {
      // 升空至 7.5m 血雷悬空蓄力（还原 MP4），地面红圈锁定目标位置
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      const elapsedRatio = 1 - Math.max(0, state.phaseTimer / Math.max(0.01, state.phaseMaxTimer));
      boss.visualY = Math.sin(Math.min(1, elapsedRatio) * Math.PI * 0.5) * 7.5;
      if (elapsedRatio < 0.42) {
        state.targetX += (player.x - state.targetX) * Math.min(1, dt * 4.5);
        state.targetZ += (player.z - state.targetZ) * Math.min(1, dt * 4.5);
      }
      if (state.phaseTimer <= 0) {
        state.phase = 'leap_slam';
        state.phaseMaxTimer = 0.2;
        state.phaseTimer = 0.2;
        state.phaseText = '陨石赤刃砸地冲击！';
      }
      return;
    }

    if (state.phase === 'leap_slam') {
      state.phaseTimer -= dt;
      const ratio = 1 - Math.max(0, state.phaseTimer / Math.max(0.01, state.phaseMaxTimer));
      boss.x += (state.targetX - boss.x) * Math.min(1, dt * 16);
      boss.z += (state.targetZ - boss.z) * Math.min(1, dt * 16);
      boss.visualY = Math.max(0, (1 - ratio) * 7.5);
      boss.vx = 0;
      boss.vz = 0;

      if (state.phaseTimer <= 0) {
        boss.x = state.targetX;
        boss.z = state.targetZ;
        boss.visualY = 0;

        const r = state.aoeRadius;
        const pdx = player.x - boss.x;
        const pdz = player.z - boss.z;
        if (pdx * pdx + pdz * pdz <= (r + 0.55) ** 2) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.45),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES.boss_samukai,
          );
        }

        callbacks.onPlaySfx('blood_thunder');
        callbacks.onScreenShake(0.62);
        callbacks.onSpawnFx('blood_pillar', {
          x: boss.x,
          z: boss.z,
          radius: r,
          color: '#ef4444',
        });

        this.spawnRadialProjectiles(
          boss.x,
          boss.z,
          state.stage === 3 ? 8 : 4,
          11.2,
          Math.round(boss.damage * 0.8),
          '#ef4444',
        );

        state.leapSlamsLeft -= 1;
        if (state.leapSlamsLeft > 0) {
          state.phase = 'leap_up';
          state.phaseMaxTimer = 0.68;
          state.phaseTimer = 0.68;
          state.targetX = player.x;
          state.targetZ = player.z;
          state.aoeRadius = 5.0;
          state.phaseText = '猩红二连天降锁定！';
          callbacks.onSpawnFx('warn_circle', {
            x: state.targetX,
            z: state.targetZ,
            radius: state.aoeRadius,
            duration: 0.85,
            color: '#ef4444',
          });
        } else {
          state.phase = 'chase';
          boss.attackCooldown = 1.85 * cdMult;
        }
      }
      return;
    }

    if (state.phase === 'windup_screen_pulse') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      const ratio = 1 - Math.max(0, state.phaseTimer / Math.max(0.01, state.phaseMaxTimer));
      boss.visualY = Math.min(6.0, ratio * 7.5);
      this.activeDodgePrompt = {
        title: '⚡ 血雷天罚即将引爆！请立刻闪避！',
        keyHint: '按 [Space / Shift] 瞬步躲避',
        timeLeftSec: Math.max(0, state.phaseTimer),
        maxSec: state.phaseMaxTimer,
        color: '#ef4444',
      };

      if (state.phaseTimer <= 0) {
        boss.visualY = 0;
        this.activeDodgePrompt = null;
        callbacks.onPlaySfx('blood_thunder');
        callbacks.onScreenShake(0.85);
        callbacks.onSpawnFx('screen_pulse', {
          x: boss.x,
          z: boss.z,
          radius: 30,
          color: '#ef4444',
        });

        if (player.isDashing || player.invulnTimer > 0) {
          onPerfectDodge?.();
        } else {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.45),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            `${ENEMY_DISPLAY_NAMES.boss_samukai} · 血雷天罚`,
          );
        }

        state.phase = 'chase';
        boss.attackCooldown = 2.0 * cdMult;
      }
      return;
    }

    if (state.phase === 'windup_aoe') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        const r = state.aoeRadius;
        const pdx = player.x - state.targetX;
        const pdz = player.z - state.targetZ;
        if (pdx * pdx + pdz * pdz <= (r + 0.5) ** 2) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.2),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES.boss_samukai,
          );
        }
        callbacks.onPlaySfx('samukai_slash');
        callbacks.onScreenShake(0.35);
        callbacks.onSpawnFx('blood_pillar', {
          x: state.targetX,
          z: state.targetZ,
          radius: r,
          color: '#ef4444',
        });
        this.spawnRadialProjectiles(
          boss.x,
          boss.z,
          state.stage >= 2 ? 6 : 4,
          10.5,
          Math.round(boss.damage * 0.78),
          '#ef4444',
        );
        state.phase = 'chase';
        boss.attackCooldown = 1.8 * cdMult;
      }
      return;
    }

    if (state.phase === 'windup_charge') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        state.phase = 'charging';
        state.phaseTimer = 0.62;
        state.chargeTrailTimer = 0.14;
        callbacks.onPlaySfx('samukai_charge');
      }
      return;
    }

    if (state.phase === 'charging') {
      const spd = 17.5 * chillFactor;
      boss.vx = (boss.chargeDirX ?? dirX) * spd;
      boss.vz = (boss.chargeDirZ ?? dirZ) * spd;
      boss.x += boss.vx * dt;
      boss.z += boss.vz * dt;

      state.chargeTrailTimer -= dt;
      if (state.chargeTrailTimer <= 0) {
        state.chargeTrailTimer = 0.19;
        this.scheduleBloodStrike(
          boss.x,
          boss.z,
          2.6,
          0.85,
          Math.round(boss.damage * 0.9),
          ENEMY_DISPLAY_NAMES.boss_samukai,
          callbacks,
        );
      }

      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        state.phase = 'chase';
        boss.attackCooldown = 1.75 * cdMult;
      }
      return;
    }

    // 5. 常规追击与按阶段出招循环
    boss.visualY = 0;
    const chaseSpd = boss.speed * chillFactor;
    boss.vx = dirX * chaseSpd;
    boss.vz = dirZ * chaseSpd;
    boss.x += boss.vx * dt;
    boss.z += boss.vz * dt;

    if (boss.attackCooldown > 0) return;

    const cycleMod = state.stage >= 2 ? 4 : 3;
    const step = state.skillStep % cycleMod;
    state.skillStep += 1;

    if (step === 0) {
      state.phase = 'leap_up';
      state.phaseMaxTimer = 0.72;
      state.phaseTimer = 0.72;
      state.leapSlamsLeft = state.stage === 3 ? 2 : 1;
      state.targetX = player.x;
      state.targetZ = player.z;
      state.aoeRadius = 5.2;
      state.phaseText = state.stage === 3 ? '猩红二连血雷天降！' : '血雷陨石天降蓄力！';
      callbacks.onPlaySfx('samukai_leap');
      callbacks.onSpawnFx('warn_circle', {
        x: state.targetX,
        z: state.targetZ,
        radius: state.aoeRadius,
        duration: 0.9,
        color: '#ef4444',
      });
    } else if (step === 1) {
      state.phase = 'windup_charge';
      state.phaseTimer = 0.75;
      boss.chargeDirX = dirX;
      boss.chargeDirZ = dirZ;
      state.phaseText = '赤刃雷影冲锋瞄准！';
      callbacks.onSpawnFx('charge_line', {
        x: boss.x,
        z: boss.z,
        dirX,
        dirZ,
        length: 14.5,
        width: 2.3,
        duration: 0.75,
        color: '#ef4444',
      });
    } else if (step === 2) {
      state.phase = 'windup_aoe';
      state.phaseTimer = 0.75;
      state.targetX = boss.x;
      state.targetZ = boss.z;
      state.aoeRadius = 4.8;
      state.phaseText = '四臂赤刃横扫蓄力！';
      callbacks.onSpawnFx('warn_circle', {
        x: boss.x,
        z: boss.z,
        radius: state.aoeRadius,
        duration: 0.75,
        color: '#ef4444',
      });
    } else {
      state.phase = 'windup_screen_pulse';
      state.phaseMaxTimer = 1.35;
      state.phaseTimer = 1.35;
      state.phaseText = '⚡ 血雷天罚蓄力！快按 Space 闪避！';
      if (player.dashCooldown > 0.75) {
        player.dashCooldown = 0.75;
      }
      callbacks.onPlaySfx('dodge_warn');
      callbacks.onSpawnFx('warn_circle', {
        x: boss.x,
        z: boss.z,
        radius: 6.5,
        duration: 1.35,
        color: '#ef4444',
      });
      callbacks.onBanner(
        '⚡ 萨穆凯释放全屏【血雷天罚】！抓准时机按 [Space] 瞬步闪避！',
        '#fca5a5',
      );
    }
  }

  private spawnSamukaiBloodTotems(
    boss: EnemyState,
    state: BossRuntimeState,
    world: WorldQuery,
    callbacks: CombatCallbacks,
  ): void {
    state.hadTotemsAlive = true;
    state.totemAttackTimer = 2.0;
    boss.damageReduction = 0.75;
    const hpScale = Math.max(0.85, boss.maxHp / 6200);

    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + 0.35;
      const rawX = boss.x + Math.cos(a) * 9.5;
      const rawZ = boss.z + Math.sin(a) * 9.5;
      const res = world.resolveMovement(rawX, rawZ, 1.0);
      const pos = world.clampToArena(res.x, res.z, 2.5);
      const totem = this.spawnEnemy('blood_totem', pos.x, pos.z, hpScale, 1.0, false);
      totem.ownerBossId = boss.id;
      callbacks.onSpawnFx('blood_pillar', {
        x: totem.x,
        z: totem.z,
        radius: 2.2,
        color: '#ef4444',
      });
    }

    callbacks.onPlaySfx('boss_spawn');
    callbacks.onScreenShake(0.5);
    callbacks.onBanner(
      '🛡 萨穆凯开启【血雷图腾阵】获得 75% 减伤！快走近自动集火击碎 3 根图腾！',
      '#ef4444',
    );
  }

  private spawnBossStructures(
    boss: EnemyState,
    state: BossRuntimeState,
    kind: 'blood_totem' | 'fang_altar' | 'shadow_pillar',
    count: number,
    radius: number,
    reduction: number,
    color: string,
    fxKind: string,
    bannerText: string,
    world: WorldQuery,
    callbacks: CombatCallbacks,
    elementTags?: ElementType[],
  ): void {
    state.hadTotemsAlive = true;
    state.totemAttackTimer = 2.0;
    boss.damageReduction = reduction;

    const baseBossHp = BOSSES[boss.kind as 'boss_samukai' | 'boss_pythor' | 'boss_garmadon'].baseHp;
    const hpScale = Math.max(0.85, boss.maxHp / baseBossHp);

    for (let i = 0; i < count; i++) {
      const a = (i * Math.PI * 2) / count + 0.35;
      const rawX = boss.x + Math.cos(a) * radius;
      const rawZ = boss.z + Math.sin(a) * radius;
      const res = world.resolveMovement(rawX, rawZ, 1.0);
      const pos = world.clampToArena(res.x, res.z, 2.5);
      const s = this.spawnEnemy(kind, pos.x, pos.z, hpScale, 1.0, false);
      s.ownerBossId = boss.id;
      if (elementTags && elementTags[i]) {
        s.elementTag = elementTags[i];
      }
      callbacks.onSpawnFx(fxKind, {
        x: s.x,
        z: s.z,
        radius: 2.2,
        color: s.elementTag ? ELEMENT_COLORS[s.elementTag] : color,
      });
    }

    callbacks.onPlaySfx('boss_spawn');
    callbacks.onScreenShake(0.5);
    callbacks.onBanner(bannerText, color);
  }

  private monitorBossStructures(
    boss: EnemyState,
    state: BossRuntimeState,
    dt: number,
    kind: 'fang_altar' | 'shadow_pillar',
    reduction: number,
    linkColor: string,
    vulnSec: number,
    healPctPerSec: number,
    breakBanner: string,
    player: PlayerState,
    callbacks: CombatCallbacks,
  ): boolean {
    if (!state.hadTotemsAlive) return false;

    const aliveList = this.enemies.filter(
      (e) => e.kind === kind && e.ownerBossId === boss.id && e.hp > 0,
    );
    if (aliveList.length > 0) {
      boss.damageReduction = reduction;
      if (healPctPerSec > 0) {
        boss.hp = Math.min(boss.maxHp, boss.hp + boss.maxHp * healPctPerSec * dt);
      }

      state.totemLinkFxTimer -= dt;
      if (state.totemLinkFxTimer <= 0) {
        state.totemLinkFxTimer = 0.48;
        for (const s of aliveList) {
          callbacks.onSpawnFx('lightning', {
            x: s.x,
            z: s.z,
            tx: boss.x,
            tz: boss.z,
            color: s.elementTag ? ELEMENT_COLORS[s.elementTag] : linkColor,
          });
        }
      }

      state.totemAttackTimer -= dt;
      if (state.totemAttackTimer <= 0) {
        state.totemAttackTimer = 2.65;
        const shooter = aliveList[Math.floor(Math.random() * aliveList.length)];
        const sColor = shooter.elementTag ? ELEMENT_COLORS[shooter.elementTag] : linkColor;
        this.scheduleBloodStrike(
          player.x + (Math.random() - 0.5) * 1.6,
          player.z + (Math.random() - 0.5) * 1.6,
          2.8,
          0.9,
          Math.round(boss.damage * 0.82),
          ENEMY_DISPLAY_NAMES[kind],
          callbacks,
          kind === 'fang_altar' ? 'venom_pillar' : 'shadow_pillar',
          sColor,
        );
      }
      return false;
    }

    // 全部结构被击碎 -> 解除减伤 + 破防眩晕 + 高额易伤！
    state.hadTotemsAlive = false;
    boss.damageReduction = 0;
    boss.vulnTimer = vulnSec;
    boss.visualY = 0;
    boss.stealthAlpha = 1.0;
    state.phase = 'chase';
    this.activeDodgePrompt = null;
    this.stunTimers.set(boss.id, kind === 'shadow_pillar' ? 3.5 : 3.0);
    callbacks.onPlaySfx('totem_break');
    callbacks.onScreenShake(0.72);
    callbacks.onSpawnFx('shockwave', {
      x: boss.x,
      z: boss.z,
      radius: 8.0,
      duration: 0.65,
      color: '#fde047',
    });
    callbacks.onBanner(breakBanner, '#fde047');
    return true;
  }

  // ------------------------------------------------------------------
  // 派梭 (Pythor) 专属三阶段「阿纳康德莱毒王」重做 AI
  // ------------------------------------------------------------------

  private updatePythorBehavior(
    boss: EnemyState,
    state: BossRuntimeState,
    dt: number,
    chillFactor: number,
    player: PlayerState,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
    onPerfectDodge?: () => void,
    onBossTransform?: (evt: BossTransformEvent) => void,
  ): void {
    const hpRatio = boss.hp / Math.max(1, boss.maxHp);

    // 1. 形态变换触发（70% -> 蛇族毒牙祭坛；35% -> 白化阿纳康德莱毒王）
    if (!state.p2Triggered && hpRatio <= 0.7 && onBossTransform) {
      state.p2Triggered = true;
      boss.invulnerable = true;
      boss.stealthAlpha = 1.0;
      boss.visualY = 0;
      boss.vx = 0;
      boss.vz = 0;
      this.activeDodgePrompt = null;
      onBossTransform({
        bossId: boss.id,
        bossKind: 'boss_pythor',
        stage: 2,
        x: boss.x,
        z: boss.z,
        bossName: BOSSES.boss_pythor.name,
        formTitle: '🐍 觉醒 · 蛇族毒牙圣坛开启！',
        subtitle: '召唤 3 座毒牙祭坛庇护并持续回血，全破后重创破防！',
        accentColor: '#a3e635',
      });
      return;
    }

    if (!state.p3Triggered && state.p2Triggered && hpRatio <= 0.35 && onBossTransform) {
      state.p3Triggered = true;
      boss.invulnerable = true;
      boss.stealthAlpha = 1.0;
      boss.visualY = 0;
      boss.vx = 0;
      boss.vz = 0;
      this.activeDodgePrompt = null;
      onBossTransform({
        bossId: boss.id,
        bossKind: 'boss_pythor',
        stage: 3,
        x: boss.x,
        z: boss.z,
        bossName: BOSSES.boss_pythor.name,
        formTitle: '👑 褪鳞蜕变 · 白化阿纳康德莱毒王！',
        subtitle: '移速暴涨 · 二连光学隐身扑咬 · 高频大吞噬者震波',
        accentColor: '#e879f9',
      });
      return;
    }

    // 2. 祭坛庇护监控
    if (
      this.monitorBossStructures(
        boss,
        state,
        dt,
        'fang_altar',
        0.65,
        '#a3e635',
        6.0,
        0.006,
        '💥 毒牙祭坛全破！派梭破防眩晕 3 秒，承受全伤害 ×1.4！',
        player,
        callbacks,
      )
    ) {
      return;
    }

    const dx = player.x - boss.x;
    const dz = player.z - boss.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    const dirX = dx / dist;
    const dirZ = dz / dist;
    const cdMult = state.stage === 3 ? 0.7 : 1.0;

    // 3. 招式状态机
    if (state.phase === 'stealth_stalk') {
      boss.stealthAlpha = 0.16;
      const spd = boss.speed * 1.75 * chillFactor;
      const sx = state.targetX - boss.x;
      const sz = state.targetZ - boss.z;
      const sDist = Math.hypot(sx, sz) || 0.001;
      boss.vx = (sx / sDist) * spd;
      boss.vz = (sz / sDist) * spd;
      boss.x += boss.vx * dt;
      boss.z += boss.vz * dt;

      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0 || sDist < 1.3) {
        state.phase = 'ambush_strike';
        state.phaseTimer = 0.45;
        state.targetX = player.x;
        state.targetZ = player.z;
        state.aoeRadius = 4.4;
        boss.stealthAlpha = 1.0;
        state.phaseText = '破隐剧毒扑咬！';
        callbacks.onSpawnFx('warn_circle', {
          x: boss.x,
          z: boss.z,
          radius: state.aoeRadius,
          duration: 0.45,
          color: state.stage === 3 ? '#e879f9' : '#a3e635',
        });
      }
      return;
    }

    if (state.phase === 'ambush_strike') {
      boss.vx = 0;
      boss.vz = 0;
      boss.stealthAlpha = 1.0;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        const pdx = player.x - boss.x;
        const pdz = player.z - boss.z;
        if (pdx * pdx + pdz * pdz <= (state.aoeRadius + 0.4) ** 2) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.25),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES.boss_pythor,
          );
        }
        callbacks.onPlaySfx('pythor_ambush');
        callbacks.onScreenShake(0.38);
        callbacks.onSpawnFx('venom_pillar', {
          x: boss.x,
          z: boss.z,
          radius: state.aoeRadius,
          color: state.stage === 3 ? '#e879f9' : '#a3e635',
        });
        this.spawnRadialProjectiles(
          boss.x,
          boss.z,
          state.stage === 3 ? 10 : 6,
          10.8,
          Math.round(boss.damage * 0.78),
          state.stage === 3 ? '#e879f9' : '#a3e635',
        );

        state.ambushCountLeft -= 1;
        if (state.ambushCountLeft > 0) {
          const angle = Math.random() * Math.PI * 2;
          state.phase = 'stealth_stalk';
          state.phaseTimer = 0.75;
          state.targetX = player.x + Math.cos(angle) * 4.5;
          state.targetZ = player.z + Math.sin(angle) * 4.5;
          state.phaseText = '白化毒王 · 二连隐身潜行！';
          callbacks.onPlaySfx('pythor_stealth');
        } else {
          state.phase = 'chase';
          boss.attackCooldown = 1.75 * cdMult;
        }
      }
      return;
    }

    if (state.phase === 'windup_aoe') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        const pdx = player.x - state.targetX;
        const pdz = player.z - state.targetZ;
        if (pdx * pdx + pdz * pdz <= (state.aoeRadius + 0.45) ** 2) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.15),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES.boss_pythor,
          );
        }
        callbacks.onPlaySfx('pythor_venom');
        callbacks.onScreenShake(0.32);
        callbacks.onSpawnFx('venom_pillar', {
          x: state.targetX,
          z: state.targetZ,
          radius: state.aoeRadius,
          color: '#a3e635',
        });
        state.phase = 'chase';
        boss.attackCooldown = 1.8 * cdMult;
      }
      return;
    }

    if (state.phase === 'windup_screen_pulse') {
      boss.vx = 0;
      boss.vz = 0;
      boss.stealthAlpha = 1.0;
      state.phaseTimer -= dt;
      const ratio = 1 - Math.max(0, state.phaseTimer / Math.max(0.01, state.phaseMaxTimer));
      boss.visualY = Math.min(4.2, ratio * 5.2);
      this.activeDodgePrompt = {
        title: '🐍 大吞噬者毒蚀震波即将爆发！请立刻闪避！',
        keyHint: '按 [Space / Shift] 瞬步躲避',
        timeLeftSec: Math.max(0, state.phaseTimer),
        maxSec: state.phaseMaxTimer,
        color: '#a3e635',
      };

      if (state.phaseTimer <= 0) {
        boss.visualY = 0;
        this.activeDodgePrompt = null;
        callbacks.onPlaySfx('pythor_devourer');
        callbacks.onScreenShake(0.8);
        callbacks.onSpawnFx('screen_pulse', {
          x: boss.x,
          z: boss.z,
          radius: 30,
          color: state.stage === 3 ? '#e879f9' : '#a3e635',
        });

        if (player.isDashing || player.invulnTimer > 0) {
          onPerfectDodge?.();
        } else {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.42),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            `${ENEMY_DISPLAY_NAMES.boss_pythor} · 大吞噬者震波`,
          );
        }

        state.phase = 'chase';
        boss.attackCooldown = 2.0 * cdMult;
      }
      return;
    }

    // 4. 追击移动与出招循环
    boss.stealthAlpha = 1.0;
    boss.visualY = 0;
    const chaseSpd = boss.speed * chillFactor;
    boss.vx = dirX * chaseSpd;
    boss.vz = dirZ * chaseSpd;
    boss.x += boss.vx * dt;
    boss.z += boss.vz * dt;

    if (boss.attackCooldown > 0) return;

    const cycleMod = state.stage >= 2 ? 4 : 3;
    const step = state.skillStep % cycleMod;
    state.skillStep += 1;

    if (step === 0) {
      const flankAngle = Math.atan2(dirZ, dirX) + Math.PI + (Math.random() - 0.5) * 1.4;
      state.phase = 'stealth_stalk';
      state.phaseTimer = 0.9;
      state.ambushCountLeft = state.stage === 3 ? 2 : 1;
      state.targetX = player.x + Math.cos(flankAngle) * 4.5;
      state.targetZ = player.z + Math.sin(flankAngle) * 4.5;
      state.phaseText = '光学隐身潜行绕后！';
      callbacks.onPlaySfx('pythor_stealth');
    } else if (step === 1) {
      state.phaseText = '阿纳康德莱毒液齐射！';
      callbacks.onPlaySfx('pythor_venom');
      const baseAngle = Math.atan2(dirX, dirZ);
      const venomColor = state.stage === 3 ? '#e879f9' : '#a3e635';
      for (let i = -3; i <= 3; i++) {
        const a = baseAngle + i * 0.2;
        const spd = 11.2;
        this.projectiles.push({
          x: boss.x,
          z: boss.z,
          vx: Math.sin(a) * spd,
          vz: Math.cos(a) * spd,
          radius: 0.45,
          damage: Math.round(boss.damage * 0.85),
          life: 2.1,
          color: venomColor,
          sourceName: ENEMY_DISPLAY_NAMES.boss_pythor,
        });
        callbacks.onSpawnFx('enemy_projectile', {
          x: boss.x,
          z: boss.z,
          dirX: Math.sin(a),
          dirZ: Math.cos(a),
          speed: spd,
          life: 2.1,
          color: venomColor,
        });
      }
      boss.attackCooldown = 1.75 * cdMult;
    } else if (step === 2) {
      state.phase = 'windup_aoe';
      state.phaseTimer = 0.8;
      state.targetX = player.x + player.vx * 0.35;
      state.targetZ = player.z + player.vz * 0.35;
      state.aoeRadius = 4.6;
      state.phaseText = '剧毒腐液池锁定！';
      callbacks.onSpawnFx('warn_circle', {
        x: state.targetX,
        z: state.targetZ,
        radius: state.aoeRadius,
        duration: 0.8,
        color: '#a3e635',
      });
    } else {
      state.phase = 'windup_screen_pulse';
      state.phaseMaxTimer = 1.35;
      state.phaseTimer = 1.35;
      state.phaseText = '🐍 大吞噬者震波蓄力！快按 Space 闪避！';
      if (player.dashCooldown > 0.75) {
        player.dashCooldown = 0.75;
      }
      callbacks.onPlaySfx('dodge_warn');
      callbacks.onSpawnFx('warn_circle', {
        x: boss.x,
        z: boss.z,
        radius: 6.2,
        duration: 1.35,
        color: '#a3e635',
      });
      callbacks.onBanner(
        '🐍 派梭引动全屏【大吞噬者毒蚀震波】！快按 [Space] 瞬步闪避！',
        '#bef264',
      );
    }
  }

  // ------------------------------------------------------------------
  // 加满都魔王 (Lord Garmadon) 专属三阶段「四武器 & 鬼族真身」重做 AI
  // ------------------------------------------------------------------

  private updateGarmadonBehavior(
    boss: EnemyState,
    state: BossRuntimeState,
    dt: number,
    chillFactor: number,
    player: PlayerState,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
    onPerfectDodge?: () => void,
    onBossTransform?: (evt: BossTransformEvent) => void,
  ): void {
    const hpRatio = boss.hp / Math.max(1, boss.maxHp);

    // 1. 形态变换触发（70% -> 四元素暗影结界；35% -> 鬼族暗影真身 Oni Garmadon）
    if (!state.p2Triggered && hpRatio <= 0.7 && onBossTransform) {
      state.p2Triggered = true;
      boss.invulnerable = true;
      boss.visualY = 0;
      boss.vx = 0;
      boss.vz = 0;
      this.activeDodgePrompt = null;
      onBossTransform({
        bossId: boss.id,
        bossKind: 'boss_garmadon',
        stage: 2,
        x: boss.x,
        z: boss.z,
        bossName: BOSSES.boss_garmadon.name,
        formTitle: '⚔ 觉醒 · 四元素暗影共鸣结界！',
        subtitle: '召唤火/雷/冰/土四柱庇护 75% 减伤，击碎四柱触发极高易伤！',
        accentColor: '#a855f7',
      });
      return;
    }

    if (!state.p3Triggered && state.p2Triggered && hpRatio <= 0.35 && onBossTransform) {
      state.p3Triggered = true;
      boss.invulnerable = true;
      boss.visualY = 0;
      boss.vx = 0;
      boss.vz = 0;
      this.activeDodgePrompt = null;
      onBossTransform({
        bossId: boss.id,
        bossKind: 'boss_garmadon',
        stage: 3,
        x: boss.x,
        z: boss.z,
        bossName: BOSSES.boss_garmadon.name,
        formTitle: '👹 终极觉醒 · 鬼族暗影真身 (Oni)！',
        subtitle: '体型巨化 · 四黄金武器齐发 · 高频暗影毁灭新星来袭！',
        accentColor: '#c084fc',
      });
      return;
    }

    // 2. 四元素暗影柱监控
    if (
      this.monitorBossStructures(
        boss,
        state,
        dt,
        'shadow_pillar',
        0.75,
        '#a855f7',
        7.0,
        0,
        '💥 四元素暗影柱全破！加满都破防眩晕 3.5 秒，承受全伤害 ×1.45！',
        player,
        callbacks,
      )
    ) {
      return;
    }

    // 3. P3 鬼族真身期间周期性暗影雷落
    if (state.stage === 3 && state.phase !== 'windup_screen_pulse') {
      state.p3StrikeTimer -= dt;
      if (state.p3StrikeTimer <= 0) {
        state.p3StrikeTimer = 3.0;
        this.scheduleBloodStrike(
          player.x + player.vx * 0.3,
          player.z + player.vz * 0.3,
          3.0,
          0.85,
          Math.round(boss.damage * 0.92),
          ENEMY_DISPLAY_NAMES.boss_garmadon,
          callbacks,
          'shadow_pillar',
          '#a855f7',
        );
      }
    }

    const dx = player.x - boss.x;
    const dz = player.z - boss.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    const dirX = dx / dist;
    const dirZ = dz / dist;
    const cdMult = state.stage === 3 ? 0.65 : 1.0;

    // 4. 招式进行中状态机
    if (state.phase === 'windup_aoe') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        const pdx = player.x - state.targetX;
        const pdz = player.z - state.targetZ;
        if (pdx * pdx + pdz * pdz <= (state.aoeRadius + 0.55) ** 2) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.25),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES.boss_garmadon,
          );
        }

        const wIdx = state.weaponIndex % 4;
        if (wIdx === 0) {
          callbacks.onPlaySfx('garmadon_fire');
          callbacks.onSpawnFx('shadow_pillar', { x: state.targetX, z: state.targetZ, radius: state.aoeRadius, color: '#ff6b35' });
        } else if (wIdx === 1) {
          callbacks.onPlaySfx('garmadon_lightning');
          callbacks.onSpawnFx('lightning', { x: boss.x, z: boss.z, tx: state.targetX, tz: state.targetZ, color: '#60a5fa' });
        } else if (wIdx === 2) {
          callbacks.onPlaySfx('garmadon_ice');
          this.spawnRadialProjectiles(boss.x, boss.z, 8, 11.0, Math.round(boss.damage * 0.8), '#38bdf8');
        } else {
          callbacks.onPlaySfx('garmadon_earth');
          callbacks.onSpawnFx('quake', { x: state.targetX, z: state.targetZ, radius: state.aoeRadius + 1.2, color: '#f59e0b' });
        }

        if (state.stage === 3) {
          const colors = ['#ff6b35', '#60a5fa', '#38bdf8', '#f59e0b'];
          for (let i = 0; i < 12; i++) {
            const a = (i * Math.PI * 2) / 12;
            const c = colors[i % 4];
            this.projectiles.push({
              x: boss.x,
              z: boss.z,
              vx: Math.sin(a) * 11.4,
              vz: Math.cos(a) * 11.4,
              radius: 0.44,
              damage: Math.round(boss.damage * 0.82),
              life: 2.3,
              color: c,
              sourceName: ENEMY_DISPLAY_NAMES.boss_garmadon,
            });
          }
        }

        callbacks.onScreenShake(0.45);
        state.phase = 'chase';
        boss.attackCooldown = 1.7 * cdMult;
      }
      return;
    }

    if (state.phase === 'whirlwind') {
      const spd = boss.speed * (state.stage === 3 ? 1.65 : 1.48) * chillFactor;
      boss.vx = dirX * spd;
      boss.vz = dirZ * spd;
      boss.x += boss.vx * dt;
      boss.z += boss.vz * dt;

      state.whirlTick -= dt;
      if (state.whirlTick <= 0) {
        state.whirlTick = 0.42;
        const whirlR = state.stage === 3 ? 4.3 : 3.6;
        callbacks.onSpawnFx('spinjitzu', {
          x: boss.x,
          z: boss.z,
          radius: whirlR,
          color: '#18181b',
          accentColor: '#a855f7',
        });
        if (dist <= whirlR + 0.2) {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 0.78),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            ENEMY_DISPLAY_NAMES.boss_garmadon,
          );
        }
      }

      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        state.phase = 'chase';
        boss.attackCooldown = 1.9 * cdMult;
      }
      return;
    }

    if (state.phase === 'windup_screen_pulse') {
      boss.vx = 0;
      boss.vz = 0;
      state.phaseTimer -= dt;
      const ratio = 1 - Math.max(0, state.phaseTimer / Math.max(0.01, state.phaseMaxTimer));
      boss.visualY = Math.min(6.5, ratio * 7.8);
      this.activeDodgePrompt = {
        title: '🌑 暗影毁灭新星即将引爆！请立刻闪避！',
        keyHint: '按 [Space / Shift] 瞬步躲避',
        timeLeftSec: Math.max(0, state.phaseTimer),
        maxSec: state.phaseMaxTimer,
        color: '#a855f7',
      };

      if (state.phaseTimer <= 0) {
        boss.visualY = 0;
        this.activeDodgePrompt = null;
        callbacks.onPlaySfx('garmadon_nova');
        callbacks.onScreenShake(0.95);
        callbacks.onSpawnFx('screen_pulse', {
          x: boss.x,
          z: boss.z,
          radius: 32,
          color: '#a855f7',
        });

        if (player.isDashing || player.invulnTimer > 0) {
          onPerfectDodge?.();
        } else {
          this.applyDamageToPlayer(
            Math.round(boss.damage * 1.45),
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            `${ENEMY_DISPLAY_NAMES.boss_garmadon} · 暗影毁灭新星`,
          );
        }

        state.phase = 'chase';
        boss.attackCooldown = 1.85 * cdMult;
      }
      return;
    }

    // 5. 追击与出招循环
    boss.visualY = 0;
    const chaseSpd = boss.speed * chillFactor;
    boss.vx = dirX * chaseSpd;
    boss.vz = dirZ * chaseSpd;
    boss.x += boss.vx * dt;
    boss.z += boss.vz * dt;

    if (boss.attackCooldown > 0) return;

    const cycleMod = state.stage >= 2 ? 3 : 2;
    const step = state.skillStep % cycleMod;
    state.skillStep += 1;

    if (step === 0) {
      const wIdx = state.weaponIndex % 4;
      state.weaponIndex += 1;
      const weaponTitles = [
        '🔥 黄金烈焰剑爆破！',
        '⚡ 黄金雷电双节棍重击！',
        '❄ 黄金寒冰手里剑星环！',
        '🪨 黄金裂震巨镰地震！',
      ];
      const weaponColors = ['#ff6b35', '#60a5fa', '#38bdf8', '#f59e0b'];
      state.phase = 'windup_aoe';
      state.phaseTimer = 0.85;
      state.targetX = wIdx === 1 ? player.x : boss.x;
      state.targetZ = wIdx === 1 ? player.z : boss.z;
      state.aoeRadius = state.stage === 3 ? 6.6 : 5.8;
      state.phaseText = state.stage === 3 ? '四黄金武器暗影齐发蓄力！' : weaponTitles[wIdx];
      callbacks.onSpawnFx('warn_circle', {
        x: state.targetX,
        z: state.targetZ,
        radius: state.aoeRadius,
        duration: 0.85,
        color: weaponColors[wIdx],
      });
    } else if (step === 1) {
      state.phase = 'whirlwind';
      state.phaseTimer = 2.3;
      state.whirlTick = 0.1;
      state.phaseText = '暗影毁灭旋风！';
      callbacks.onPlaySfx('garmadon_whirl');
      callbacks.onBanner('🌀 加满都发动「暗影毁灭旋风」注意拉扯走位！', '#a855f7');
    } else {
      state.phase = 'windup_screen_pulse';
      state.phaseMaxTimer = 1.35;
      state.phaseTimer = 1.35;
      state.phaseText = '🌑 暗影毁灭新星蓄力！快按 Space 闪避！';
      if (player.dashCooldown > 0.75) {
        player.dashCooldown = 0.75;
      }
      callbacks.onPlaySfx('dodge_warn');
      callbacks.onSpawnFx('warn_circle', {
        x: boss.x,
        z: boss.z,
        radius: 6.8,
        duration: 1.35,
        color: '#a855f7',
      });
      callbacks.onBanner(
        '🌑 加满都蓄力全屏【暗影毁灭新星】！抓准时机按 [Space] 瞬步闪避！',
        '#e879f9',
      );
    }
  }

  private scheduleBloodStrike(
    x: number,
    z: number,
    radius: number,
    delaySec: number,
    damage: number,
    sourceName: string,
    callbacks: CombatCallbacks,
    fxKind = 'blood_pillar',
    color = '#ef4444',
  ): void {
    this.pendingStrikes.push({
      x,
      z,
      radius,
      timer: delaySec,
      damage,
      sourceName,
      fxKind,
      color,
    });
    callbacks.onSpawnFx('warn_circle', {
      x,
      z,
      radius,
      duration: delaySec,
      color,
    });
  }

  private updatePendingBloodStrikes(
    dt: number,
    player: PlayerState,
    callbacks: CombatCallbacks,
    onPlayerDamaged: (info: PlayerDamageInfo) => void,
    onPlayerRevived: () => void,
  ): void {
    for (let i = this.pendingStrikes.length - 1; i >= 0; i--) {
      const s = this.pendingStrikes[i];
      s.timer -= dt;
      if (s.timer <= 0) {
        this.pendingStrikes.splice(i, 1);
        callbacks.onPlaySfx(s.fxKind === 'venom_pillar' ? 'pythor_venom' : 'blood_thunder');
        callbacks.onScreenShake(0.24);
        callbacks.onSpawnFx(s.fxKind ?? 'blood_pillar', {
          x: s.x,
          z: s.z,
          radius: s.radius,
          color: s.color ?? '#ef4444',
        });

        const dx = player.x - s.x;
        const dz = player.z - s.z;
        if (dx * dx + dz * dz <= (s.radius + 0.35) ** 2) {
          this.applyDamageToPlayer(
            s.damage,
            player,
            callbacks,
            onPlayerDamaged,
            onPlayerRevived,
            s.sourceName,
          );
        }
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
