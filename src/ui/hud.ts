// ============================================================
// 战斗中 HUD 与 3D 屏幕投影伤害飘字 DOM 池
// ============================================================

import * as THREE from 'three';
import {
  BOSS_MODE_DURATION_SEC,
  COMBO_DECAY_SEC,
  MAX_SKILL_SLOTS,
  NINJAS,
  SKILLS,
  SUPPORTS,
  SYNERGIES,
  WORLD_HALF_SIZE,
  WORLD_SIZE,
  ZONES,
} from '../game/config';
import type {
  DamageNumberEvent,
  FacilityState,
  HudSnapshot,
  PlayerDamageInfo,
  PlayerState,
  SkillSlotState,
  SupportState,
} from '../game/types';

export interface HudCallbacks {
  onToggleMap: () => void;
  onTogglePause: () => void;
  onZoomStep: (delta: number) => void;
  onZoomReset: () => void;
  onUiClick: () => void;
}

interface FloatingNumberSlot {
  el: HTMLDivElement;
  active: boolean;
  worldX: number;
  worldY: number;
  worldZ: number;
  age: number;
  duration: number;
  driftX: number;
  isCrit: boolean;
  isSynergy: boolean;
}

interface SkillSlotDom {
  root: HTMLDivElement;
  cdMask: HTMLDivElement;
  iconEl: HTMLSpanElement;
  lvEl: HTMLSpanElement;
  tooltipEl: HTMLDivElement;
  lastKey: string;
}

const DAMAGE_POOL_SIZE = 48;

