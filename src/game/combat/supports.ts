import { SUPPORT_LIST, SUPPORTS } from '../config';
import type {
  CombatCallbacks,
  ElementType,
  EnemyState,
  PlayerState,
  SupportCard,
  SupportState,
} from '../types';

export type SupportDamageFn = (
  enemy: EnemyState,
  damage: number,
  element: ElementType,
) => void;

const DRAGON_ELEMENTS: ElementType[] = ['fire', 'lightning', 'ice', 'energy'];

/**
 * 第 5 格强力召唤援护系统：
 * 管理 5 种召唤物（黄金泰坦、四元素神龙、命运赏金号、旋转炮台、吴大师圣光灯笼）
 */
export class SupportSystem {
  private state: SupportState | null = null;
  private tickTimer = 0;
  private orbitAngle = 0;
  private stepIndex = 0;
  private healCarry = 0;
  private chargeCarry = 0;

  reset(): void {
    this.state = null;
    this.tickTimer = 0;
    this.orbitAngle = 0;
    this.stepIndex = 0;
    this.healCarry = 0;
    this.chargeCarry = 0;
  }

  getState(): SupportState | null {
    return this.state ? { ...this.state } : null;
  }

  /** 随机抽取 3 张援护选择卡；已有援护时第 3 张固定提供全额回血+护盾补给 */
  rollSupportCards(): SupportCard[] {
    const candidates = [...SUPPORT_LIST];
    this.shuffleInPlace(candidates);

    if (!this.state) {
      return candidates.slice(0, 3).map((cfg) => ({
        kind: 'support',
        supportId: cfg.id,
        title: cfg.name,
        subtitle: cfg.subtitle,
        description: cfg.description,
        color: cfg.color,
      }));
    }

    const others = candidates.filter((c) => c.id !== this.state?.id);
    const chosen = (others.length >= 2 ? others : candidates).slice(0, 2);
    const cards: SupportCard[] = chosen.map((cfg) => ({
      kind: 'support',
      supportId: cfg.id,
      title: cfg.name,
      subtitle: cfg.subtitle,
      description: cfg.description,
      color: cfg.color,
    }));

    const currentCfg = SUPPORTS[this.state.id];
    cards.push({
      kind: 'supply',
      title: '维持当前援护 · 战地补给',
      subtitle: `保留「${currentCfg.name}」`,
      description: '维持当前第5格援护，立刻全额恢复生命值并额外获得 +60 点护盾！',
      color: '#22c55e',
    });

    return cards;
  }

  /** 应用选中的第 5 格援护卡或补给卡 */
  applySupportCard(
    card: SupportCard,
    player: PlayerState,
    callbacks: CombatCallbacks,
  ): void {
    if (card.kind === 'supply') {
      player.hp = player.maxHp;
      player.maxShield = Math.max(player.maxShield, player.shield + 60);
      player.shield = Math.min(player.maxShield, player.shield + 60);
      callbacks.onBanner('战地补给送达：生命全满 + 60 护盾！', '#22c55e');
      callbacks.onPlaySfx('upgrade_pick');
      callbacks.onSpawnFx('water_wave', {
        x: player.x,
        z: player.z,
        radius: 4.5,
        color: '#22c55e',
      });
      return;
    }

    if (!card.supportId) return;
    const cfg = SUPPORTS[card.supportId];
    this.state = {
      id: cfg.id,
      cooldownTimer: 0.35,
      activeTimer: 0,
      x: player.x + 2.2,
      z: player.z + 2.2,
    };
    this.tickTimer = 0;
    this.stepIndex = 0;
    callbacks.onBanner(`第5格援护就绪：${cfg.name}！`, cfg.color);
    callbacks.onPlaySfx('upgrade_pick');
  }

  /** 每帧推进第 5 格援护冷却、持续动作与场上伤害 */
  update(
    dt: number,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SupportDamageFn,
  ): void {
    if (!this.state) return;

    const cfg = SUPPORTS[this.state.id];

    // 处于召唤激活期
    if (this.state.activeTimer > 0) {
      this.state.activeTimer = Math.max(0, this.state.activeTimer - dt);
      this.updateActiveSupport(dt, player, enemies, callbacks, damageEnemyFn);

      if (this.state.activeTimer <= 0) {
        this.state.cooldownTimer = cfg.cooldown;
      }
      return;
    }

    // 处于冷却期，等待下一次召唤降临
    this.state.cooldownTimer -= dt;
    if (this.state.cooldownTimer <= 0) {
      this.state.activeTimer = cfg.duration;
      this.state.cooldownTimer = 0;
      this.tickTimer = 0.05;
      this.stepIndex = 0;
      this.healCarry = 0;
      this.chargeCarry = 0;

      // 初始化出场坐标
      if (this.state.id === 'spinjitzu_turret') {
        this.state.x = player.x + Math.sin(player.facing) * 2.0;
        this.state.z = player.z + Math.cos(player.facing) * 2.0;
      } else {
        this.state.x = player.x + 2.0;
        this.state.z = player.z + 2.0;
      }

      callbacks.onSpawnFx(`support_${this.state.id}`, {
        x: this.state.x,
        z: this.state.z,
        color: cfg.color,
        duration: cfg.duration,
      });
    }
  }

