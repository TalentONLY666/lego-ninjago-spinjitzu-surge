import {
  MAX_SKILL_SLOTS,
  MOD_LIST,
  MODS,
  NINJAS,
  SKILL_LIST,
  SKILL_MAX_LEVEL,
  SKILLS,
  SYNERGIES,
} from '../config';
import type {
  CombatCallbacks,
  ElementType,
  EnemyState,
  ModId,
  NinjaId,
  PlayerState,
  SkillId,
  SkillSlotState,
  SynergyStat,
  UpgradeCard,
} from '../types';
import { SynergySystem } from './synergies';

export type SkillDamageFn = (
  enemy: EnemyState,
  damage: number,
  element: ElementType,
  isCrit?: boolean,
  isSynergy?: boolean,
) => void;

interface CombatProjectile {
  id: number;
  kind: 'thunder' | 'frost' | 'gold' | 'energy_bolt';
  element: ElementType;
  x: number;
  z: number;
  vx: number;
  vz: number;
  speed: number;
  damage: number;
  radius: number;
  life: number;
  pierceLeft: number;
  chainLeft: number;
  isGolden: boolean;
  extraCrit: number;
  critMult: number;
  hitEnemyIds: Set<number>;
  targetEnemyId?: number;
  color: string;
}

interface DelayedEarthWave {
  delay: number;
  x: number;
  z: number;
  radius: number;
  damage: number;
  isGolden: boolean;
}

const SPINJITZU_TICK_INTERVAL = 0.16;
const BASE_DASH_COOLDOWN = 2.2;
const DASH_DURATION = 0.22;

/**
 * 8 种全自动元素忍术、Lv.5 黄金终阶、Q 键幻影旋转术与升级三选一系统
 */
export class CombatSystem {
  private skills: SkillSlotState[] = [];
  private projectiles: CombatProjectile[] = [];
  private delayedWaves: DelayedEarthWave[] = [];
  private orbHitCooldowns: Map<number, number> = new Map();
  private synergySystem = new SynergySystem();

  private ninjaId: NinjaId = 'kai';
  private nextProjId = 1;
  private spinjitzuTickTimer = 0;
  private dashTimer = 0;
  private dashDirX = 0;
  private dashDirZ = 1;
  private orbitAngle = 0;
  private fxPulseTimer = 0;
  private shieldRegenCarry = 0;

  /** 重置局内战斗状态并按所选忍者与局外天赋初始化 PlayerState */
  reset(
    ninjaId: NinjaId,
    metaAttackMult: number,
    metaHpBonus: number,
    metaMagnetBonus: number,
    metaSpeedMult: number,
    metaRevives: number,
  ): PlayerState {
    this.ninjaId = ninjaId;
    const cfg = NINJAS[ninjaId];

    this.skills = [
      {
        id: cfg.initialSkill,
        level: 1,
        maxLevel: SKILL_MAX_LEVEL,
        cooldownTimer: 0.2,
        maxCooldown: SKILLS[cfg.initialSkill].baseCooldown,
        isGolden: false,
      },
    ];
    this.projectiles = [];
    this.delayedWaves = [];
    this.orbHitCooldowns.clear();
    this.synergySystem.reset(ninjaId);
    this.synergySystem.syncActiveSynergies(this.skills);

    this.nextProjId = 1;
    this.spinjitzuTickTimer = 0;
    this.dashTimer = 0;
    this.orbitAngle = 0;
    this.fxPulseTimer = 0;
    this.shieldRegenCarry = 0;

    const maxHp = cfg.baseHp + metaHpBonus;
    const initialShield = ninjaId === 'zane' ? 35 : 0;
    const dashCooldownMax =
      ninjaId === 'jay' ? BASE_DASH_COOLDOWN * 0.85 : BASE_DASH_COOLDOWN;

    const mods: Record<ModId, number> = {
      twin_echo: 0,
      magnet_amp: 0,
      wind_step: 0,
      crit_art: 0,
      elem_overload: 0,
      shield_regen: 0,
      spin_extend: 0,
      reroll_blessing: 0,
    };

    return {
      x: 0,
      z: 0,
      vx: 0,
      vz: 0,
      facing: 0,
      hp: maxHp,
      maxHp,
      shield: initialShield,
      maxShield: initialShield,
      level: 1,
      xp: 0,
      xpToNext: 24,
      revivesLeft: metaRevives,
      dashCooldown: 0,
      dashMaxCooldown: dashCooldownMax,
      isDashing: false,
      spinjitzuCharge: 50,
      spinjitzuActiveTimer: 0,
      spinjitzuMaxTimer: 4.0,
      invulnTimer: 0,
      speedMultiplier: metaSpeedMult,
      damageMultiplier: cfg.baseDamage * metaAttackMult,
      critChance: 0.05 + (ninjaId === 'kai' ? 0.08 : 0),
      magnetRadius: 3.6 + metaMagnetBonus,
      rerollsLeft: 1,
      frenzyTimer: 0,
      frenzyMaxTimer: 8.0,
      secondWindCount: 0,
      secondWindCooldown: 0,
      mods,
    };
  }

  getSkills(): SkillSlotState[] {
    return this.skills.map((s) => ({ ...s }));
  }

  getSynergies(): SynergyStat[] {
    return this.synergySystem.getStats();
  }

  getSynergySystem(): SynergySystem {
    return this.synergySystem;
  }

  getProjectiles(): ReadonlyArray<{
    id: number;
    kind: string;
    x: number;
    z: number;
    vx: number;
    vz: number;
    color: string;
    isGolden: boolean;
  }> {
    return this.projectiles;
  }

  /** 为幻影旋转术充能（0~100） */
  addCharge(player: PlayerState, amount: number): void {
    const spinExtendStacks = player.mods.spin_extend ?? 0;
    const bonusMult = 1 + 0.2 * spinExtendStacks;
    player.spinjitzuCharge = Math.min(
      100,
      player.spinjitzuCharge + amount * bonusMult,
    );
  }

