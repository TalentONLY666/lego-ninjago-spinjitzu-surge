import { SKILLS, SYNERGIES, SYNERGY_LIST } from '../config';
import type {
  CombatCallbacks,
  ElementType,
  EnemyState,
  NinjaId,
  PlayerState,
  SkillId,
  SkillSlotState,
  SynergyId,
  SynergyStat,
} from '../types';

export type SynergyDamageFn = (
  enemy: EnemyState,
  damage: number,
  element: ElementType,
  isSynergy: boolean,
) => void;

const ELEMENT_AURA_DURATION_SEC = 4.2;

/**
 * 双元素即时连携系统：
 * 1. 根据当前已装配忍术自动激活 SYNERGIES 中的 6 条连携
 * 2. 提供升级三选一时的“新点亮连携”预告
 * 3. 在敌人身上交汇双元素时触发高能连携效果并统计次数与总伤害
 */
export class SynergySystem {
  private statsMap: Map<SynergyId, SynergyStat> = new Map();
  private cooldowns: Map<SynergyId, number> = new Map();
  private enemyAuras: Map<number, Map<ElementType, number>> = new Map();
  private elapsedSec = 0;
  private isResolvingReaction = false;
  private ninjaId: NinjaId = 'kai';

  constructor() {
    this.reset();
  }

  /** 重置连携统计、冷却与附着状态 */
  reset(ninjaId: NinjaId = 'kai'): void {
    this.ninjaId = ninjaId;
    this.elapsedSec = 0;
    this.isResolvingReaction = false;
    this.statsMap.clear();
    this.cooldowns.clear();
    this.enemyAuras.clear();

    for (const cfg of SYNERGY_LIST) {
      this.statsMap.set(cfg.id, {
        id: cfg.id,
        active: false,
        triggerCount: 0,
        totalDamage: 0,
        lastTriggeredAt: -1,
      });
      this.cooldowns.set(cfg.id, 0);
    }
  }

  setNinjaId(ninjaId: NinjaId): void {
    this.ninjaId = ninjaId;
  }

  /** 推进冷却与元素附着计时 */
  update(dt: number, activeEnemyIds?: Set<number>): void {
    this.elapsedSec += dt;
    for (const [id, cd] of this.cooldowns.entries()) {
      if (cd > 0) {
        this.cooldowns.set(id, Math.max(0, cd - dt));
      }
    }

    // 定期清理过期或已死亡敌人的元素附着记录
    for (const [enemyId, auraMap] of this.enemyAuras.entries()) {
      if (activeEnemyIds && !activeEnemyIds.has(enemyId)) {
        this.enemyAuras.delete(enemyId);
        continue;
      }
      for (const [elem, expireAt] of auraMap.entries()) {
        if (expireAt <= this.elapsedSec) {
          auraMap.delete(elem);
        }
      }
      if (auraMap.size === 0) {
        this.enemyAuras.delete(enemyId);
      }
    }
  }

  /** 根据已装配技能槽位同步激活对应连携 */
  syncActiveSynergies(skills: SkillSlotState[]): SynergyStat[] {
    const ownedSkills = new Set<SkillId>();
    const ownedElements = new Set<ElementType>();
    for (const slot of skills) {
      ownedSkills.add(slot.id);
      ownedElements.add(SKILLS[slot.id].element);
    }

    for (const cfg of SYNERGY_LIST) {
      const stat = this.statsMap.get(cfg.id);
      if (!stat) continue;
      const byElement =
        ownedElements.has(cfg.elements[0]) && ownedElements.has(cfg.elements[1]);
      const byHint =
        ownedSkills.has(cfg.skillsHint[0]) && ownedSkills.has(cfg.skillsHint[1]);
      stat.active = byElement || byHint;
    }

    return this.getStats();
  }