function formatTimer(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class GameHudView {
  private readonly hudRoot: HTMLDivElement;
  private readonly dmgLayer: HTMLDivElement;
  private readonly callbacks: HudCallbacks;

  // 左上角元素引用
  private avatarEl!: HTMLDivElement;
  private ninjaNameEl!: HTMLSpanElement;
  private lvEl!: HTMLSpanElement;
  private xpFillEl!: HTMLDivElement;
  private reviveEl!: HTMLSpanElement;
  private spinBadgeEl!: HTMLSpanElement;
  private spinFillEl!: HTMLDivElement;

  // 底部居中纯红主血条 & 受击/残血反馈层
  private centerHpWrapEl!: HTMLDivElement;
  private shieldTrackEl!: HTMLDivElement;
  private shieldFillEl!: HTMLDivElement;
  private hpFillEl!: HTMLDivElement;
  private hpTextEl!: HTMLSpanElement;
  private lowHpTagEl!: HTMLSpanElement;
  private damageFlashEl!: HTMLDivElement;
  private lowHpVignetteEl!: HTMLDivElement;
  private hitFlashTimeoutId: number | null = null;

  // 角色头顶贴身微型红血条
  private worldHpEl!: HTMLDivElement;
  private worldShieldTrackEl!: HTMLDivElement;
  private worldShieldFillEl!: HTMLDivElement;
  private worldHpFillEl!: HTMLDivElement;

  // 右上角元素引用 & 实时小地图 & 缩放控件
  private zoneEl!: HTMLSpanElement;
  private timerEl!: HTMLSpanElement;
  private killsEl!: HTMLSpanElement;
  private studsEl!: HTMLSpanElement;
  private minimapCanvas!: HTMLCanvasElement;
  private minimapCtx: CanvasRenderingContext2D | null = null;
  private zoomResetBtn!: HTMLButtonElement;

  // 顶部居中 Boss、节奏胶囊与横幅
  private pacingBadgeEl!: HTMLDivElement;
  private frenzyBadgeEl!: HTMLDivElement;
  private bannerEl!: HTMLDivElement;
  private bossBoxEl!: HTMLDivElement;
  private bossNameEl!: HTMLSpanElement;
  private bossPhaseEl!: HTMLSpanElement;
  private bossFillEl!: HTMLDivElement;
  private bossHpTextEl!: HTMLSpanElement;
  private dodgePromptEl!: HTMLDivElement;
  private dodgeTitleEl!: HTMLDivElement;
  private dodgeHintEl!: HTMLSpanElement;
  private dodgeFillEl!: HTMLDivElement;
  private dodgeVignetteEl!: HTMLDivElement;
  private transformBannerEl!: HTMLDivElement;
  private transformBadgeEl!: HTMLDivElement;
  private transformTitleEl!: HTMLDivElement;
  private transformSubEl!: HTMLDivElement;
  private transformFillEl!: HTMLDivElement;

  // 左下角技能与连携
  private synergyStripEl!: HTMLDivElement;
  private lastSynergyKey = '';
  private skillSlots: SkillSlotDom[] = [];
  private supportSlotEl!: HTMLDivElement;
  private supportIconEl!: HTMLSpanElement;
  private supportCdEl!: HTMLDivElement;
  private supportLvEl!: HTMLSpanElement;
  private supportTooltipEl!: HTMLDivElement;
  private lastSupportKey = '';
  private dashHintEl!: HTMLSpanElement;
  private interactHintEl!: HTMLSpanElement;

  // 右下角连击与设施方位指引
  private comboBoxEl!: HTMLDivElement;
  private comboNumEl!: HTMLDivElement;
  private comboDecayFillEl!: HTMLDivElement;
  private facGuideBoxEl!: HTMLDivElement;
  private facArrowEl!: HTMLDivElement;
  private facNameEl!: HTMLDivElement;
  private facMetaEl!: HTMLDivElement;

  // 伤害飘字对象池
  private readonly dmgPool: FloatingNumberSlot[] = [];
  private readonly projVec = new THREE.Vector3();

  constructor(parent: HTMLElement, callbacks: HudCallbacks) {
    this.callbacks = callbacks;

    this.dmgLayer = document.createElement('div');
    this.dmgLayer.className = 'damage-numbers-layer hidden';
    parent.appendChild(this.dmgLayer);

    this.hudRoot = document.createElement('div');
    this.hudRoot.className = 'hud-layer hidden';
    parent.appendChild(this.hudRoot);

    this.buildDom();
    this.initDamagePool();
  }

  public setVisible(visible: boolean): void {
    this.hudRoot.classList.toggle('hidden', !visible);
    this.dmgLayer.classList.toggle('hidden', !visible);
    if (!visible) {
      this.lowHpVignetteEl.classList.add('hidden');
      this.dodgeVignetteEl.classList.add('hidden');
      this.dodgePromptEl.classList.add('hidden');
      this.transformBannerEl.classList.add('hidden');
      this.damageFlashEl.classList.remove('is-hp-hit', 'is-shield-hit', 'is-perfect-dodge');
      this.worldHpEl.classList.add('hidden');
    }
  }

  /** 触发受击屏幕边缘闪光反馈 */
  public triggerHitFeedback(info: PlayerDamageInfo): void {
    this.damageFlashEl.classList.remove('is-hp-hit', 'is-shield-hit', 'is-perfect-dodge');
    // 强制触发回流重播脉冲动画
    void this.damageFlashEl.offsetWidth;
    if (info.hpLost > 0) {
      this.damageFlashEl.classList.add('is-hp-hit');
    } else if (info.shieldLost > 0) {
      this.damageFlashEl.classList.add('is-shield-hit');
    }

    if (this.hitFlashTimeoutId !== null) {
      window.clearTimeout(this.hitFlashTimeoutId);
    }
    this.hitFlashTimeoutId = window.setTimeout(() => {
      this.damageFlashEl.classList.remove('is-hp-hit', 'is-shield-hit', 'is-perfect-dodge');
      this.hitFlashTimeoutId = null;
    }, 340);
  }

  /** 触发极限闪避正向金青闪光反馈 */
  public triggerPerfectDodgeFeedback(): void {
    this.damageFlashEl.classList.remove('is-hp-hit', 'is-shield-hit', 'is-perfect-dodge');
    void this.damageFlashEl.offsetWidth;
    this.damageFlashEl.classList.add('is-perfect-dodge');

    if (this.hitFlashTimeoutId !== null) {
      window.clearTimeout(this.hitFlashTimeoutId);
    }
    this.hitFlashTimeoutId = window.setTimeout(() => {
      this.damageFlashEl.classList.remove('is-hp-hit', 'is-shield-hit', 'is-perfect-dodge');
      this.hitFlashTimeoutId = null;
    }, 380);
  }

  /** 更新角色头顶 3D 投影微型红血条 */
  public updateWorldPlayerHp(
    player: PlayerState,
    camera: THREE.Camera,
    width: number,
    height: number
  ): void {
    if (player.hp <= 0) {
      this.worldHpEl.classList.add('hidden');
      return;
    }
    this.projVec.set(player.x, 2.75, player.z);
    this.projVec.project(camera);
    if (this.projVec.z > 1) {
      this.worldHpEl.classList.add('hidden');
      return;
    }

    const sx = (this.projVec.x * 0.5 + 0.5) * width;
    const sy = (-this.projVec.y * 0.5 + 0.5) * height;
    const hpPct = player.maxHp > 0 ? Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100)) : 0;
    const hasShield = player.maxShield > 0 && player.shield > 0;
    const shPct = hasShield ? Math.min(100, (player.shield / player.maxShield) * 100) : 0;

    this.worldHpEl.classList.remove('hidden');
    this.worldHpEl.classList.toggle('is-low-hp', hpPct <= 30);
    this.worldHpEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
    this.worldHpFillEl.style.width = `${hpPct.toFixed(1)}%`;
    this.worldShieldTrackEl.classList.toggle('hidden', !hasShield);
    if (hasShield) {
      this.worldShieldFillEl.style.width = `${shPct.toFixed(1)}%`;
    }
  }

  public update(snapshot: HudSnapshot): void {
    const { player } = snapshot;
    const ninjaCfg = NINJAS[snapshot.ninjaId];

    // 1. 左上角玩家面板（聚焦等级、经验、复活契约、Q 旋风充能）
    this.avatarEl.style.background = ninjaCfg.color;
    this.avatarEl.style.borderColor = ninjaCfg.accentColor;
    this.avatarEl.textContent = ninjaCfg.name.slice(0, 1);
    this.ninjaNameEl.textContent = ninjaCfg.name;
    this.lvEl.textContent = `LV.${player.level}`;

    this.reviveEl.textContent = player.revivesLeft > 0 ? `契约×${player.revivesLeft}` : '';

    const xpPct = player.xpToNext > 0 ? Math.min(100, (player.xp / player.xpToNext) * 100) : 0;
    this.xpFillEl.style.width = `${xpPct.toFixed(1)}%`;

    // 底部居中醒目纯红主血条 & 残血脉冲暗角
    const hasShield = player.maxShield > 0 || player.shield > 0;
    this.shieldTrackEl.classList.toggle('hidden', !hasShield);
    if (hasShield) {
      const shPct = player.maxShield > 0 ? Math.min(100, (player.shield / player.maxShield) * 100) : 0;
      this.shieldFillEl.style.width = `${shPct.toFixed(1)}%`;
    }

    const hpPct = player.maxHp > 0 ? Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100)) : 0;
    this.hpFillEl.style.width = `${hpPct.toFixed(1)}%`;
    this.hpTextEl.textContent =
      player.shield > 0
        ? `HP ${Math.ceil(player.hp)} / ${Math.ceil(player.maxHp)} (+${Math.ceil(player.shield)} 护盾)`
        : `HP ${Math.ceil(player.hp)} / ${Math.ceil(player.maxHp)}`;

    const isLowHp = snapshot.isLowHp && snapshot.phase === 'playing';
    this.centerHpWrapEl.classList.toggle('is-low-hp', snapshot.isLowHp);
    this.lowHpTagEl.classList.toggle('hidden', !snapshot.isLowHp);
    this.lowHpVignetteEl.classList.toggle('hidden', !isLowHp);

    if (player.spinjitzuActiveTimer > 0) {
      this.spinBadgeEl.textContent = `Q 旋风 ${player.spinjitzuActiveTimer.toFixed(1)}s`;
      this.spinBadgeEl.classList.add('is-ready');
      const activePct =
        player.spinjitzuMaxTimer > 0
          ? (player.spinjitzuActiveTimer / player.spinjitzuMaxTimer) * 100
          : 0;
      this.spinFillEl.style.width = `${Math.max(0, Math.min(100, activePct)).toFixed(1)}%`;
    } else if (player.spinjitzuCharge >= 100) {
      this.spinBadgeEl.textContent = 'Q 旋风就绪';
      this.spinBadgeEl.classList.add('is-ready');
      this.spinFillEl.style.width = '100%';
    } else {
      this.spinBadgeEl.textContent = `Q 充能 ${Math.floor(player.spinjitzuCharge)}%`;
      this.spinBadgeEl.classList.remove('is-ready');
      this.spinFillEl.style.width = `${Math.max(0, Math.min(100, player.spinjitzuCharge)).toFixed(1)}%`;
    }

    // 2. 右上角街区、计分板、视野缩放 & 实时小地图
    this.zoneEl.textContent = snapshot.zone.name;
    this.zoneEl.style.borderColor = snapshot.zone.themeColor;
    this.timerEl.textContent =
      snapshot.mode === 'boss_10m'
        ? `${formatTimer(snapshot.elapsedSec)} / ${formatTimer(BOSS_MODE_DURATION_SEC)}`
        : `${formatTimer(snapshot.elapsedSec)} · 无尽`;
    this.killsEl.textContent = `💀 ${snapshot.kills}`;
    this.studsEl.textContent = `${snapshot.studsThisRun}`;
    this.zoomResetBtn.textContent = `${snapshot.cameraZoom.toFixed(2).replace(/\.?0+$/, '')}x`;
    this.renderMinimap(snapshot);

    // 3. 顶部居中节奏胶囊、黄金狂热、横幅与 Boss 血条
    if (snapshot.pacing) {
      this.pacingBadgeEl.classList.remove('hidden');
      this.pacingBadgeEl.textContent = `${snapshot.pacing.label} · ${Math.ceil(snapshot.pacing.timeLeftSec)}s`;
      this.pacingBadgeEl.style.borderColor = snapshot.pacing.color;
      this.pacingBadgeEl.style.color = snapshot.pacing.color;
    } else {
      this.pacingBadgeEl.classList.add('hidden');
    }

    if (snapshot.frenzyTimer > 0) {
      this.frenzyBadgeEl.classList.remove('hidden');
      this.frenzyBadgeEl.textContent = `⚡ 黄金狂热 · 冷却减半 ${snapshot.frenzyTimer.toFixed(1)}s`;
    } else {
      this.frenzyBadgeEl.classList.add('hidden');
    }

    if (snapshot.bannerText) {
      this.bannerEl.classList.remove('hidden');
      this.bannerEl.textContent = snapshot.bannerText;
      this.bannerEl.style.borderColor = snapshot.bannerColor || '#fbbf24';
    } else {
      this.bannerEl.classList.add('hidden');
    }

    if (snapshot.boss) {
      this.bossBoxEl.classList.remove('hidden');
      this.bossNameEl.textContent = `${snapshot.boss.name} · ${snapshot.boss.title}`;
      this.bossPhaseEl.textContent = snapshot.boss.phaseText || 'Boss 激战中';
      const bossPct =
        snapshot.boss.maxHp > 0
          ? Math.max(0, Math.min(100, (snapshot.boss.hp / snapshot.boss.maxHp) * 100))
          : 0;
      this.bossFillEl.style.width = `${bossPct.toFixed(2)}%`;
      this.bossHpTextEl.textContent = `${Math.ceil(snapshot.boss.hp).toLocaleString()} / ${Math.ceil(
        snapshot.boss.maxHp
      ).toLocaleString()} (${Math.ceil(bossPct)}%)`;
    } else {
      this.bossBoxEl.classList.add('hidden');
    }

    if (snapshot.dodgePrompt) {
      const dp = snapshot.dodgePrompt;
      this.dodgePromptEl.classList.remove('hidden');
      this.dodgeVignetteEl.classList.remove('hidden');
      this.dodgeTitleEl.textContent = dp.title;
      this.dodgeHintEl.textContent = `${dp.keyHint} (${dp.timeLeftSec.toFixed(2)}s)`;
      const pct = dp.maxSec > 0 ? Math.max(0, Math.min(100, (dp.timeLeftSec / dp.maxSec) * 100)) : 0;
      this.dodgeFillEl.style.width = `${pct.toFixed(1)}%`;
    } else {
      this.dodgePromptEl.classList.add('hidden');
      this.dodgeVignetteEl.classList.add('hidden');
    }

    if (snapshot.bossTransform) {
      const bt = snapshot.bossTransform;
      this.transformBannerEl.classList.remove('hidden');
      this.transformBannerEl.style.borderColor = bt.accentColor;
      this.transformBadgeEl.textContent = `⚡ ${bt.bossName} · 形态变换时停（双方无敌）`;
      this.transformBadgeEl.style.color = bt.accentColor;
      this.transformTitleEl.textContent = bt.formTitle;
      this.transformSubEl.textContent = bt.subtitle;
      this.transformFillEl.style.background = bt.accentColor;
      this.transformFillEl.style.width = `${Math.max(0, Math.min(100, bt.progress01 * 100)).toFixed(1)}%`;
    } else {
      this.transformBannerEl.classList.add('hidden');
    }

    // 4. 左下角技能、第 5 格援护与连携徽章
    this.updateSynergyStrip(snapshot);
    this.updateSkillSlots(snapshot.skills);
    this.updateSupportSlot(snapshot.support);

    if (player.dashCooldown > 0.05) {
      this.dashHintEl.textContent = `[Space] 瞬步 ${player.dashCooldown.toFixed(1)}s`;
      this.dashHintEl.classList.remove('is-highlight');
    } else {
      this.dashHintEl.textContent = '[Space] 瞬步就绪';
      this.dashHintEl.classList.remove('is-highlight');
    }

    if (snapshot.nearbyFacility) {
      this.interactHintEl.classList.remove('hidden');
      this.interactHintEl.classList.add('is-highlight');
      this.interactHintEl.textContent = `[E] 激活 ${snapshot.nearbyFacility.name}`;
    } else {
      this.interactHintEl.classList.add('hidden');
    }

    // 5. 右下角连击数与附近未完成设施方位箭头
    if (snapshot.combo >= 2) {
      this.comboBoxEl.classList.remove('hidden');
      this.comboNumEl.textContent = `${snapshot.combo}`;
      const decayPct = Math.max(0, Math.min(100, (snapshot.comboTimer / COMBO_DECAY_SEC) * 100));
      this.comboDecayFillEl.style.width = `${decayPct.toFixed(1)}%`;
    } else {
      this.comboBoxEl.classList.add('hidden');
    }

    this.updateFacilityGuide(snapshot.player.x, snapshot.player.z, snapshot.facilities);
  }

  /** 生成一个 3D 世界坐标飘字 */
  public spawnDamageNumber(
    evt: DamageNumberEvent,
    camera: THREE.Camera,
    width: number,
    height: number
  ): void {
    let slot = this.dmgPool.find((item) => !item.active);
    if (!slot) {
      // 复用最早快结束的节点
      slot = this.dmgPool.reduce((oldest, cur) => (cur.age > oldest.age ? cur : oldest), this.dmgPool[0]);
    }
    if (!slot) return;

    slot.active = true;
    slot.worldX = evt.worldX;
    slot.worldY = evt.worldY;
    slot.worldZ = evt.worldZ;
    slot.age = 0;
    slot.duration = evt.isSynergy ? 1.05 : evt.isCrit ? 0.85 : 0.68;
    slot.driftX = (Math.random() - 0.5) * 24;
    slot.isCrit = Boolean(evt.isCrit);
    slot.isSynergy = Boolean(evt.isSynergy);

    const amountStr = Math.max(1, Math.round(evt.amount)).toString();
    slot.el.textContent = evt.label ? `${evt.label} ${amountStr}` : evt.isCrit ? `${amountStr}!` : amountStr;
    slot.el.style.color = evt.color;
    slot.el.classList.toggle('is-crit', slot.isCrit);
    slot.el.classList.toggle('is-synergy', slot.isSynergy);
    slot.el.classList.remove('hidden');

    this.positionDamageSlot(slot, camera, width, height);
  }

  /** 每帧刷新飘字世界坐标投影与淡出动画 */
  public updateDamageNumbers(
    dt: number,
    camera: THREE.Camera,
    width: number,
    height: number
  ): void {
    for (let i = 0; i < this.dmgPool.length; i++) {
      const slot = this.dmgPool[i];
      if (!slot.active) continue;
      slot.age += dt;
      if (slot.age >= slot.duration) {
        slot.active = false;
        slot.el.classList.add('hidden');
        continue;
      }
      this.positionDamageSlot(slot, camera, width, height);
    }
  }

  public clearDamageNumbers(): void {
    for (let i = 0; i < this.dmgPool.length; i++) {
      const slot = this.dmgPool[i];
      slot.active = false;
      slot.el.classList.add('hidden');
    }
  }

  public dispose(): void {
    if (this.hitFlashTimeoutId !== null) {
      window.clearTimeout(this.hitFlashTimeoutId);
      this.hitFlashTimeoutId = null;
    }
    this.hudRoot.remove();
    this.dmgLayer.remove();
  }

  // ------------------------------------------------------------
  // 内部构建与局部增量刷新
  // ------------------------------------------------------------

  private buildDom(): void {
    this.hudRoot.innerHTML = `
      <!-- 全屏受击红闪 & 残血脉动暗角 & 必闪避预警晕影 -->
      <div class="hud-damage-flash" data-hud="damage-flash"></div>
      <div class="hud-low-hp-vignette hidden" data-hud="low-hp-vignette"></div>
      <div class="hud-dodge-vignette hidden" data-hud="dodge-vignette"></div>

      <!-- 左上角 -->
      <div class="lego-panel hud-top-left">
        <div class="hud-player-row">
          <div class="hud-avatar-mini" data-hud="avatar"></div>
          <div class="hud-bars-col">
            <div class="hud-name-line">
              <span data-hud="ninja-name">凯</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="hud-revive-badges" data-hud="revive"></span>
                <span class="hud-lv-pill" data-hud="lv">LV.1</span>
              </div>
            </div>
            <div class="hud-bar-track is-thin" style="margin-bottom:0;">
              <div class="hud-bar-fill hud-bar-xp" data-hud="xp-fill" style="width:0%"></div>
            </div>
          </div>
        </div>
        <div class="hud-spin-row">
          <span class="hud-spin-badge" data-hud="spin-badge">Q 充能 0%</span>
          <div class="hud-bar-track is-thin" style="flex:1;margin-bottom:0;">
            <div class="hud-bar-fill" data-hud="spin-fill" style="width:0%;background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
          </div>
        </div>
      </div>

      <!-- 右上角：街区、实时小地图与视野缩放 -->
      <div class="hud-top-right-stack">
        <div class="lego-panel hud-top-right">
          <div class="hud-zone-row">
            <span class="hud-zone-pill" data-hud="zone">旋风道场广场</span>
            <button type="button" class="btn-lego hud-icon-btn" data-hud-btn="map" title="打开战术地图 (Tab)">地图 [Tab]</button>
            <button type="button" class="btn-lego hud-icon-btn" data-hud-btn="pause" title="暂停与构筑统计 (Esc)">暂停 [Esc]</button>
          </div>
          <div class="hud-stats-row">
            <span class="hud-timer" data-hud="timer">00:00</span>
            <span data-hud="kills">💀 0</span>
            <span style="display:inline-flex;align-items:center;gap:4px;color:#fde047;">
              <span class="stud-coin-icon" style="width:14px;height:14px;"></span>
              <span data-hud="studs">0</span>
            </span>
          </div>
        </div>

        <div class="lego-panel hud-minimap-box" data-hud-btn="minimap-open" title="实时位置与怪物雷达（点击打开全屏战术地图）">
          <canvas width="156" height="156" data-hud="minimap-canvas"></canvas>
          <span class="hud-minimap-caption">实时雷达 · Tab放大</span>
        </div>

        <div class="lego-panel hud-zoom-bar">
          <span style="font-size:10px;color:var(--text-dim);font-weight:800;">视野</span>
          <button type="button" class="btn-lego hud-zoom-btn" data-hud-btn="zoom-in" title="拉近视野 (+)">＋</button>
          <button type="button" class="btn-lego hud-zoom-btn is-mid" data-hud-btn="zoom-reset" title="点击还原默认视角 (0)">1x</button>
          <button type="button" class="btn-lego hud-zoom-btn" data-hud-btn="zoom-out" title="拉远视野 (-)">－</button>
        </div>
      </div>

      <!-- 顶部居中 -->
      <div class="hud-top-center">
        <div class="hud-pacing-row">
          <div class="hud-pacing-pill hidden" data-hud="pacing-pill"></div>
          <div class="hud-frenzy-pill hidden" data-hud="frenzy-pill"></div>
        </div>
        <div class="hud-banner hidden" data-hud="banner"></div>
        <div class="lego-panel hud-boss-bar-box hidden" data-hud="boss-box">
          <div class="hud-boss-head">
            <span class="hud-boss-name" data-hud="boss-name"></span>
            <span class="hud-boss-phase" data-hud="boss-phase"></span>
          </div>
          <div class="hud-boss-track">
            <div class="hud-boss-fill" data-hud="boss-fill" style="width:100%"></div>
          </div>
          <div style="text-align:right;font-size:11px;color:#fecaca;margin-top:3px;font-weight:700;" data-hud="boss-hp-text"></div>
        </div>
        <div class="lego-panel hud-dodge-prompt hidden" data-hud="dodge-prompt">
          <div class="hud-dodge-head">
            <div class="hud-dodge-title" data-hud="dodge-title"></div>
            <span class="hud-dodge-key" data-hud="dodge-hint"></span>
          </div>
          <div class="hud-dodge-track">
            <div class="hud-dodge-fill" data-hud="dodge-fill" style="width:100%"></div>
          </div>
        </div>
        <div class="lego-panel hud-boss-transform hidden" data-hud="boss-transform">
          <div class="hud-transform-badge" data-hud="transform-badge"></div>
          <div class="hud-transform-title" data-hud="transform-title"></div>
          <div class="hud-transform-sub" data-hud="transform-sub"></div>
          <div class="hud-transform-track">
            <div class="hud-transform-fill" data-hud="transform-fill" style="width:0%"></div>
          </div>
        </div>
      </div>

      <!-- 底部居中：醒目纯红主血条 + 护盾 + 生命垂危提示 -->
      <div class="lego-panel hud-center-hp-wrap" data-hud="center-hp-wrap">
        <div class="hud-center-hp-head">
          <span style="font-size:11px;font-weight:900;color:#fca5a5;letter-spacing:0.5px;">❤ 生命值</span>
          <span class="hud-low-hp-tag hidden" data-hud="low-hp-tag">⚠ 生命垂危</span>
        </div>
        <div class="hud-bar-track is-thin hidden" data-hud="shield-track" style="margin-bottom:4px;">
          <div class="hud-bar-fill hud-bar-shield" data-hud="shield-fill" style="width:0%"></div>
        </div>
        <div class="hud-center-hp-track">
          <div class="hud-bar-fill hud-bar-hp-red" data-hud="hp-fill" style="width:100%"></div>
          <span class="hud-center-hp-text" data-hud="hp-text">HP 120 / 120</span>
        </div>
      </div>

      <!-- 左下角 -->
      <div class="hud-bottom-left">
        <div class="hud-synergy-strip" data-hud="synergies"></div>
        <div class="hud-skills-row" data-hud="skills-row"></div>
        <div class="hud-hints-row">
          <span class="hud-key-pill" data-hud="dash-hint">[Space] 瞬步就绪</span>
          <span class="hud-key-pill hidden" data-hud="interact-hint">[E] 设施互动</span>
        </div>
      </div>

      <!-- 右下角 -->
      <div class="hud-bottom-right">
        <div class="lego-panel hud-combo-box hidden" data-hud="combo-box">
          <div class="hud-combo-num" data-hud="combo-num">0</div>
          <div class="hud-combo-label">COMBO 连击</div>
          <div class="hud-bar-track is-thin" style="margin-top:4px;margin-bottom:0;">
            <div class="hud-bar-fill" data-hud="combo-decay" style="width:100%;background:linear-gradient(90deg,#f97316,#fde047);"></div>
          </div>
        </div>
        <div class="lego-panel hud-facility-guide hidden" data-hud="fac-guide">
          <div class="facility-arrow" data-hud="fac-arrow">→</div>
          <div class="facility-guide-text">
            <div style="font-weight:800;color:#fde68a;" data-hud="fac-name"></div>
            <div style="font-size:11px;color:var(--text-dim);" data-hud="fac-meta"></div>
          </div>
        </div>
      </div>
    `;

    const q = <T extends HTMLElement>(sel: string): T => {
      const el = this.hudRoot.querySelector<T>(sel);
      if (!el) throw new Error(`HUD 元素缺失: ${sel}`);
      return el;
    };

    this.damageFlashEl = q('[data-hud="damage-flash"]');
    this.lowHpVignetteEl = q('[data-hud="low-hp-vignette"]');
    this.dodgeVignetteEl = q('[data-hud="dodge-vignette"]');

    this.avatarEl = q('[data-hud="avatar"]');
    this.ninjaNameEl = q('[data-hud="ninja-name"]');
    this.lvEl = q('[data-hud="lv"]');
    this.xpFillEl = q('[data-hud="xp-fill"]');
    this.reviveEl = q('[data-hud="revive"]');
    this.spinBadgeEl = q('[data-hud="spin-badge"]');
    this.spinFillEl = q('[data-hud="spin-fill"]');

    this.centerHpWrapEl = q('[data-hud="center-hp-wrap"]');
    this.lowHpTagEl = q('[data-hud="low-hp-tag"]');
    this.shieldTrackEl = q('[data-hud="shield-track"]');
    this.shieldFillEl = q('[data-hud="shield-fill"]');
    this.hpFillEl = q('[data-hud="hp-fill"]');
    this.hpTextEl = q('[data-hud="hp-text"]');

    this.zoneEl = q('[data-hud="zone"]');
    this.timerEl = q('[data-hud="timer"]');
    this.killsEl = q('[data-hud="kills"]');
    this.studsEl = q('[data-hud="studs"]');
    this.minimapCanvas = q<HTMLCanvasElement>('[data-hud="minimap-canvas"]');
    this.minimapCtx = this.minimapCanvas.getContext('2d');
    this.zoomResetBtn = q<HTMLButtonElement>('[data-hud-btn="zoom-reset"]');

    // 创建贴身 3D 投影微型血条
    this.worldHpEl = document.createElement('div');
    this.worldHpEl.className = 'hud-world-player-hp hidden';
    this.worldShieldTrackEl = document.createElement('div');
    this.worldShieldTrackEl.className = 'world-hp-shield-track hidden';
    this.worldShieldFillEl = document.createElement('div');
    this.worldShieldFillEl.className = 'world-hp-shield-fill';
    this.worldShieldTrackEl.appendChild(this.worldShieldFillEl);

    const worldHpTrack = document.createElement('div');
    worldHpTrack.className = 'world-hp-track';
    this.worldHpFillEl = document.createElement('div');
    this.worldHpFillEl.className = 'world-hp-fill';
    worldHpTrack.appendChild(this.worldHpFillEl);

    this.worldHpEl.appendChild(this.worldShieldTrackEl);
    this.worldHpEl.appendChild(worldHpTrack);
    this.dmgLayer.appendChild(this.worldHpEl);

    this.pacingBadgeEl = q('[data-hud="pacing-pill"]');
    this.frenzyBadgeEl = q('[data-hud="frenzy-pill"]');
    this.bannerEl = q('[data-hud="banner"]');
    this.bossBoxEl = q('[data-hud="boss-box"]');
    this.bossNameEl = q('[data-hud="boss-name"]');
    this.bossPhaseEl = q('[data-hud="boss-phase"]');
    this.bossFillEl = q('[data-hud="boss-fill"]');
    this.bossHpTextEl = q('[data-hud="boss-hp-text"]');
    this.dodgePromptEl = q('[data-hud="dodge-prompt"]');
    this.dodgeTitleEl = q('[data-hud="dodge-title"]');
    this.dodgeHintEl = q('[data-hud="dodge-hint"]');
    this.dodgeFillEl = q('[data-hud="dodge-fill"]');
    this.transformBannerEl = q('[data-hud="boss-transform"]');
    this.transformBadgeEl = q('[data-hud="transform-badge"]');
    this.transformTitleEl = q('[data-hud="transform-title"]');
    this.transformSubEl = q('[data-hud="transform-sub"]');
    this.transformFillEl = q('[data-hud="transform-fill"]');

    this.synergyStripEl = q('[data-hud="synergies"]');
    const skillsRow = q('[data-hud="skills-row"]');
    this.dashHintEl = q('[data-hud="dash-hint"]');
    this.interactHintEl = q('[data-hud="interact-hint"]');

    this.comboBoxEl = q('[data-hud="combo-box"]');
    this.comboNumEl = q('[data-hud="combo-num"]');
    this.comboDecayFillEl = q('[data-hud="combo-decay"]');
    this.facGuideBoxEl = q('[data-hud="fac-guide"]');
    this.facArrowEl = q('[data-hud="fac-arrow"]');
    this.facNameEl = q('[data-hud="fac-name"]');
    this.facMetaEl = q('[data-hud="fac-meta"]');

    // 创建 4 个常规忍术槽位（复用 DOM，不破坏悬停气泡）
    for (let i = 0; i < MAX_SKILL_SLOTS; i++) {
      const slot = document.createElement('div');
      slot.className = 'skill-slot';
      const cdMask = document.createElement('div');
      cdMask.className = 'skill-slot-cd hidden';
      const iconEl = document.createElement('span');
      iconEl.className = 'skill-slot-icon';
      iconEl.textContent = '空';
      const lvEl = document.createElement('span');
      lvEl.className = 'skill-slot-lv';
      lvEl.textContent = '槽位';
      const tooltipEl = document.createElement('div');
      tooltipEl.className = 'skill-tooltip';
      tooltipEl.textContent = '空技能槽：升级三选一时可学习新元素忍术。';

      slot.appendChild(cdMask);
      slot.appendChild(iconEl);
      slot.appendChild(lvEl);
      slot.appendChild(tooltipEl);
      skillsRow.appendChild(slot);

      this.skillSlots.push({
        root: slot,
        cdMask,
        iconEl,
        lvEl,
        tooltipEl,
        lastKey: '',
      });
    }

    // 创建第 5 格圆形支援槽
    this.supportSlotEl = document.createElement('div');
    this.supportSlotEl.className = 'support-slot-circle';
    this.supportCdEl = document.createElement('div');
    this.supportCdEl.className = 'skill-slot-cd hidden';
    this.supportCdEl.style.borderRadius = '50%';
    this.supportIconEl = document.createElement('span');
    this.supportIconEl.className = 'skill-slot-icon';
    this.supportIconEl.style.fontSize = '14px';
    this.supportIconEl.textContent = '援';
    this.supportLvEl = document.createElement('span');
    this.supportLvEl.className = 'skill-slot-lv';
    this.supportLvEl.textContent = '第5格';
    this.supportTooltipEl = document.createElement('div');
    this.supportTooltipEl.className = 'skill-tooltip';
    this.supportTooltipEl.textContent = '第 5 格强力援护槽：探索街区并完成 E 键地图设施即可召唤！';

    this.supportSlotEl.appendChild(this.supportCdEl);
    this.supportSlotEl.appendChild(this.supportIconEl);
    this.supportSlotEl.appendChild(this.supportLvEl);
    this.supportSlotEl.appendChild(this.supportTooltipEl);
    skillsRow.appendChild(this.supportSlotEl);

    q('[data-hud-btn="map"]').addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onToggleMap();
    });
    q('[data-hud-btn="minimap-open"]').addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onToggleMap();
    });
    q('[data-hud-btn="pause"]').addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onTogglePause();
    });
    q('[data-hud-btn="zoom-in"]').addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onZoomStep(-0.15);
    });
    q('[data-hud-btn="zoom-out"]').addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onZoomStep(0.15);
    });
    this.zoomResetBtn.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onZoomReset();
    });
  }

  private renderMinimap(snapshot: HudSnapshot): void {
    const ctx = this.minimapCtx;
    if (!ctx) return;
    const size = this.minimapCanvas.width;
    const toMap = (wx: number, wz: number): [number, number] => [
      ((wx + WORLD_HALF_SIZE) / WORLD_SIZE) * size,
      ((wz + WORLD_HALF_SIZE) / WORLD_SIZE) * size,
    ];

    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);

    // 1. 街区底块（先画外圈，最后画中心道场）
    for (let i = ZONES.length - 1; i >= 0; i--) {
      const z = ZONES[i];
      const [x1, y1] = toMap(z.minX, z.minZ);
      const [x2, y2] = toMap(z.maxX, z.maxZ);
      ctx.fillStyle = `${z.themeColor}28`;
      ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
      ctx.strokeStyle = `${z.themeColor}55`;
      ctx.lineWidth = 1;
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
    }

    // 2. 十字主路
    const [midX, midY] = toMap(0, 0);
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.25)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(midX, 4);
    ctx.lineTo(midX, size - 4);
    ctx.moveTo(4, midY);
    ctx.lineTo(size - 4, midY);
    ctx.stroke();

    // 3. 5 处 E 键设施标记
    for (const f of snapshot.facilities) {
      const fx = f.type === 'escort_cart' && f.cartX !== undefined ? f.cartX : f.x;
      const fz = f.type === 'escort_cart' && f.cartZ !== undefined ? f.cartZ : f.z;
      const [mx, my] = toMap(fx, fz);

      ctx.beginPath();
      ctx.arc(mx, my, f.state === 'active' ? 4.2 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = f.state === 'completed' ? '#64748b' : f.state === 'active' ? '#fde047' : '#38bdf8';
      ctx.fill();
      if (f.state !== 'completed') {
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // 4. 实时怪物点位（普通红点 / 精英橙金点 / Boss 脉冲紫红点 / 盗宝骷髅闪金菱形）
    for (let i = 0; i < snapshot.minimapEnemies.length; i++) {
      const m = snapshot.minimapEnemies[i];
      const [ex, ey] = toMap(m.x, m.z);
      if (m.isTreasure) {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(-3.6, -3.6, 7.2, 7.2);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-3.6, -3.6, 7.2, 7.2);
        ctx.restore();
      } else if (m.isBoss) {
        ctx.beginPath();
        ctx.arc(ex, ey, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = '#e11d48';
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (m.isElite) {
        ctx.beginPath();
        ctx.arc(ex, ey, 3.0, 0, Math.PI * 2);
        ctx.fillStyle = '#fb923c';
        ctx.fill();
      } else {
        ctx.fillStyle = '#f87171';
        ctx.fillRect(ex - 1.3, ey - 1.3, 2.6, 2.6);
      }
    }

    // 5. 玩家当前位置与朝向箭头
    const [px, py] = toMap(snapshot.player.x, snapshot.player.z);
    ctx.save();
    ctx.translate(px, py);
    const angle = Math.atan2(Math.sin(snapshot.player.facing), Math.cos(snapshot.player.facing));
    // player.facing=atan2(vx, vz): 0 表示 +Z 朝下，PI/2 表示 +X 朝右
    ctx.rotate(-angle + Math.PI * 0.5);
    ctx.beginPath();
    ctx.moveTo(6.5, 0);
    ctx.lineTo(-4.2, -4.2);
    ctx.lineTo(-2.2, 0);
    ctx.lineTo(-4.2, 4.2);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  private initDamagePool(): void {
    for (let i = 0; i < DAMAGE_POOL_SIZE; i++) {
      const el = document.createElement('div');
      el.className = 'dmg-float hidden';
      this.dmgLayer.appendChild(el);
      this.dmgPool.push({
        el,
        active: false,
        worldX: 0,
        worldY: 0,
        worldZ: 0,
        age: 0,
        duration: 0.7,
        driftX: 0,
        isCrit: false,
        isSynergy: false,
      });
    }
  }

  private positionDamageSlot(
    slot: FloatingNumberSlot,
    camera: THREE.Camera,
    width: number,
    height: number
  ): void {
    const progress = Math.min(1, slot.age / slot.duration);
    this.projVec.set(slot.worldX, slot.worldY + progress * 1.15, slot.worldZ);
    this.projVec.project(camera);

    // 相机背面剔除
    if (this.projVec.z > 1) {
      slot.el.style.opacity = '0';
      return;
    }

    const sx = (this.projVec.x * 0.5 + 0.5) * width + slot.driftX * progress;
    const sy = (-this.projVec.y * 0.5 + 0.5) * height - progress * 26;
    const scale = slot.isCrit || slot.isSynergy ? 1.15 - progress * 0.2 : 1.0 - progress * 0.1;
    const opacity = progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);

    slot.el.style.opacity = opacity.toFixed(2);
    slot.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
  }

  private updateSynergyStrip(snapshot: HudSnapshot): void {
    const activeIds = snapshot.synergies.filter((s) => s.active).map((s) => s.id);
    const key = activeIds.join(',');
    if (key === this.lastSynergyKey) return;
    this.lastSynergyKey = key;

    if (activeIds.length === 0) {
      this.synergyStripEl.innerHTML = '';
      return;
    }

    this.synergyStripEl.innerHTML = activeIds
      .map((id) => {
        const cfg = SYNERGIES[id];
        return `<span class="hud-synergy-badge" style="--syn-color:${cfg.color};">⚡ ${cfg.name}</span>`;
      })
      .join('');
  }

  private updateSkillSlots(skills: SkillSlotState[]): void {
    for (let i = 0; i < MAX_SKILL_SLOTS; i++) {
      const dom = this.skillSlots[i];
      const state = skills[i];
      if (!state) {
        if (dom.lastKey !== 'empty') {
          dom.lastKey = 'empty';
          dom.root.className = 'skill-slot';
          dom.root.style.removeProperty('--slot-color');
          dom.iconEl.textContent = '空';
          dom.iconEl.style.color = '#64748b';
          dom.lvEl.textContent = `槽${i + 1}`;
          dom.cdMask.classList.add('hidden');
          dom.tooltipEl.textContent = '空忍术槽：升级三选一时可习得全新元素忍术。';
        }
        continue;
      }

      const cfg = SKILLS[state.id];
      const key = `${state.id}:${state.level}:${state.isGolden ? 1 : 0}`;
      if (dom.lastKey !== key) {
        dom.lastKey = key;
        dom.root.className = `skill-slot is-filled ${state.isGolden ? 'is-golden' : ''}`;
        dom.root.style.setProperty('--slot-color', cfg.color);
        dom.iconEl.textContent = cfg.iconLabel;
        dom.iconEl.style.color = state.isGolden ? '#fef08a' : cfg.color;
        dom.lvEl.textContent = state.isGolden ? '黄金★' : `Lv.${state.level}`;
        dom.tooltipEl.innerHTML = `
          <div style="font-weight:900;color:${state.isGolden ? '#fde047' : cfg.color};margin-bottom:3px;">
            ${state.isGolden ? cfg.lv5Name : cfg.name} (Lv.${state.level}/5)
          </div>
          <div>${state.isGolden ? cfg.lv5Description : cfg.description}</div>
          <div style="margin-top:4px;color:#94a3b8;">冷却 ${state.maxCooldown.toFixed(2)}s · ${cfg.tag}</div>
        `;
      }

      if (state.cooldownTimer > 0.04 && state.maxCooldown > 0) {
        const ratio = Math.min(1, state.cooldownTimer / state.maxCooldown);
        dom.cdMask.classList.remove('hidden');
        dom.cdMask.style.transform = `scaleY(${ratio.toFixed(3)})`;
      } else {
        dom.cdMask.classList.add('hidden');
      }
    }
  }

  private updateSupportSlot(support: SupportState | null): void {
    if (!support) {
      if (this.lastSupportKey !== 'none') {
        this.lastSupportKey = 'none';
        this.supportSlotEl.className = 'support-slot-circle';
        this.supportSlotEl.style.removeProperty('--sup-color');
        this.supportIconEl.textContent = '援';
        this.supportIconEl.style.color = '#64748b';
        this.supportLvEl.textContent = '第5格';
        this.supportCdEl.classList.add('hidden');
        this.supportTooltipEl.textContent =
          '第 5 格强力召唤槽：前往街区按 E 完成地图设施即可解锁强力召唤援护！';
      }
      return;
    }

    const cfg = SUPPORTS[support.id];
    const key = support.id;
    if (this.lastSupportKey !== key) {
      this.lastSupportKey = key;
      this.supportSlotEl.className = 'support-slot-circle is-active';
      this.supportSlotEl.style.setProperty('--sup-color', cfg.color);
      this.supportIconEl.textContent = cfg.name.slice(0, 1);
      this.supportIconEl.style.color = cfg.color;
      this.supportTooltipEl.innerHTML = `
        <div style="font-weight:900;color:${cfg.color};margin-bottom:3px;">${cfg.name}</div>
        <div style="color:#fde68a;font-size:10px;margin-bottom:3px;">${cfg.subtitle}</div>
        <div>${cfg.description}</div>
      `;
    }

    if (support.activeTimer > 0) {
      this.supportLvEl.textContent = `${support.activeTimer.toFixed(1)}s`;
      this.supportCdEl.classList.add('hidden');
    } else if (support.cooldownTimer > 0.05) {
      this.supportLvEl.textContent = `${Math.ceil(support.cooldownTimer)}s`;
      const ratio = Math.min(1, support.cooldownTimer / cfg.cooldown);
      this.supportCdEl.classList.remove('hidden');
      this.supportCdEl.style.transform = `scaleY(${ratio.toFixed(3)})`;
    } else {
      this.supportLvEl.textContent = '就绪';
      this.supportCdEl.classList.add('hidden');
    }
  }

  private updateFacilityGuide(px: number, pz: number, facilities: FacilityState[]): void {
    const remaining = facilities.filter((f) => f.state !== 'completed');
    if (remaining.length === 0) {
      this.facGuideBoxEl.classList.add('hidden');
      return;
    }

    // 优先追踪进行中的设施，其次选择最近未激活设施
    let target = remaining.find((f) => f.state === 'active') ?? remaining[0];
    let bestDist = Infinity;

    if (target.state !== 'active') {
      for (const f of remaining) {
        const d = Math.hypot(f.x - px, f.z - pz);
        if (d < bestDist) {
          bestDist = d;
          target = f;
        }
      }
    }

    const tx = target.type === 'escort_cart' && target.cartX !== undefined ? target.cartX : target.x;
    const tz = target.type === 'escort_cart' && target.cartZ !== undefined ? target.cartZ : target.z;
    const dx = tx - px;
    const dz = tz - pz;
    const dist = Math.hypot(dx, dz);
    const angleDeg = (Math.atan2(dz, dx) * 180) / Math.PI;

    this.facGuideBoxEl.classList.remove('hidden');
    this.facArrowEl.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
    this.facArrowEl.style.borderColor = target.state === 'active' ? '#34d399' : '#fbbf24';
    this.facNameEl.textContent = target.name;

    if (target.state === 'active') {
      const pct = target.target > 0 ? Math.min(100, Math.round((target.progress / target.target) * 100)) : 0;
      this.facMetaEl.textContent = `进行中 ${pct}% · 距 ${Math.round(dist)}m`;
    } else {
      this.facMetaEl.textContent = `${target.zoneName} · 距 ${Math.round(dist)}m`;
    }
  }
}
