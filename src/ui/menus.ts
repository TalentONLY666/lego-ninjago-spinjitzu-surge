// ============================================================
// 主菜单视图（双模式、难度、五忍选择、Studs 天赋抽屉与战绩）
// ============================================================

import {
  DEFAULT_CUSTOM_DIFFICULTY,
  META_TALENT_LIST,
  NINJAS,
  NINJA_LIST,
  SKILLS,
  getTalentUpgradeCost,
  resolveDifficultyModifiers,
} from '../game/config';
import type {
  CustomDifficultyConfig,
  DifficultyId,
  GameMode,
  MetaSaveData,
  NinjaId,
  UpgradeTalentId,
} from '../game/types';

export interface MainMenuCallbacks {
  onStartRun: (mode: GameMode, difficulty: DifficultyId, ninjaId: NinjaId) => void;
  onToggleFlowDirector: (enabled: boolean) => void;
  onUpdateCustomDifficulty: (partial: Partial<CustomDifficultyConfig>) => void;
  onResetCustomDifficulty: () => void;
  onUpgradeTalent: (id: UpgradeTalentId) => void;
  onRefundTalents: () => void;
  onOpenManual: () => void;
  onOpenSettings: () => void;
  onEnterDevStudio: () => void;
  onToggleDevMode: () => void;
  onUiClick: () => void;
}