  /** 预览安装某候选新技能后将新点亮的连携列表 */
  previewNewSynergies(
    currentSkills: SkillSlotState[],
    candidateSkill: SkillId,
  ): SynergyId[] {
    if (currentSkills.some((s) => s.id === candidateSkill)) {
      return [];
    }

    const currElements = new Set<ElementType>(
      currentSkills.map((s) => SKILLS[s.id].element),
    );
    const currSkillIds = new Set<SkillId>(currentSkills.map((s) => s.id));

    const nextElements = new Set<ElementType>(currElements);
    nextElements.add(SKILLS[candidateSkill].element);
    const nextSkillIds = new Set<SkillId>(currSkillIds);
    nextSkillIds.add(candidateSkill);

    const newlyUnlocked: SynergyId[] = [];
    for (const cfg of SYNERGY_LIST) {
      const wasActive =
        (currElements.has(cfg.elements[0]) && currElements.has(cfg.elements[1])) ||
        (currSkillIds.has(cfg.skillsHint[0]) && currSkillIds.has(cfg.skillsHint[1]));
      if (wasActive) continue;

      const willBeActive =
        (nextElements.has(cfg.elements[0]) && nextElements.has(cfg.elements[1])) ||
        (nextSkillIds.has(cfg.skillsHint[0]) && nextSkillIds.has(cfg.skillsHint[1]));
      if (willBeActive) {
        newlyUnlocked.push(cfg.id);
      }
    }

    return newlyUnlocked;
  }

  /** 获取当前全部连携统计快照 */
  getStats(): SynergyStat[] {
    return SYNERGY_LIST.map((cfg) => {
      const s = this.statsMap.get(cfg.id);
      return s
        ? { ...s }
        : {
            id: cfg.id,
            active: false,
            triggerCount: 0,
            totalDamage: 0,
            lastTriggeredAt: -1,
          };
    });
  }

  /** 判断某条连携是否已激活 */
  isSynergyActive(id: SynergyId): boolean {
    return this.statsMap.get(id)?.active ?? false;
  }

  /** 尝试在目标敌人身上触发元素反应连携 */
  tryTriggerElementReaction(
    enemy: EnemyState,
    incomingElement: ElementType,
    player: PlayerState,
    allEnemies: EnemyState[],
    damageEnemyFn: SynergyDamageFn,
    callbacks: CombatCallbacks,
  ): void {
    // 防重入锁：连携伤害本身绝不递归触发连携
    if (this.isResolvingReaction) {
      return;
    }

    const auraMap = this.getOrCreateAuraMap(enemy.id);

    // 同步敌人身上的持续异常作为可反应元素附着
    if (enemy.burnTimer > 0 && !auraMap.has('fire')) {
      auraMap.set('fire', this.elapsedSec + Math.min(enemy.burnTimer, 2.5));
    }
    if (enemy.shockTimer > 0 && !auraMap.has('lightning')) {
      auraMap.set('lightning', this.elapsedSec + Math.min(enemy.shockTimer, 2.5));
    }
    if (enemy.chillTimer > 0 && !auraMap.has('ice')) {
      auraMap.set('ice', this.elapsedSec + Math.min(enemy.chillTimer, 2.5));
    }

    for (const cfg of SYNERGY_LIST) {
      const stat = this.statsMap.get(cfg.id);
      if (!stat || !stat.active) continue;

      const cd = this.cooldowns.get(cfg.id) ?? 0;
      if (cd > 0) continue;

      const [e1, e2] = cfg.elements;
      let partnerElement: ElementType | null = null;
      if (incomingElement === e1) {
        partnerElement = e2;
      } else if (incomingElement === e2) {
        partnerElement = e1;
      }
      if (!partnerElement) continue;

      const partnerExpire = auraMap.get(partnerElement) ?? 0;
      if (partnerExpire <= this.elapsedSec) continue;

      // 命中双元素交汇：消费搭档元素附着并执行连携爆发
      auraMap.delete(partnerElement);
      this.executeSynergy(
        cfg.id,
        enemy,
        enemy.x,
        enemy.z,
        player,
        allEnemies,
        damageEnemyFn,
        callbacks,
      );
      break;
    }

    // 记录本次命中元素供后续交汇反应
    auraMap.set(incomingElement, this.elapsedSec + ELEMENT_AURA_DURATION_SEC);
  }