  /** 触发 Space/Shift 瞬步闪避 */
  triggerDash(
    player: PlayerState,
    dirX: number,
    dirZ: number,
    ninjaId: NinjaId,
    callbacks: CombatCallbacks,
  ): boolean {
    if (player.dashCooldown > 0 || player.isDashing) {
      return false;
    }

    let nx = dirX;
    let nz = dirZ;
    const len = Math.hypot(nx, nz);
    if (len < 0.01) {
      nx = Math.sin(player.facing);
      nz = Math.cos(player.facing);
    } else {
      nx /= len;
      nz /= len;
    }

    this.dashDirX = nx;
    this.dashDirZ = nz;
    this.dashTimer = DASH_DURATION;
    player.isDashing = true;
    player.dashCooldown = player.dashMaxCooldown;
    player.invulnTimer = Math.max(player.invulnTimer, 0.36);

    const dashSpeed = NINJAS[ninjaId].baseSpeed * player.speedMultiplier * 2.85;
    player.vx = nx * dashSpeed;
    player.vz = nz * dashSpeed;
    player.facing = Math.atan2(nx, nz);

    callbacks.onPlaySfx('dash');
    callbacks.onSpawnFx('dash', {
      x: player.x,
      z: player.z,
      dirX: nx,
      dirZ: nz,
      color: NINJAS[ninjaId].accentColor,
    });
    return true;
  }

  /** 触发 Q 键 幻影旋转术 */
  triggerSpinjitzu(
    player: PlayerState,
    ninjaId: NinjaId,
    callbacks: CombatCallbacks,
  ): boolean {
    if (player.spinjitzuCharge < 100 || player.spinjitzuActiveTimer > 0) {
      return false;
    }
    const cfg = NINJAS[ninjaId];
    player.spinjitzuCharge = 0;
    player.spinjitzuActiveTimer = player.spinjitzuMaxTimer;
    player.invulnTimer = Math.max(player.invulnTimer, 0.6);
    this.spinjitzuTickTimer = 0.01;

    callbacks.onPlaySfx('spinjitzu');
    callbacks.onScreenShake(0.24);
    callbacks.onBanner(`${cfg.spinjitzuName}！`, cfg.accentColor);
    callbacks.onSpawnFx('spinjitzu', {
      x: player.x,
      z: player.z,
      radius: 3.8,
      color: cfg.color,
      accentColor: cfg.accentColor,
    });
    return true;
  }

  /** 每帧更新战斗计时、Q 键旋风斩、4 槽全自动忍术、投射物与卫星球 */
  update(
    dt: number,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const activeIds = new Set<number>();
    for (const e of enemies) {
      if (e.hp > 0) activeIds.add(e.id);
    }
    this.synergySystem.update(dt, activeIds);

    // 冷却与无敌帧更新
    if (player.invulnTimer > 0) {
      player.invulnTimer = Math.max(0, player.invulnTimer - dt);
    }
    if (player.frenzyTimer > 0) {
      player.frenzyTimer = Math.max(0, player.frenzyTimer - dt);
    }
    if (player.secondWindCooldown > 0) {
      player.secondWindCooldown = Math.max(0, player.secondWindCooldown - dt);
    }
    if (player.dashCooldown > 0) {
      player.dashCooldown = Math.max(0, player.dashCooldown - dt);
    }
    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      if (this.dashTimer <= 0) {
        this.dashTimer = 0;
        player.isDashing = false;
      } else {
        const dashSpeed =
          NINJAS[this.ninjaId].baseSpeed * player.speedMultiplier * 2.85;
        player.vx = this.dashDirX * dashSpeed;
        player.vz = this.dashDirZ * dashSpeed;
      }
    }

    // 磐石护盾法阵自动回盾
    const shieldRegenStacks = player.mods.shield_regen ?? 0;
    if (shieldRegenStacks > 0 && player.shield < player.maxShield) {
      this.shieldRegenCarry += 2.5 * shieldRegenStacks * dt;
      if (this.shieldRegenCarry >= 1) {
        const add = Math.floor(this.shieldRegenCarry);
        this.shieldRegenCarry -= add;
        player.shield = Math.min(player.maxShield, player.shield + add);
      }
    }

    // 劳埃德自然微弱充能 + 战斗基础缓充（每秒 +2 充能，鼓励频繁开 Q 旋风爽刷）
    const passiveChargeRate = this.ninjaId === 'lloyd' ? 3.2 : 1.6;
    if (player.spinjitzuActiveTimer <= 0) {
      this.addCharge(player, passiveChargeRate * dt);
    }

    // 处理 Q 键幻影旋转术
    if (player.spinjitzuActiveTimer > 0) {
      player.spinjitzuActiveTimer = Math.max(0, player.spinjitzuActiveTimer - dt);
      this.spinjitzuTickTimer -= dt;
      if (this.spinjitzuTickTimer <= 0) {
        this.spinjitzuTickTimer = SPINJITZU_TICK_INTERVAL;
        this.performSpinjitzuPulse(player, enemies, callbacks, damageEnemyFn);
      }
    }

    // 更新大地延迟二段波
    for (let i = this.delayedWaves.length - 1; i >= 0; i--) {
      const wave = this.delayedWaves[i];
      wave.delay -= dt;
      if (wave.delay <= 0) {
        this.delayedWaves.splice(i, 1);
        this.executeEarthShockwave(
          wave.x,
          wave.z,
          wave.radius,
          wave.damage,
          wave.isGolden,
          true,
          player,
          enemies,
          callbacks,
          damageEnemyFn,
        );
      }
    }