  private updateActiveSupport(
    dt: number,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SupportDamageFn,
  ): void {
    if (!this.state) return;
    const cfg = SUPPORTS[this.state.id];
    const dmgScale = player.damageMultiplier * (1 + (player.level - 1) * 0.08);

    switch (this.state.id) {
      case 'gold_titan': {
        // 黄金泰坦朝最近敌群迈进并踩踏地震
        const target = this.findNearestEnemy(this.state.x, this.state.z, enemies, 22);
        const destX = target ? target.x : player.x + 2.5;
        const destZ = target ? target.z : player.z + 2.5;
        const dx = destX - this.state.x;
        const dz = destZ - this.state.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 1.2) {
          const moveSpeed = 6.2;
          this.state.x += (dx / dist) * Math.min(dist, moveSpeed * dt);
          this.state.z += (dz / dist) * Math.min(dist, moveSpeed * dt);
        }

        this.tickTimer -= dt;
        if (this.tickTimer <= 0) {
          this.tickTimer = 1.05;
          const stompRadius = 5.8;
          const stompDmg = 72 * dmgScale;
          for (const e of enemies) {
            if (e.hp <= 0) continue;
            const ex = e.x - this.state.x;
            const ez = e.z - this.state.z;
            const ed = Math.hypot(ex, ez);
            if (ed <= stompRadius + e.radius) {
              damageEnemyFn(e, stompDmg, 'earth');
              if (!e.isBoss && ed > 0.05) {
                e.x += (ex / ed) * 1.9;
                e.z += (ez / ed) * 1.9;
              }
            } else if (!e.isBoss && ed <= 11.0 && ed > 1.0) {
              // 轻微吸引周围杂兵仇恨
              e.x -= (ex / ed) * 1.2;
              e.z -= (ez / ed) * 1.2;
            }
          }
          callbacks.onScreenShake(0.24);
          callbacks.onSpawnFx('earth_quake', {
            x: this.state.x,
            z: this.state.z,
            radius: stompRadius,
            color: cfg.color,
            isGolden: 1,
          });
        }
        break;
      }

      case 'element_dragon': {
        // 四元素神龙绕场盘旋并喷吐元素吐息
        this.orbitAngle = (this.orbitAngle + 2.35 * dt) % (Math.PI * 2);
        const orbitR = 6.0;
        this.state.x = player.x + Math.cos(this.orbitAngle) * orbitR;
        this.state.z = player.z + Math.sin(this.orbitAngle) * orbitR;

        this.tickTimer -= dt;
        if (this.tickTimer <= 0) {
          this.tickTimer = 0.36;
          const elem = DRAGON_ELEMENTS[this.stepIndex % DRAGON_ELEMENTS.length];
          this.stepIndex += 1;

          const target =
            this.findNearestEnemy(this.state.x, this.state.z, enemies, 10.5) ??
            this.findNearestEnemy(player.x, player.z, enemies, 12.0);
          const impactX = target ? target.x : this.state.x;
          const impactZ = target ? target.z : this.state.z;
          const breathRadius = 3.8;
          const breathDmg = 40 * dmgScale;

          for (const e of enemies) {
            if (e.hp <= 0) continue;
            const dx = e.x - impactX;
            const dz = e.z - impactZ;
            if (dx * dx + dz * dz <= (breathRadius + e.radius) ** 2) {
              damageEnemyFn(e, breathDmg, elem);
              if (elem === 'fire') {
                e.burnTimer = Math.max(e.burnTimer, 3.0);
                e.burnDps = Math.max(e.burnDps, breathDmg * 0.25);
              } else if (elem === 'lightning') {
                e.shockTimer = Math.max(e.shockTimer, 3.0);
              } else if (elem === 'ice') {
                e.chillTimer = Math.max(e.chillTimer, 3.0);
              }
            }
          }

          callbacks.onSpawnFx('support_dragon', {
            x: this.state.x,
            z: this.state.z,
            targetX: impactX,
            targetZ: impactZ,
            radius: breathRadius,
            element: elem,
            color: cfg.color,
          });
        }
        break;
      }

      case 'bounty_barrage': {
        // 命运赏金号高空多轮覆盖轰炸
        this.state.x = player.x;
        this.state.z = player.z;
        this.tickTimer -= dt;
        if (this.tickTimer <= 0) {
          this.tickTimer = 0.65;
          const salvos = 2;
          for (let s = 0; s < salvos; s++) {
            const target = this.pickRandomEnemyInRange(player.x, player.z, enemies, 14.5);
            const bx = target
              ? target.x + (Math.random() - 0.5) * 2.0
              : player.x + (Math.random() - 0.5) * 12;
            const bz = target
              ? target.z + (Math.random() - 0.5) * 2.0
              : player.z + (Math.random() - 0.5) * 12;
            const blastRadius = 4.6;
            const blastDmg = 68 * dmgScale;

            for (const e of enemies) {
              if (e.hp <= 0) continue;
              const dx = e.x - bx;
              const dz = e.z - bz;
              if (dx * dx + dz * dz <= (blastRadius + e.radius) ** 2) {
                damageEnemyFn(e, blastDmg, 'fire');
                e.burnTimer = Math.max(e.burnTimer, 3.5);
                e.burnDps = Math.max(e.burnDps, blastDmg * 0.25);
              }
            }

            callbacks.onSpawnFx('synergy_burst', {
              x: bx,
              z: bz,
              radius: blastRadius,
              color: cfg.color,
            });
          }
          callbacks.onScreenShake(0.2);
        }
        break;
      }

      case 'spinjitzu_turret': {
        // 乐高旋转炮台 360° 高射速弹幕
        this.tickTimer -= dt;
        if (this.tickTimer <= 0) {
          this.tickTimer = 0.16;
          this.stepIndex += 1;
          const target = this.findNearestEnemy(this.state.x, this.state.z, enemies, 16.5);
          if (target) {
            const shotDmg = 28 * dmgScale;
            damageEnemyFn(target, shotDmg, 'lightning');
            callbacks.onSpawnFx('thunder_bolt', {
              x: this.state.x,
              z: this.state.z,
              targetX: target.x,
              targetZ: target.z,
              color: cfg.color,
            });
          }
        }
        break;
      }

      case 'wu_lantern': {
        // 吴大师圣光灯笼：跟随玩家回血 + 旋风充能 + 圣光震退
        this.state.x = player.x - 1.4;
        this.state.z = player.z - 1.2;

        this.healCarry += player.maxHp * 0.06 * dt;
        if (this.healCarry >= 1) {
          const heal = Math.floor(this.healCarry);
          this.healCarry -= heal;
          player.hp = Math.min(player.maxHp, player.hp + heal);
        }

        this.chargeCarry += 8.5 * dt;
        if (this.chargeCarry >= 0.5) {
          player.spinjitzuCharge = Math.min(100, player.spinjitzuCharge + this.chargeCarry);
          this.chargeCarry = 0;
        }

        this.tickTimer -= dt;
        if (this.tickTimer <= 0) {
          this.tickTimer = 1.1;
          const pulseRadius = 6.2;
          const pulseDmg = 45 * dmgScale;
          for (const e of enemies) {
            if (e.hp <= 0) continue;
            const dx = e.x - player.x;
            const dz = e.z - player.z;
            const dist = Math.hypot(dx, dz);
            if (dist <= pulseRadius + e.radius) {
              damageEnemyFn(e, pulseDmg, 'gold');
              if (!e.isBoss && dist > 0.05) {
                e.x += (dx / dist) * 2.5;
                e.z += (dz / dist) * 2.5;
              }
            }
          }
          callbacks.onSpawnFx('water_wave', {
            x: player.x,
            z: player.z,
            radius: pulseRadius,
            color: cfg.color,
            isGolden: 1,
          });
        }
        break;
      }
    }
  }

  private findNearestEnemy(
    x: number,
    z: number,
    enemies: EnemyState[],
    maxRange: number,
  ): EnemyState | null {
    let best: EnemyState | null = null;
    let bestD2 = maxRange * maxRange;
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - x;
      const dz = e.z - z;
      const d2 = dx * dx + dz * dz;
      if (d2 <= bestD2) {
        bestD2 = d2;
        best = e;
      }
    }
    return best;
  }

  private pickRandomEnemyInRange(
    x: number,
    z: number,
    enemies: EnemyState[],
    maxRange: number,
  ): EnemyState | null {
    const r2 = maxRange * maxRange;
    const list: EnemyState[] = [];
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - x;
      const dz = e.z - z;
      if (dx * dx + dz * dz <= r2) {
        list.push(e);
      }
    }
    if (list.length === 0) return null;
    return list[Math.floor(Math.random() * list.length)];
  }

  private shuffleInPlace<T>(arr: T[]): void {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
  }
}