  /**
   * 由特殊时机直接触发指定连携（例如蓄浪反击在水盾刷新/玩家护盾受击时触发）
   */
  triggerDirectSynergy(
    id: SynergyId,
    centerX: number,
    centerZ: number,
    player: PlayerState,
    allEnemies: EnemyState[],
    damageEnemyFn: SynergyDamageFn,
    callbacks: CombatCallbacks,
  ): boolean {
    if (this.isResolvingReaction) return false;
    const stat = this.statsMap.get(id);
    if (!stat || !stat.active) return false;
    const cd = this.cooldowns.get(id) ?? 0;
    if (cd > 0) return false;

    this.executeSynergy(
      id,
      null,
      centerX,
      centerZ,
      player,
      allEnemies,
      damageEnemyFn,
      callbacks,
    );
    return true;
  }

  private getOrCreateAuraMap(enemyId: number): Map<ElementType, number> {
    let map = this.enemyAuras.get(enemyId);
    if (!map) {
      map = new Map();
      this.enemyAuras.set(enemyId, map);
    }
    return map;
  }

  private executeSynergy(
    id: SynergyId,
    primaryTarget: EnemyState | null,
    originX: number,
    originZ: number,
    player: PlayerState,
    allEnemies: EnemyState[],
    damageEnemyFn: SynergyDamageFn,
    callbacks: CombatCallbacks,
  ): void {
    const cfg = SYNERGIES[id];
    const stat = this.statsMap.get(id);
    if (!stat) return;

    this.isResolvingReaction = true;
    this.cooldowns.set(id, cfg.cooldown);

    try {
      const overloadStacks = player.mods.elem_overload ?? 0;
      const overloadMult = 1 + 0.25 * overloadStacks;
      // 凯被动：火焰与连携爆伤提高 15%
      const kaiSynergyMult = this.ninjaId === 'kai' ? 1.15 : 1.0;
      const baseDmg = cfg.baseDamage * player.damageMultiplier * overloadMult * kaiSynergyMult;
      const radiusSq = cfg.radius * cfg.radius;

      let totalDealt = 0;
      const applyToEnemy = (
        target: EnemyState,
        dmg: number,
        elem: ElementType,
      ): void => {
        if (target.hp <= 0) return;
        const beforeHp = target.hp;
        damageEnemyFn(target, dmg, elem, true);
        const dealt = Math.max(0, Math.min(beforeHp, dmg));
        totalDealt += dealt;
      };

      switch (id) {
        case 'overload_blast': {
          // 过载爆炎：高能火焰爆炸 + 击退
          for (const e of allEnemies) {
            if (e.hp <= 0) continue;
            const dx = e.x - originX;
            const dz = e.z - originZ;
            const d2 = dx * dx + dz * dz;
            if (d2 <= radiusSq) {
              applyToEnemy(e, baseDmg, 'fire');
              if (!e.isBoss && d2 > 0.001) {
                const dist = Math.sqrt(d2);
                const push = 1.6;
                e.x += (dx / dist) * push;
                e.z += (dz / dist) * push;
              }
            }
          }
          callbacks.onScreenShake(0.28);
          break;
        }

        case 'superconduct_storm': {
          // 超导霜雷：大范围雷暴 + 深度麻痹与减速
          for (const e of allEnemies) {
            if (e.hp <= 0) continue;
            const dx = e.x - originX;
            const dz = e.z - originZ;
            if (dx * dx + dz * dz <= radiusSq) {
              applyToEnemy(e, baseDmg, 'lightning');
              e.shockTimer = Math.max(e.shockTimer, 4.0);
              e.chillTimer = Math.max(e.chillTimer, 3.2);
            }
          }
          callbacks.onScreenShake(0.2);
          break;
        }

        case 'quake_pull': {
          // 聚怪震地：先拉拢外围敌人，再碎岩震爆
          for (const e of allEnemies) {
            if (e.hp <= 0) continue;
            const dx = originX - e.x;
            const dz = originZ - e.z;
            const d2 = dx * dx + dz * dz;
            if (d2 <= radiusSq) {
              if (!e.isBoss && d2 > 0.25) {
                const dist = Math.sqrt(d2);
                const pull = Math.min(dist * 0.55, 2.6);
                e.x += (dx / dist) * pull;
                e.z += (dz / dist) * pull;
              }
              applyToEnemy(e, baseDmg, 'earth');
            }
          }
          callbacks.onScreenShake(0.32);
          break;
        }

        case 'melt_steam': {
          // 融化蒸汽波：主目标 1.8 倍融化爆击 + 蒸汽扩散伤害
          if (primaryTarget && primaryTarget.hp > 0) {
            applyToEnemy(primaryTarget, baseDmg * 1.8, 'fire');
          }
          for (const e of allEnemies) {
            if (e.hp <= 0 || e === primaryTarget) continue;
            const dx = e.x - originX;
            const dz = e.z - originZ;
            if (dx * dx + dz * dz <= radiusSq) {
              applyToEnemy(e, baseDmg * 0.9, 'fire');
            }
          }
          callbacks.onScreenShake(0.22);
          break;
        }

        case 'golden_barrage': {
          // 黄金齐射：锁定周围最多 5 名敌人倾泻黄金弹幕
          const candidates: Array<{ enemy: EnemyState; d2: number }> = [];
          for (const e of allEnemies) {
            if (e.hp <= 0) continue;
            const dx = e.x - originX;
            const dz = e.z - originZ;
            const d2 = dx * dx + dz * dz;
            if (d2 <= radiusSq) {
              candidates.push({ enemy: e, d2 });
            }
          }
          candidates.sort((a, b) => a.d2 - b.d2);
          const hitCount = Math.min(5, candidates.length);
          for (let i = 0; i < hitCount; i++) {
            const target = candidates[i].enemy;
            applyToEnemy(target, baseDmg * 1.15, 'gold');
            callbacks.onSpawnFx('gold_kunai', {
              x: player.x,
              z: player.z,
              targetX: target.x,
              targetZ: target.z,
              color: cfg.color,
              isGolden: 1,
            });
          }
          callbacks.onScreenShake(0.18);
          break;
        }

        case 'tide_counter': {
          // 蓄浪反击：感电海啸震退
          for (const e of allEnemies) {
            if (e.hp <= 0) continue;
            const dx = e.x - originX;
            const dz = e.z - originZ;
            const d2 = dx * dx + dz * dz;
            if (d2 <= radiusSq) {
              applyToEnemy(e, baseDmg, 'lightning');
              e.shockTimer = Math.max(e.shockTimer, 3.0);
              if (!e.isBoss && d2 > 0.001) {
                const dist = Math.sqrt(d2);
                const push = 2.1;
                e.x += (dx / dist) * push;
                e.z += (dz / dist) * push;
              }
            }
          }
          callbacks.onScreenShake(0.25);
          break;
        }
      }

      const recordedDamage = Math.max(Math.round(totalDealt), Math.round(baseDmg));
      stat.triggerCount += 1;
      stat.totalDamage += recordedDamage;
      stat.lastTriggeredAt = this.elapsedSec;

      callbacks.onSynergyTriggered(id, recordedDamage, originX, originZ);
      callbacks.onSpawnFx('synergy_burst', {
        x: originX,
        z: originZ,
        radius: cfg.radius,
        color: cfg.color,
        synergyId: id,
      });
      callbacks.onPlaySfx('synergy');
    } finally {
      this.isResolvingReaction = false;
    }
  }
}