    // 武器冷却速率：旋风术激活时 x2，黄金狂热时 x2（可叠加），受双生回响秘卷缩减
    const spinCdBoost = player.spinjitzuActiveTimer > 0 ? 2.0 : 1.0;
    const frenzyBoost = player.frenzyTimer > 0 ? 2.0 : 1.0;
    const totalCdBoost = spinCdBoost * frenzyBoost;
    const echoStacks = player.mods.twin_echo ?? 0;
    const cdrScale = Math.max(0.45, 1 - 0.12 * echoStacks);

    for (const slot of this.skills) {
      const cfg = SKILLS[slot.id];
      const levelCdr = 1 - (slot.level - 1) * 0.05;
      slot.maxCooldown = Math.max(0.28, cfg.baseCooldown * levelCdr * cdrScale);
      slot.cooldownTimer -= dt * totalCdBoost;

      if (slot.cooldownTimer <= 0) {
        slot.cooldownTimer = slot.maxCooldown;
        this.castSkill(slot, player, enemies, callbacks, damageEnemyFn);
      }
    }

    // 绿能灵球环绕卫星持续碰撞检测
    const greenSlot = this.skills.find((s) => s.id === 'green_orb');
    if (greenSlot) {
      this.updateGreenOrbs(dt, greenSlot, player, enemies, callbacks, damageEnemyFn);
    }

