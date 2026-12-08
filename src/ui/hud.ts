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
} from '../game/config';
import type {
  DamageNumberEvent,
  FacilityState,
  HudSnapshot,
  SkillSlotState,
  SupportState,
} from '../game/types';

export interface HudCallbacks {
  onToggleMap: () => void;
  onTogglePause: () => void;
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
  private shieldTrackEl!: HTMLDivElement;
  private shieldFillEl!: HTMLDivElement;
  private hpFillEl!: HTMLDivElement;
  private hpTextEl!: HTMLSpanElement;
  private xpFillEl!: HTMLDivElement;
  private reviveEl!: HTMLSpanElement;
  private spinBadgeEl!: HTMLSpanElement;
  private spinFillEl!: HTMLDivElement;

  // 右上角元素引用
  private zoneEl!: HTMLSpanElement;
  private timerEl!: HTMLSpanElement;
  private killsEl!: HTMLSpanElement;
  private studsEl!: HTMLSpanElement;

  // 顶部居中 Boss 与横幅
  private bannerEl!: HTMLDivElement;
  private bossBoxEl!: HTMLDivElement;
  private bossNameEl!: HTMLSpanElement;
  private bossPhaseEl!: HTMLSpanElement;
  private bossFillEl!: HTMLDivElement;
  private bossHpTextEl!: HTMLSpanElement;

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
  }

  public update(snapshot: HudSnapshot): void {
    const { player } = snapshot;
    const ninjaCfg = NINJAS[snapshot.ninjaId];

    // 1. 左上角玩家面板
    this.avatarEl.style.background = ninjaCfg.color;
    this.avatarEl.style.borderColor = ninjaCfg.accentColor;
    this.avatarEl.textContent = ninjaCfg.name.slice(0, 1);
    this.ninjaNameEl.textContent = ninjaCfg.name;
    this.lvEl.textContent = `LV.${player.level}`;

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
        ? `HP ${Math.ceil(player.hp)}/${Math.ceil(player.maxHp)} (+${Math.ceil(player.shield)}盾)`
        : `HP ${Math.ceil(player.hp)}/${Math.ceil(player.maxHp)}`;

    this.reviveEl.textContent = player.revivesLeft > 0 ? `契约×${player.revivesLeft}` : '';

    const xpPct = player.xpToNext > 0 ? Math.min(100, (player.xp / player.xpToNext) * 100) : 0;
    this.xpFillEl.style.width = `${xpPct.toFixed(1)}%`;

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

    // 2. 右上角街区与计分板
    this.zoneEl.textContent = snapshot.zone.name;
    this.zoneEl.style.borderColor = snapshot.zone.themeColor;
    this.timerEl.textContent =
      snapshot.mode === 'boss_10m'
        ? `${formatTimer(snapshot.elapsedSec)} / ${formatTimer(BOSS_MODE_DURATION_SEC)}`
        : `${formatTimer(snapshot.elapsedSec)} · 无尽`;
    this.killsEl.textContent = `💀 ${snapshot.kills}`;
    this.studsEl.textContent = `${snapshot.studsThisRun}`;

    // 3. 顶部居中横幅与 Boss 血条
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
    this.hudRoot.remove();
    this.dmgLayer.remove();
  }

  // ------------------------------------------------------------
  // 内部构建与局部增量刷新
  // ------------------------------------------------------------

  private buildDom(): void {
    this.hudRoot.innerHTML = `
      <!-- 左上角 -->
      <div class="lego-panel hud-top-left">
        <div class="hud-player-row">
          <div class="hud-avatar-mini" data-hud="avatar"></div>
          <div class="hud-bars-col">
            <div class="hud-name-line">
              <span data-hud="ninja-name">凯</span>
              <span class="hud-lv-pill" data-hud="lv">LV.1</span>
            </div>
            <div class="hud-bar-track is-thin hidden" data-hud="shield-track">
              <div class="hud-bar-fill hud-bar-shield" data-hud="shield-fill" style="width:0%"></div>
            </div>
            <div class="hud-bar-track">
              <div class="hud-bar-fill hud-bar-hp" data-hud="hp-fill" style="width:100%"></div>
            </div>
            <div class="hud-bar-text">
              <span data-hud="hp-text">HP 120/120</span>
              <span class="hud-revive-badges" data-hud="revive"></span>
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

      <!-- 右上角 -->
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

      <!-- 顶部居中 -->
      <div class="hud-top-center">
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

    this.avatarEl = q('[data-hud="avatar"]');
    this.ninjaNameEl = q('[data-hud="ninja-name"]');
    this.lvEl = q('[data-hud="lv"]');
    this.shieldTrackEl = q('[data-hud="shield-track"]');
    this.shieldFillEl = q('[data-hud="shield-fill"]');
    this.hpFillEl = q('[data-hud="hp-fill"]');
    this.hpTextEl = q('[data-hud="hp-text"]');
    this.xpFillEl = q('[data-hud="xp-fill"]');
    this.reviveEl = q('[data-hud="revive"]');
    this.spinBadgeEl = q('[data-hud="spin-badge"]');
    this.spinFillEl = q('[data-hud="spin-fill"]');

    this.zoneEl = q('[data-hud="zone"]');
    this.timerEl = q('[data-hud="timer"]');
    this.killsEl = q('[data-hud="kills"]');
    this.studsEl = q('[data-hud="studs"]');

    this.bannerEl = q('[data-hud="banner"]');
    this.bossBoxEl = q('[data-hud="boss-box"]');
    this.bossNameEl = q('[data-hud="boss-name"]');
    this.bossPhaseEl = q('[data-hud="boss-phase"]');
    this.bossFillEl = q('[data-hud="boss-fill"]');
    this.bossHpTextEl = q('[data-hud="boss-hp-text"]');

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
    q('[data-hud-btn="pause"]').addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onTogglePause();
    });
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