function formatDuration(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class MainMenuView {
  private readonly root: HTMLDivElement;
  private readonly callbacks: MainMenuCallbacks;

  private saveData: MetaSaveData;
  private selectedMode: GameMode = 'boss_10m';
  private selectedDifficulty: DifficultyId = 'standard';
  private selectedNinja: NinjaId = 'kai';
  private devModeEnabled = false;
  private brandTapCount = 0;
  private lastBrandTapMs = 0;

  constructor(parent: HTMLElement, initialSave: MetaSaveData, callbacks: MainMenuCallbacks) {
    this.saveData = initialSave;
    this.callbacks = callbacks;

    this.root = document.createElement('div');
    this.root.className = 'main-menu-overlay';
    parent.appendChild(this.root);

    this.render();
  }

  public setVisible(visible: boolean): void {
    this.root.classList.toggle('hidden', !visible);
  }

  public setSaveData(save: MetaSaveData): void {
    this.saveData = save;
    this.render();
  }

  public setDevModeEnabled(enabled: boolean): void {
    if (this.devModeEnabled === enabled) return;
    this.devModeEnabled = enabled;
    this.render();
  }

  public dispose(): void {
    this.root.remove();
  }

  private render(): void {
    const ninja = NINJAS[this.selectedNinja];
    const initialSkill = SKILLS[ninja.initialSkill];
    const bossRec = this.saveData.records.boss_10m;
    const endRec = this.saveData.records.endless;
    const hasAnyTalent = (Object.values(this.saveData.talents) as number[]).some((v) => v > 0);

    this.root.innerHTML = `
      <div class="menu-topbar">
        <div class="menu-brand">
          <div class="menu-emblem">旋</div>
          <div>
            <h1 class="menu-title-cn">乐高幻影忍者：旋风电涌</h1>
            <div class="menu-title-sub">LEGO NINJAGO · SPINJITZU SURGE</div>
          </div>
        </div>
        <div class="menu-top-actions">
          <div class="stud-wallet-pill" title="局外强化货币 Studs 圆钉">
            <span class="stud-coin-icon"></span>
            <span>${this.saveData.studs.toLocaleString()} Studs</span>
          </div>
          ${
            this.devModeEnabled
              ? '<button type="button" class="btn-lego btn-lego-primary" data-action="dev-studio" title="F9 可随时开启/关闭开发者模式">🎬 开发者摄影棚</button>'
              : ''
          }
          <button type="button" class="btn-lego" data-action="manual">📖 操作与机制手册</button>
          <button type="button" class="btn-lego" data-action="settings">⚙ 系统设置</button>
        </div>
      </div>

      <div class="menu-grid">
        <div class="menu-left-col">
          <!-- 模式与难度 -->
          <div class="lego-panel">
            <div class="lego-studs-strip"></div>
            <div class="menu-section">
              <div class="menu-section-head">
                <div class="menu-section-title">1. 选择作战模式与难度</div>
                <span style="font-size:11px;color:var(--text-dim);">含 6 大街区与 5 处 E 键机关</span>
              </div>

              <div class="mode-cards-row">
                <button type="button" class="mode-card ${this.selectedMode === 'boss_10m' ? 'is-selected' : ''}" data-mode="boss_10m">
                  <div class="mode-card-title">
                    <span>⚔ 10 分钟多 Boss 决战</span>
                    <span style="font-size:11px;color:#fbbf24;">主线闯关</span>
                  </div>
                  <div class="mode-card-desc">3:00 萨穆凯 · 6:00 派梭 · 10:00 暗影四臂加满都，逐波迎战三大反派霸主！</div>
                  <div class="mode-record-line">
                    最佳 ${formatDuration(bossRec.bestTimeSec)} · 通关 ${bossRec.clearedCount} 次 · 最高击破 ${bossRec.bestKills}
                  </div>
                </button>

                <button type="button" class="mode-card ${this.selectedMode === 'endless' ? 'is-selected' : ''}" data-mode="endless">
                  <div class="mode-card-title">
                    <span>∞ 独立无尽刷怪</span>
                    <span style="font-size:11px;color:#38bdf8;">极限冲榜</span>
                  </div>
                  <div class="mode-card-desc">敌潮与精英随时间指数升温，无限叠加流派构筑、挑战极限连击与 Studs 收益！</div>
                  <div class="mode-record-line">
                    最长生存 ${formatDuration(endRec.bestTimeSec)} · 最高击破 ${endRec.bestKills} · 连击 ${endRec.bestCombo}
                  </div>
                </button>
              </div>

              <div class="diff-row">
                ${(['standard', 'hard', 'custom'] as DifficultyId[])
                  .map((diffId) => {
                    const d = resolveDifficultyModifiers(diffId, this.saveData.customDifficulty);
                    const selected = this.selectedDifficulty === diffId ? 'is-selected' : '';
                    const icon = diffId === 'hard' ? '🔥 ' : diffId === 'custom' ? '⚙ ' : '🛡 ';
                    return `
                      <button type="button" class="diff-pill ${selected}" data-diff="${diffId}">
                        <span>${icon}${d.name}</span>
                        <span style="color:var(--text-dim);font-weight:600;">
                          敌血×${d.enemyHpMult} · Studs×${d.studsMult}
                        </span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>

              ${this.selectedDifficulty === 'custom' ? this.renderCustomDifficultyHtml() : ''}

              <div class="flow-director-row">
                <div>
                  <div style="font-size:12px;font-weight:800;color:#e2e8f0;">🧠 温和心流导演 AI</div>
                  <div style="font-size:11px;color:var(--text-dim);">0.8x~1.35x 软区间弹性调节怪潮并保护升级 12 秒爽窗，不锁死天胡秒怪</div>
                </div>
                <button
                  type="button"
                  class="btn-lego ${this.saveData.settings.flowDirectorEnabled ? 'btn-lego-jade' : ''}"
                  style="padding:5px 12px;font-size:12px;flex-shrink:0;"
                  data-action="toggle-flow"
                >
                  ${this.saveData.settings.flowDirectorEnabled ? '✓ 已开启' : '已关闭'}
                </button>
              </div>
            </div>
          </div>

          <!-- 五忍选择 -->
          <div class="lego-panel">
            <div class="lego-studs-strip"></div>
            <div class="menu-section">
              <div class="menu-section-head">
                <div class="menu-section-title">2. 选择出战乐高忍者</div>
                <span style="font-size:11px;color:var(--text-dim);">每位忍者拥有独立 Q 键旋风术与被动</span>
              </div>

              <div class="ninja-grid">
                ${NINJA_LIST.map((n) => {
                  const sel = n.id === this.selectedNinja ? 'is-selected' : '';
                  return `
                    <button
                      type="button"
                      class="ninja-card ${sel}"
                      data-ninja="${n.id}"
                      style="--ninja-color:${n.color};--ninja-accent:${n.accentColor};"
                    >
                      <div class="lego-head-avatar" style="--ninja-color:${n.color};">
                        <div class="lego-head-visor" style="background:${n.accentColor};">
                          <span class="lego-head-eye"></span>
                          <span class="lego-head-eye"></span>
                        </div>
                      </div>
                      <div class="ninja-name">${n.name}</div>
                      <div class="ninja-title-tag">${n.title}</div>
                    </button>
                  `;
                }).join('')}
              </div>

              <div class="ninja-detail-box">
                <div>
                  <div style="margin-bottom:4px;">
                    <strong style="color:${ninja.accentColor};">${ninja.name}</strong> · ${ninja.title}
                  </div>
                  <div style="color:var(--text-dim);margin-bottom:6px;">
                    生命 <b>${ninja.baseHp}</b> · 移速 <b>${ninja.baseSpeed}</b> · 伤害倍率 <b>${Math.round(ninja.baseDamage * 100)}%</b>
                  </div>
                  <div><strong>初始忍术：</strong>${initialSkill.name}（${initialSkill.tag}）</div>
                </div>
                <div>
                  <div style="margin-bottom:5px;">
                    <strong>专属被动 · ${ninja.passiveName}：</strong>${ninja.passiveDesc}
                  </div>
                  <div>
                    <strong>Q 旋风术 · ${ninja.spinjitzuName}：</strong>${ninja.spinjitzuDesc}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧：Studs 天赋抽屉与出击按钮 -->
        <div class="menu-right-col">
          <div class="lego-panel" style="flex:1;display:flex;flex-direction:column;">
            <div class="lego-studs-strip"></div>
            <div class="menu-section" style="flex:1;display:flex;flex-direction:column;">
              <div class="menu-section-head">
                <div class="menu-section-title">3. Studs 局外天赋强化</div>
                <button
                  type="button"
                  class="btn-lego btn-lego-danger"
                  style="padding:4px 10px;font-size:11px;"
                  data-action="refund"
                  ${hasAnyTalent ? '' : 'disabled'}
                >
                  ↺ 一键退还重置
                </button>
              </div>

              <div class="talent-list" style="flex:1;">
                ${META_TALENT_LIST.map((t) => {
                  const lv = this.saveData.talents[t.id] ?? 0;
                  const isMax = lv >= t.maxLevel;
                  const cost = isMax ? 0 : getTalentUpgradeCost(t.id, lv);
                  const canAfford = !isMax && this.saveData.studs >= cost;
                  const totalBonus = +(lv * t.bonusPerLevel).toFixed(2);
                  const pips = Array.from({ length: t.maxLevel }, (_, idx) =>
                    `<span class="talent-pip ${idx < lv ? 'is-filled' : ''}"></span>`
                  ).join('');

                  return `
                    <div class="talent-item">
                      <div class="talent-info">
                        <div class="talent-name-row">
                          <span>${t.name}</span>
                          <span class="talent-lv-badge">Lv.${lv}/${t.maxLevel}</span>
                          ${lv > 0 ? `<span style="font-size:11px;color:#34d399;">+${totalBonus}${t.unit}</span>` : ''}
                        </div>
                        <div class="talent-desc">${t.description}</div>
                        <div class="talent-pips">${pips}</div>
                      </div>
                      <button
                        type="button"
                        class="btn-lego ${canAfford ? 'btn-lego-primary' : ''}"
                        data-upgrade-talent="${t.id}"
                        ${canAfford ? '' : 'disabled'}
                        style="min-width:86px;padding:7px 10px;font-size:12px;"
                      >
                        ${isMax ? '已满级' : `<span class="stud-coin-icon" style="width:13px;height:13px;"></span>${cost}`}
                      </button>
                    </div>
                  `;
                }).join('')}
              </div>

              <div style="margin-top:14px;">
                <button type="button" class="btn-lego btn-lego-primary menu-start-btn" data-action="start">
                  ⚡ 立即出击 · 开启旋风对决
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.root.querySelectorAll<HTMLElement>('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode as GameMode;
        if (mode !== this.selectedMode) {
          this.callbacks.onUiClick();
          this.selectedMode = mode;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const diff = btn.dataset.diff as DifficultyId;
        if (diff !== this.selectedDifficulty) {
          this.callbacks.onUiClick();
          this.selectedDifficulty = diff;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-ninja]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ninja = btn.dataset.ninja as NinjaId;
        if (ninja !== this.selectedNinja) {
          this.callbacks.onUiClick();
          this.selectedNinja = ninja;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-upgrade-talent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.upgradeTalent as UpgradeTalentId;
        this.callbacks.onUiClick();
        this.callbacks.onUpgradeTalent(id);
      });
    });

    this.root.querySelector('[data-action="refund"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onRefundTalents();
    });

    this.root.querySelector('[data-action="manual"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onOpenManual();
    });

    this.root.querySelector('[data-action="settings"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onOpenSettings();
    });

    this.root.querySelector('[data-action="dev-studio"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onEnterDevStudio();
    });

    // 公网隐藏入口：1.8 秒内连续点击左上角游戏徽标 5 次可切换开发者模式
    this.root.querySelector('.menu-brand')?.addEventListener('click', () => {
      const now = Date.now();
      if (now - this.lastBrandTapMs > 1800) {
        this.brandTapCount = 0;
      }
      this.lastBrandTapMs = now;
      this.brandTapCount += 1;
      if (this.brandTapCount >= 5) {
        this.brandTapCount = 0;
        this.callbacks.onToggleDevMode();
      }
    });

    this.root.querySelector('[data-action="start"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onStartRun(this.selectedMode, this.selectedDifficulty, this.selectedNinja);
    });

    this.root.querySelectorAll<HTMLInputElement>('[data-custom-diff]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.dataset.customDiff as keyof CustomDifficultyConfig;
        const val = Number(input.value);
        const valEl = this.root.querySelector<HTMLElement>(`[data-custom-val="${key}"]`);
        if (valEl) valEl.textContent = `${val.toFixed(2).replace(/\.?0+$/, '')}x`;

        const preview = {
          ...(this.saveData.customDifficulty ?? DEFAULT_CUSTOM_DIFFICULTY),
          [key]: val,
        };
        this.saveData = {
          ...this.saveData,
          customDifficulty: preview,
        };
        const resolved = resolveDifficultyModifiers('custom', preview);
        const studsEl = this.root.querySelector<HTMLElement>('[data-custom-studs]');
        if (studsEl) studsEl.textContent = `Studs 收益 ×${resolved.studsMult}`;
        const customPillMeta = this.root.querySelector<HTMLElement>(
          '[data-diff="custom"] span:last-child',
        );
        if (customPillMeta) {
          customPillMeta.textContent = `敌血×${resolved.enemyHpMult} · Studs×${resolved.studsMult}`;
        }
      });

      input.addEventListener('change', () => {
        const key = input.dataset.customDiff as keyof CustomDifficultyConfig;
        this.callbacks.onUpdateCustomDifficulty({ [key]: Number(input.value) });
      });
    });

    this.root.querySelector('[data-custom-reset]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onResetCustomDifficulty();
    });

    this.root.querySelector('[data-action="toggle-flow"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      const next = !this.saveData.settings.flowDirectorEnabled;
      this.callbacks.onToggleFlowDirector(next);
    });
  }

  private renderCustomDifficultyHtml(): string {
    const c = this.saveData.customDifficulty ?? DEFAULT_CUSTOM_DIFFICULTY;
    const resolved = resolveDifficultyModifiers('custom', c);
    const sliders: Array<{
      key: keyof CustomDifficultyConfig;
      label: string;
      min: number;
      max: number;
      step: number;
      val: number;
    }> = [
      { key: 'enemyHpMult', label: '怪物血量', min: 0.5, max: 3.0, step: 0.1, val: c.enemyHpMult },
      { key: 'enemyDamageMult', label: '怪物伤害', min: 0.5, max: 3.0, step: 0.1, val: c.enemyDamageMult },
      { key: 'enemySpeedMult', label: '怪物移速', min: 0.7, max: 1.8, step: 0.05, val: c.enemySpeedMult },
      { key: 'spawnRateMult', label: '刷怪速率', min: 0.5, max: 2.5, step: 0.1, val: c.spawnRateMult },
    ];

    return `
      <div class="custom-diff-panel">
        <div class="custom-diff-head">
          <span style="font-weight:800;color:#fde68a;">⚙ 自定义难度微调</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="custom-studs-badge" data-custom-studs>Studs 收益 ×${resolved.studsMult}</span>
            <button type="button" class="btn-lego" style="padding:3px 8px;font-size:11px;" data-custom-reset>恢复默认</button>
          </div>
        </div>
        <div class="custom-diff-grid">
          ${sliders
            .map(
              (s) => `
              <label class="custom-diff-item">
                <div style="display:flex;justify-content:space-between;font-size:11px;">
                  <span>${s.label}</span>
                  <strong style="color:#fde047;" data-custom-val="${s.key}">${s.val.toFixed(2).replace(/\.?0+$/, '')}x</strong>
                </div>
                <input
                  type="range"
                  class="setting-range"
                  min="${s.min}"
                  max="${s.max}"
                  step="${s.step}"
                  value="${s.val}"
                  data-custom-diff="${s.key}"
                />
              </label>
            `,
            )
            .join('')}
        </div>
      </div>
    `;
  }
}