    // 更新飞行投射物
    this.updateProjectiles(dt, player, enemies, callbacks, damageEnemyFn);
  }

  /** 生成 3 张不重复的升级三选一卡牌 */
  rollUpgradeCards(player: PlayerState): UpgradeCard[] {
    const pool: UpgradeCard[] = [];

    // 1. 已装备且未满级的技能 -> 升级卡
    for (const slot of this.skills) {
      if (slot.level >= slot.maxLevel) continue;
      const cfg = SKILLS[slot.id];
      const nextLevel = slot.level + 1;
      const isGoldenNext = nextLevel === SKILL_MAX_LEVEL;
      pool.push({
        kind: 'upgrade_skill',
        skillId: slot.id,
        title: isGoldenNext ? cfg.lv5Name : `${cfg.name} Lv.${nextLevel}`,
        subtitle: isGoldenNext ? '黄金终阶觉醒' : `武器强化 · ${cfg.tag}`,
        description: isGoldenNext
          ? cfg.lv5Description
          : `伤害提升 24%，冷却略微缩短并强化技能规模（Lv.${slot.level} → Lv.${nextLevel}）。`,
        currentLevel: slot.level,
        nextLevel,
        isGoldenNext,
        badgeColor: isGoldenNext ? '#facc15' : cfg.color,
      });
    }

    // 2. 仍有空余槽位 -> 新技能卡（附带点亮连携预告）
    if (this.skills.length < MAX_SKILL_SLOTS) {
      for (const cfg of SKILL_LIST) {
        if (this.skills.some((s) => s.id === cfg.id)) continue;
        const unlocks = this.synergySystem.previewNewSynergies(
          this.skills,
          cfg.id,
        );
        pool.push({
          kind: 'new_skill',
          skillId: cfg.id,
          title: cfg.name,
          subtitle: `新忍术接入 · ${cfg.tag}`,
          description: cfg.description,
          currentLevel: 0,
          nextLevel: 1,
          unlocksSynergies: unlocks.length > 0 ? unlocks : undefined,
          badgeColor: cfg.color,
        });
      }
    }

    // 3. 未满层数的秘卷改装 -> 秘卷卡
    for (const mod of MOD_LIST) {
      const stacks = player.mods[mod.id] ?? 0;
      if (stacks >= mod.maxStacks) continue;
      pool.push({
        kind: 'mod',
        modId: mod.id,
        title: mod.name,
        subtitle: `秘卷改装 (${stacks}/${mod.maxStacks})`,
        description: mod.description,
        currentLevel: stacks,
        nextLevel: stacks + 1,
        badgeColor: mod.color,
      });
    }

    // 乱序洗牌并挑选最多 3 张不重复卡牌（优先保留 1 张可点亮连携或接近满级的卡增加爽点）
    this.shuffleInPlace(pool);
    pool.sort((a, b) => {
      const scoreA =
        (a.isGoldenNext ? 3 : 0) +
        (a.unlocksSynergies && a.unlocksSynergies.length > 0 ? 2 : 0) +
        (a.kind === 'new_skill' ? 1 : 0);
      const scoreB =
        (b.isGoldenNext ? 3 : 0) +
        (b.unlocksSynergies && b.unlocksSynergies.length > 0 ? 2 : 0) +
        (b.kind === 'new_skill' ? 1 : 0);
      // 保留部分随机性：仅高分卡小概率提前
      return (scoreB - scoreA) * 0.4 + (Math.random() - 0.5);
    });

    const picked: UpgradeCard[] = [];
    const usedKeys = new Set<string>();
    for (const card of pool) {
      const key = card.skillId
        ? `skill:${card.skillId}`
        : `mod:${card.modId ?? card.title}`;
      if (usedKeys.has(key)) continue;
      usedKeys.add(key);
      picked.push(card);
      if (picked.length >= 3) break;
    }

    // 兜底：当全技能满级且全秘卷满层时，提供额外通用祝福卡
    while (picked.length < 3) {
      const idx = picked.length;
      if (idx === 0) {
        picked.push({
          kind: 'mod',
          modId: 'reroll_blessing',
          title: '大师能量共鸣',
          subtitle: '终极强化祝福',
          description: '回复 35% 最大生命，并额外获得 +2 次重随次数。',
          badgeColor: '#eab308',
        });
      } else if (idx === 1) {
        picked.push({
          kind: 'mod',
          modId: 'elem_overload',
          title: '元素极限增幅',
          subtitle: '终极强化祝福',
          description: '全元素伤害提升 +12%，元素连携爆伤 +25%。',
          badgeColor: '#f97316',
        });
      } else {
        picked.push({
          kind: 'mod',
          modId: 'crit_art',
          title: '黄金忍道奥义',
          subtitle: '终极强化祝福',
          description: '暴击率提升 +10%，暴击伤害额外提升 +20%。',
          badgeColor: '#facc15',
        });
      }
    }

    return picked;
  }

  /** 应用玩家选中的升级卡 */
  applyUpgradeCard(
    player: PlayerState,
    card: UpgradeCard,
    callbacks: CombatCallbacks,
  ): void {
    const prevActive = new Set(
      this.synergySystem
        .getStats()
        .filter((s) => s.active)
        .map((s) => s.id),
    );

    if (card.kind === 'new_skill' && card.skillId) {
      if (
        this.skills.length < MAX_SKILL_SLOTS &&
        !this.skills.some((s) => s.id === card.skillId)
      ) {
        const cfg = SKILLS[card.skillId];
        this.skills.push({
          id: card.skillId,
          level: 1,
          maxLevel: SKILL_MAX_LEVEL,
          cooldownTimer: 0.15,
          maxCooldown: cfg.baseCooldown,
          isGolden: false,
        });
      }
    } else if (card.kind === 'upgrade_skill' && card.skillId) {
      const slot = this.skills.find((s) => s.id === card.skillId);
      if (slot && slot.level < slot.maxLevel) {
        slot.level += 1;
        slot.isGolden = slot.level >= SKILL_MAX_LEVEL;
        if (slot.isGolden) {
          const cfg = SKILLS[slot.id];
          callbacks.onBanner(`★ ${cfg.lv5Name} 已觉醒！`, '#facc15');
          callbacks.onScreenShake(0.22);
        }
      }
    } else if (card.kind === 'mod' && card.modId) {
      const mod = MODS[card.modId];
      const current = player.mods[card.modId] ?? 0;
      player.mods[card.modId] = Math.min(mod.maxStacks + 3, current + 1);

      switch (card.modId) {
        case 'magnet_amp':
          player.magnetRadius *= 1.4;
          break;
        case 'wind_step':
          player.speedMultiplier *= 1.1;
          player.dashMaxCooldown *= 0.8;
          break;
        case 'crit_art':
          player.critChance = Math.min(0.95, player.critChance + 0.1);
          break;
        case 'shield_regen':
          player.maxShield += 25;
          player.shield = Math.min(player.maxShield, player.shield + 25);
          break;
        case 'spin_extend':
          player.spinjitzuMaxTimer += 1.2;
          break;
        case 'reroll_blessing':
          player.rerollsLeft += 2;
          player.hp = Math.min(player.maxHp, player.hp + Math.round(player.maxHp * 0.35));
          break;
        case 'twin_echo':
        case 'elem_overload':
          break;
      }
    }

    const updatedStats = this.synergySystem.syncActiveSynergies(this.skills);
    for (const stat of updatedStats) {
      if (stat.active && !prevActive.has(stat.id)) {
        const synCfg = SYNERGIES[stat.id];
        callbacks.onBanner(
          `元素连携点亮：${synCfg.name}！`,
          synCfg.color,
        );
      }
    }

    callbacks.onPlaySfx('upgrade_pick');
  }

  // ------------------------------------------------------------------
  // 内部武器与旋风逻辑
  // ------------------------------------------------------------------

  private performSpinjitzuPulse(
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const cfg = NINJAS[this.ninjaId];
    const elem = cfg.element;
    const range = 3.6 * (this.ninjaId === 'cole' ? 1.15 : 1.0);
    const rawDamage = (24 + player.level * 2.5) * this.getElementalMult(player, elem);

    let hitAny = false;
    let firstHitTarget: EnemyState | null = null;

    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - player.x;
      const dz = e.z - player.z;
      const d2 = dx * dx + dz * dz;
      const reach = range + e.radius;
      if (d2 <= reach * reach) {
        hitAny = true;
        if (!firstHitTarget) firstHitTarget = e;
        this.applySkillDamage(e, rawDamage, elem, player, enemies, callbacks, damageEnemyFn);

        if (!e.isBoss && d2 > 0.001) {
          const dist = Math.sqrt(d2);
          const push = this.ninjaId === 'cole' ? 1.35 : 0.75;
          e.x += (dx / dist) * push;
          e.z += (dz / dist) * push;
        }
      }
    }

    // 各忍者旋风专属加强特性
    if (hitAny && firstHitTarget) {
      if (this.ninjaId === 'jay') {
        // 雷霆暴走旋风：额外弹射落雷
        callbacks.onSpawnFx('thunder_bolt', {
          x: player.x,
          z: player.z,
          targetX: firstHitTarget.x,
          targetZ: firstHitTarget.z,
          color: cfg.accentColor,
        });
      } else if (this.ninjaId === 'zane') {
        firstHitTarget.chillTimer = Math.max(firstHitTarget.chillTimer, 2.5);
      }
    }

    callbacks.onSpawnFx('spinjitzu', {
      x: player.x,
      z: player.z,
      radius: range,
      color: cfg.color,
      accentColor: cfg.accentColor,
    });
  }

  private castSkill(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const cfg = SKILLS[slot.id];
    const elem = cfg.element;
    const lvMult = 1 + (slot.level - 1) * 0.24 + (slot.isGolden ? 0.45 : 0);
    const dmg = cfg.baseDamage * lvMult * this.getElementalMult(player, elem);

    switch (slot.id) {
      case 'flame_slash': {
        this.castFlameSlash(slot, player, enemies, dmg, callbacks, damageEnemyFn);
        break;
      }
      case 'thunder_shuriken': {
        this.castThunderShuriken(slot, player, enemies, dmg, callbacks);
        break;
      }
      case 'frost_shuriken': {
        this.castFrostShuriken(slot, player, enemies, dmg, callbacks);
        break;
      }
      case 'earth_hammer': {
        this.castEarthHammer(slot, player, enemies, dmg, callbacks, damageEnemyFn);
        break;
      }
      case 'green_orb': {
        this.castGreenOrbPulse(slot, player, enemies, dmg, callbacks);
        break;
      }
      case 'cyclone_chain': {
        this.castCycloneChain(slot, player, enemies, dmg, callbacks, damageEnemyFn);
        break;
      }
      case 'water_shield': {
        this.castWaterShield(slot, player, enemies, dmg, callbacks, damageEnemyFn);
        break;
      }
      case 'gold_kunai': {
        this.castGoldKunai(slot, player, enemies, dmg, callbacks);
        break;
      }
    }
  }

  private castFlameSlash(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const cfg = SKILLS.flame_slash;
    const coleReach = this.ninjaId === 'cole' ? 1.15 : 1.0;
    const range =
      cfg.range * (1 + (slot.level - 1) * 0.1) * (slot.isGolden ? 1.25 : 1.0) * coleReach;

    const nearest = this.findNearestEnemy(player.x, player.z, enemies, range + 3.0);
    const angle = nearest
      ? Math.atan2(nearest.x - player.x, nearest.z - player.z)
      : player.facing;
    const dirX = Math.sin(angle);
    const dirZ = Math.cos(angle);
    const isFullCircle = slot.isGolden;
    const cosHalfArc = Math.cos((135 * Math.PI) / 180 / 2);

    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - player.x;
      const dz = e.z - player.z;
      const dist = Math.hypot(dx, dz);
      if (dist > range + e.radius) continue;

      if (!isFullCircle && dist > 0.05) {
        const dot = (dx / dist) * dirX + (dz / dist) * dirZ;
        if (dot < cosHalfArc) continue;
      }

      this.applySkillDamage(e, damage, 'fire', player, enemies, callbacks, damageEnemyFn);
      // 黄金终阶灼烧伤害翻倍
      e.burnTimer = Math.max(e.burnTimer, slot.isGolden ? 4.0 : 3.0);
      e.burnDps = Math.max(e.burnDps, damage * (slot.isGolden ? 0.45 : 0.25));
    }

    callbacks.onSpawnFx('flame_slash', {
      x: player.x,
      z: player.z,
      angle,
      dirX,
      dirZ,
      radius: range,
      color: slot.isGolden ? '#facc15' : cfg.color,
      isGolden: slot.isGolden ? 1 : 0,
    });
  }

  private castThunderShuriken(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
  ): void {
    const cfg = SKILLS.thunder_shuriken;
    const targets = this.findNearestEnemies(player.x, player.z, enemies, cfg.range, 5);
    const count = slot.isGolden ? 5 : 2 + Math.floor(slot.level / 2);
    const chainCount = slot.isGolden ? 4 : 1 + Math.floor(slot.level / 2);

    for (let i = 0; i < count; i++) {
      const target = targets[i % Math.max(1, targets.length)];
      let baseAngle = player.facing + (i - (count - 1) / 2) * 0.18;
      if (target) {
        baseAngle = Math.atan2(target.x - player.x, target.z - player.z);
        if (targets.length === 1 && count > 1) {
          baseAngle += (i - (count - 1) / 2) * 0.16;
        }
      }
      const speed = 22;
      this.projectiles.push({
        id: this.nextProjId++,
        kind: 'thunder',
        element: 'lightning',
        x: player.x,
        z: player.z,
        vx: Math.sin(baseAngle) * speed,
        vz: Math.cos(baseAngle) * speed,
        speed,
        damage,
        radius: 0.65,
        life: 0.75,
        pierceLeft: slot.isGolden ? 2 : 0,
        chainLeft: chainCount,
        isGolden: slot.isGolden,
        extraCrit: 0,
        critMult: 1.65,
        hitEnemyIds: new Set(),
        color: slot.isGolden ? '#fde047' : cfg.color,
      });
    }

    callbacks.onSpawnFx('thunder_shuriken', {
      x: player.x,
      z: player.z,
      count,
      color: slot.isGolden ? '#fde047' : cfg.color,
      isGolden: slot.isGolden ? 1 : 0,
    });
  }

  private castFrostShuriken(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
  ): void {
    const cfg = SKILLS.frost_shuriken;
    const nearest = this.findNearestEnemy(player.x, player.z, enemies, cfg.range);
    const centerAngle = nearest
      ? Math.atan2(nearest.x - player.x, nearest.z - player.z)
      : player.facing;
    const count = slot.isGolden ? 7 : 3 + Math.floor((slot.level - 1) / 1);
    const spreadStep = slot.isGolden ? 0.2 : 0.18;

    for (let i = 0; i < count; i++) {
      const angle = centerAngle + (i - (count - 1) / 2) * spreadStep;
      const speed = 18.5;
      this.projectiles.push({
        id: this.nextProjId++,
        kind: 'frost',
        element: 'ice',
        x: player.x,
        z: player.z,
        vx: Math.sin(angle) * speed,
        vz: Math.cos(angle) * speed,
        speed,
        damage,
        radius: 0.6,
        life: 0.78,
        pierceLeft: slot.isGolden ? 2 : 1,
        chainLeft: 0,
        isGolden: slot.isGolden,
        extraCrit: 0,
        critMult: 1.65,
        hitEnemyIds: new Set(),
        color: slot.isGolden ? '#7dd3fc' : cfg.color,
      });
    }

    callbacks.onSpawnFx('frost_shuriken', {
      x: player.x,
      z: player.z,
      angle: centerAngle,
      count,
      color: slot.isGolden ? '#7dd3fc' : cfg.color,
      isGolden: slot.isGolden ? 1 : 0,
    });
  }

  private castEarthHammer(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const cfg = SKILLS.earth_hammer;
    const coleReach = this.ninjaId === 'cole' ? 1.15 : 1.0;
    const radius =
      cfg.range *
      (1 + (slot.level - 1) * 0.08) *
      (slot.isGolden ? 1.45 : 1.0) *
      coleReach;

    this.executeEarthShockwave(
      player.x,
      player.z,
      radius,
      damage,
      slot.isGolden,
      false,
      player,
      enemies,
      callbacks,
      damageEnemyFn,
    );

    if (slot.isGolden) {
      // 黄金终阶：连续两段黄金震地冲击
      this.delayedWaves.push({
        delay: 0.28,
        x: player.x,
        z: player.z,
        radius: radius * 1.12,
        damage: damage * 0.85,
        isGolden: true,
      });
    }
  }

  private executeEarthShockwave(
    x: number,
    z: number,
    radius: number,
    damage: number,
    isGolden: boolean,
    stunMinions: boolean,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const pushBase = this.ninjaId === 'cole' ? 2.6 : 1.9;
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - x;
      const dz = e.z - z;
      const d2 = dx * dx + dz * dz;
      const reach = radius + e.radius;
      if (d2 <= reach * reach) {
        this.applySkillDamage(e, damage, 'earth', player, enemies, callbacks, damageEnemyFn);
        if (!e.isBoss) {
          if (d2 > 0.001) {
            const dist = Math.sqrt(d2);
            e.x += (dx / dist) * pushBase;
            e.z += (dz / dist) * pushBase;
          }
          if (isGolden || stunMinions) {
            e.stateTimer = Math.max(e.stateTimer, 0.9);
          }
        }
      }
    }

    callbacks.onScreenShake(isGolden ? 0.25 : 0.16);
    callbacks.onSpawnFx('earth_quake', {
      x,
      z,
      radius,
      color: isGolden ? '#facc15' : SKILLS.earth_hammer.color,
      isGolden: isGolden ? 1 : 0,
    });
  }

  private castGreenOrbPulse(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
  ): void {
    const orbCount = slot.isGolden ? 5 : 2 + Math.floor(slot.level / 2);
    const orbitRadius = slot.isGolden ? 3.5 : 2.9;
    const boltsToFire = slot.isGolden ? orbCount : Math.min(2, orbCount);
    const targets = this.findNearestEnemies(player.x, player.z, enemies, 13.5, boltsToFire);

    for (let i = 0; i < boltsToFire; i++) {
      const target = targets[i % Math.max(1, targets.length)];
      if (!target) break;
      const orbAngle = this.orbitAngle + (i * Math.PI * 2) / orbCount;
      const ox = player.x + Math.cos(orbAngle) * orbitRadius;
      const oz = player.z + Math.sin(orbAngle) * orbitRadius;
      const dirAngle = Math.atan2(target.x - ox, target.z - oz);
      const speed = 16.5;

      this.projectiles.push({
        id: this.nextProjId++,
        kind: 'energy_bolt',
        element: 'energy',
        x: ox,
        z: oz,
        vx: Math.sin(dirAngle) * speed,
        vz: Math.cos(dirAngle) * speed,
        speed,
        damage: damage * 0.75,
        radius: 0.55,
        life: 1.0,
        pierceLeft: slot.isGolden ? 1 : 0,
        chainLeft: 0,
        isGolden: slot.isGolden,
        extraCrit: 0,
        critMult: 1.65,
        hitEnemyIds: new Set(),
        targetEnemyId: target.id,
        color: slot.isGolden ? '#facc15' : SKILLS.green_orb.color,
      });
    }
  }

  private updateGreenOrbs(
    dt: number,
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const orbCount = slot.isGolden ? 5 : 2 + Math.floor(slot.level / 2);
    const orbitRadius = slot.isGolden ? 3.5 : 2.9;
    const angularSpeed = slot.isGolden ? 4.6 : 3.4;
    this.orbitAngle = (this.orbitAngle + angularSpeed * dt) % (Math.PI * 2);

    // 清理单怪受击冷却
    for (const [eid, t] of this.orbHitCooldowns.entries()) {
      const nt = t - dt;
      if (nt <= 0) {
        this.orbHitCooldowns.delete(eid);
      } else {
        this.orbHitCooldowns.set(eid, nt);
      }
    }

    const lvMult = 1 + (slot.level - 1) * 0.24 + (slot.isGolden ? 0.45 : 0);
    const orbDamage =
      SKILLS.green_orb.baseDamage *
      0.72 *
      lvMult *
      this.getElementalMult(player, 'energy');

    this.fxPulseTimer -= dt;
    const emitFx = this.fxPulseTimer <= 0;
    if (emitFx) {
      this.fxPulseTimer = 0.08;
    }

    for (let i = 0; i < orbCount; i++) {
      const a = this.orbitAngle + (i * Math.PI * 2) / orbCount;
      const ox = player.x + Math.cos(a) * orbitRadius;
      const oz = player.z + Math.sin(a) * orbitRadius;

      if (emitFx) {
        callbacks.onSpawnFx('green_orb', {
          x: ox,
          z: oz,
          radius: slot.isGolden ? 0.55 : 0.42,
          color: slot.isGolden ? '#facc15' : SKILLS.green_orb.color,
          isGolden: slot.isGolden ? 1 : 0,
        });
      }

      const hitRadius = slot.isGolden ? 1.1 : 0.9;
      for (const e of enemies) {
        if (e.hp <= 0) continue;
        if ((this.orbHitCooldowns.get(e.id) ?? 0) > 0) continue;
        const dx = e.x - ox;
        const dz = e.z - oz;
        const r = hitRadius + e.radius;
        if (dx * dx + dz * dz <= r * r) {
          this.orbHitCooldowns.set(e.id, 0.35);
          this.applySkillDamage(
            e,
            orbDamage,
            'energy',
            player,
            enemies,
            callbacks,
            damageEnemyFn,
          );
        }
      }
    }
  }

  private castCycloneChain(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const cfg = SKILLS.cyclone_chain;
    const radius =
      cfg.range * (1 + (slot.level - 1) * 0.09) * (slot.isGolden ? 1.38 : 1.0);
    const pullStrength = slot.isGolden ? 2.4 : 1.25;

    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = player.x - e.x;
      const dz = player.z - e.z;
      const dist = Math.hypot(dx, dz);
      if (dist > radius + e.radius) continue;

      if (!e.isBoss && dist > 1.6) {
        const pull = Math.min(pullStrength, dist - 1.3);
        e.x += (dx / dist) * pull;
        e.z += (dz / dist) * pull;
      }

      this.applySkillDamage(e, damage, 'wind', player, enemies, callbacks, damageEnemyFn);
      if (slot.isGolden && e.hp > 0) {
        // 黄金终阶：旋风聚怪后二段轻切割
        this.applySkillDamage(
          e,
          damage * 0.55,
          'wind',
          player,
          enemies,
          callbacks,
          damageEnemyFn,
        );
      }
    }

    callbacks.onSpawnFx('cyclone_chain', {
      x: player.x,
      z: player.z,
      radius,
      color: slot.isGolden ? '#facc15' : cfg.color,
      isGolden: slot.isGolden ? 1 : 0,
    });
  }

  private castWaterShield(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const cfg = SKILLS.water_shield;
    const regenStacks = player.mods.shield_regen ?? 0;
    const baseCap = (slot.isGolden ? 120 : 40 + slot.level * 14) + regenStacks * 25;
    player.maxShield = Math.max(player.maxShield, baseCap);
    const restore = slot.isGolden ? 60 : 16 + slot.level * 6;
    player.shield = Math.min(player.maxShield, player.shield + restore);

    const radius = cfg.range * (1 + (slot.level - 1) * 0.08) * (slot.isGolden ? 1.4 : 1.0);
    const pushDist = slot.isGolden ? 3.2 : 2.1;

    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - player.x;
      const dz = e.z - player.z;
      const d2 = dx * dx + dz * dz;
      const reach = radius + e.radius;
      if (d2 <= reach * reach) {
        this.applySkillDamage(e, damage, 'water', player, enemies, callbacks, damageEnemyFn);
        if (!e.isBoss && d2 > 0.001) {
          const dist = Math.sqrt(d2);
          e.x += (dx / dist) * pushDist;
          e.z += (dz / dist) * pushDist;
        }
      }
    }

    // 若已激活“蓄浪反击”连携，水盾脉冲也可借护盾共鸣激发反击波
    if (this.synergySystem.isSynergyActive('tide_counter')) {
      this.synergySystem.triggerDirectSynergy(
        'tide_counter',
        player.x,
        player.z,
        player,
        enemies,
        (e, d, elem, isSyn) => damageEnemyFn(e, d, elem, false, isSyn),
        callbacks,
      );
    }

    callbacks.onSpawnFx('water_wave', {
      x: player.x,
      z: player.z,
      radius,
      color: slot.isGolden ? '#facc15' : cfg.color,
      isGolden: slot.isGolden ? 1 : 0,
    });
  }

  private castGoldKunai(
    slot: SkillSlotState,
    player: PlayerState,
    enemies: EnemyState[],
    damage: number,
    callbacks: CombatCallbacks,
  ): void {
    const cfg = SKILLS.gold_kunai;
    const count = slot.isGolden ? 5 : 2 + Math.floor(slot.level / 2);
    const targets = this.findHighThreatEnemies(player.x, player.z, enemies, cfg.range, count);
    const extraCrit = slot.isGolden ? 0.25 : 0.15;

    for (let i = 0; i < count; i++) {
      const target = targets[i % Math.max(1, targets.length)];
      let angle = player.facing + (i - (count - 1) / 2) * 0.14;
      if (target) {
        angle = Math.atan2(target.x - player.x, target.z - player.z);
        if (targets.length === 1 && count > 1) {
          angle += (i - (count - 1) / 2) * 0.1;
        }
      }
      const speed = 25;
      this.projectiles.push({
        id: this.nextProjId++,
        kind: 'gold',
        element: 'gold',
        x: player.x,
        z: player.z,
        vx: Math.sin(angle) * speed,
        vz: Math.cos(angle) * speed,
        speed,
        damage,
        radius: 0.55,
        life: 0.72,
        pierceLeft: slot.isGolden ? 1 : 0,
        chainLeft: 0,
        isGolden: slot.isGolden,
        extraCrit,
        critMult: 2.0,
        hitEnemyIds: new Set(),
        color: cfg.color,
      });
    }

    callbacks.onSpawnFx('gold_kunai', {
      x: player.x,
      z: player.z,
      count,
      color: cfg.color,
      isGolden: slot.isGolden ? 1 : 0,
    });
  }

  private updateProjectiles(
    dt: number,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.life -= dt;
      if (proj.life <= 0) {
        this.projectiles.splice(i, 1);
        continue;
      }

      // 绿能追踪光矢微调导引方向
      if (proj.kind === 'energy_bolt' && proj.targetEnemyId !== undefined) {
        const target = enemies.find((e) => e.id === proj.targetEnemyId && e.hp > 0);
        if (target) {
          const dx = target.x - proj.x;
          const dz = target.z - proj.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.1) {
            proj.vx = (dx / dist) * proj.speed;
            proj.vz = (dz / dist) * proj.speed;
          }
        }
      }

      const prevX = proj.x;
      const prevZ = proj.z;
      proj.x += proj.vx * dt;
      proj.z += proj.vz * dt;

      let removeProj = false;
      for (const e of enemies) {
        if (e.hp <= 0 || proj.hitEnemyIds.has(e.id)) continue;
        const dx = e.x - proj.x;
        const dz = e.z - proj.z;
        const hitR = proj.radius + e.radius;
        if (dx * dx + dz * dz <= hitR * hitR) {
          proj.hitEnemyIds.add(e.id);
          this.applySkillDamage(
            e,
            proj.damage,
            proj.element,
            player,
            enemies,
            callbacks,
            damageEnemyFn,
            proj.extraCrit,
            proj.critMult,
          );

          // 投射物特殊命中效果
          if (proj.kind === 'frost' && proj.isGolden) {
            // 黄金终阶碎冰范围溅射
            this.splashDamage(
              e.x,
              e.z,
              2.6,
              proj.damage * 0.5,
              'ice',
              e,
              player,
              enemies,
              callbacks,
              damageEnemyFn,
            );
            callbacks.onSpawnFx('frost_ring', {
              x: e.x,
              z: e.z,
              radius: 2.6,
              color: proj.color,
            });
          } else if (proj.kind === 'thunder' && proj.isGolden) {
            // 黄金终阶连锁天雷劈落
            this.splashDamage(
              e.x,
              e.z,
              2.4,
              proj.damage * 0.55,
              'lightning',
              e,
              player,
              enemies,
              callbacks,
              damageEnemyFn,
            );
            callbacks.onSpawnFx('thunder_bolt', {
              x: prevX,
              z: prevZ,
              targetX: e.x,
              targetZ: e.z,
              color: proj.color,
            });
          }

          // 弹射逻辑（雷电手里剑）
          if (proj.chainLeft > 0) {
            const nextTarget = this.findNearestEnemyExcluding(
              e.x,
              e.z,
              enemies,
              9.0,
              proj.hitEnemyIds,
            );
            if (nextTarget) {
              proj.chainLeft -= 1;
              const angle = Math.atan2(nextTarget.x - e.x, nextTarget.z - e.z);
              proj.vx = Math.sin(angle) * proj.speed;
              proj.vz = Math.cos(angle) * proj.speed;
              proj.x = e.x;
              proj.z = e.z;
              proj.life = Math.max(proj.life, 0.45);
              callbacks.onSpawnFx('thunder_bolt', {
                x: e.x,
                z: e.z,
                targetX: nextTarget.x,
                targetZ: nextTarget.z,
                color: proj.color,
              });
              continue;
            }
          }

          if (proj.pierceLeft > 0) {
            proj.pierceLeft -= 1;
          } else {
            removeProj = true;
            break;
          }
        }
      }

      if (removeProj) {
        this.projectiles.splice(i, 1);
      }
    }
  }

  private splashDamage(
    cx: number,
    cz: number,
    radius: number,
    damage: number,
    element: ElementType,
    exclude: EnemyState,
    player: PlayerState,
    enemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
  ): void {
    const r2 = radius * radius;
    for (const other of enemies) {
      if (other.hp <= 0 || other === exclude) continue;
      const dx = other.x - cx;
      const dz = other.z - cz;
      if (dx * dx + dz * dz <= r2) {
        this.applySkillDamage(
          other,
          damage,
          element,
          player,
          enemies,
          callbacks,
          damageEnemyFn,
        );
      }
    }
  }

  private applySkillDamage(
    enemy: EnemyState,
    baseDamage: number,
    element: ElementType,
    player: PlayerState,
    allEnemies: EnemyState[],
    callbacks: CombatCallbacks,
    damageEnemyFn: SkillDamageFn,
    extraCrit = 0,
    baseCritMult = 1.65,
  ): void {
    const critChance = Math.min(0.95, player.critChance + extraCrit);
    const isCrit = Math.random() < critChance;
    const critArtStacks = player.mods.crit_art ?? 0;
    const kaiFireCrit = this.ninjaId === 'kai' && element === 'fire' ? 0.15 : 0;
    const critMult = isCrit
      ? baseCritMult + 0.2 * critArtStacks + kaiFireCrit
      : 1.0;

    const finalRaw = baseDamage * critMult;
    damageEnemyFn(enemy, finalRaw, element, isCrit, false);

    // 尝试触发 6 条双元素即时连携
    this.synergySystem.tryTriggerElementReaction(
      enemy,
      element,
      player,
      allEnemies,
      (target, synDmg, synElem, isSyn) =>
        damageEnemyFn(target, synDmg, synElem, false, isSyn),
      callbacks,
    );
  }

  private getElementalMult(player: PlayerState, element: ElementType): number {
    const overloadStacks = player.mods.elem_overload ?? 0;
    const elemBoost = 1 + 0.12 * overloadStacks;
    const kaiFireBoost =
      this.ninjaId === 'kai' && element === 'fire' ? 1.15 : 1.0;
    return player.damageMultiplier * elemBoost * kaiFireBoost;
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

  private findNearestEnemyExcluding(
    x: number,
    z: number,
    enemies: EnemyState[],
    maxRange: number,
    excludedIds: Set<number>,
  ): EnemyState | null {
    let best: EnemyState | null = null;
    let bestD2 = maxRange * maxRange;
    for (const e of enemies) {
      if (e.hp <= 0 || excludedIds.has(e.id)) continue;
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

  private findNearestEnemies(
    x: number,
    z: number,
    enemies: EnemyState[],
    maxRange: number,
    limit: number,
  ): EnemyState[] {
    const maxD2 = maxRange * maxRange;
    const list: Array<{ e: EnemyState; d2: number }> = [];
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - x;
      const dz = e.z - z;
      const d2 = dx * dx + dz * dz;
      if (d2 <= maxD2) {
        list.push({ e, d2 });
      }
    }
    list.sort((a, b) => a.d2 - b.d2);
    return list.slice(0, limit).map((item) => item.e);
  }

  private findHighThreatEnemies(
    x: number,
    z: number,
    enemies: EnemyState[],
    maxRange: number,
    limit: number,
  ): EnemyState[] {
    const maxD2 = maxRange * maxRange;
    const list: Array<{ e: EnemyState; score: number }> = [];
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx = e.x - x;
      const dz = e.z - z;
      const d2 = dx * dx + dz * dz;
      if (d2 <= maxD2) {
        const threat =
          (e.isBoss ? 100000 : e.isElite ? 10000 : 0) + e.hp - Math.sqrt(d2) * 8;
        list.push({ e, score: threat });
      }
    }
    list.sort((a, b) => b.score - a.score);
    return list.slice(0, limit).map((item) => item.e);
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
