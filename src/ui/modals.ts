// ============================================================
// 局内弹窗系统：升级三选一 / 支援三选一 / Esc暂停构筑统计 / 设置 / 结算
// ============================================================

import { MODS, NINJAS, SKILLS, SUPPORTS, SYNERGIES, SYNERGY_LIST } from '../game/config';
import type {
  GamePhase,
  GameSettings,
  HudSnapshot,
  ModId,
  SupportCard,
  UpgradeCard,
} from '../game/types';

export interface ModalsCallbacks {
  onResume: () => void;
  onRestart: () => void;
  onReturnToMenu: () => void;
  onPickUpgrade: (index: 0 | 1 | 2) => void;
  onRerollUpgrades: () => void;
  onPickSupport: (index: 0 | 1 | 2) => void;
  onOpenMap: () => void;
  onOpenManual: () => void;
  onUpdateSettings: (settings: GameSettings) => void;
  onUiClick: () => void;
}

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class GameModalsView {
  private readonly modalBackdrop: HTMLDivElement;
  private readonly settingsBackdrop: HTMLDivElement;
  private readonly callbacks: ModalsCallbacks;

  private settings: GameSettings;
  private lastRenderSig = '';
  private currentPhase: GamePhase = 'menu';

  constructor(parent: HTMLElement, initialSettings: GameSettings, callbacks: ModalsCallbacks) {
    this.settings = { ...initialSettings };
    this.callbacks = callbacks;

    this.modalBackdrop = document.createElement('div');
    this.modalBackdrop.className = 'modal-backdrop hidden';
    parent.appendChild(this.modalBackdrop);

    this.settingsBackdrop = document.createElement('div');
    this.settingsBackdrop.className = 'modal-backdrop hidden';
    this.settingsBackdrop.style.zIndex = '50';
    parent.appendChild(this.settingsBackdrop);
  }

  public setSettings(settings: GameSettings): void {
    this.settings = { ...settings };
  }

  public openSettings(): void {
    this.renderSettingsModal();
    this.settingsBackdrop.classList.remove('hidden');
  }

  public closeSettings(): void {
    this.settingsBackdrop.classList.add('hidden');
  }

  public isSettingsOpen(): boolean {
    return !this.settingsBackdrop.classList.contains('hidden');
  }

  /** 根据 HudSnapshot 同步显示或更新局内弹窗 */
  public sync(snapshot: HudSnapshot): void {
    this.currentPhase = snapshot.phase;
    const modalPhases: GamePhase[] = ['levelup', 'support_pick', 'paused', 'victory', 'gameover'];

    if (!modalPhases.includes(snapshot.phase)) {
      this.modalBackdrop.classList.add('hidden');
      this.lastRenderSig = '';
      return;
    }

    this.modalBackdrop.classList.remove('hidden');

    if (snapshot.phase === 'levelup') {
      const sig = this.buildLevelupSignature(snapshot);
      if (sig !== this.lastRenderSig) {
        this.lastRenderSig = sig;
        this.renderLevelUp(snapshot);
      }
      return;
    }

    if (snapshot.phase === 'support_pick') {
      const sig = this.buildSupportSignature(snapshot);
      if (sig !== this.lastRenderSig) {
        this.lastRenderSig = sig;
        this.renderSupportPick(snapshot);
      }
      return;
    }

    if (snapshot.phase === 'paused') {
      const sig = this.buildPausedSignature(snapshot);
      if (sig !== this.lastRenderSig) {
        this.lastRenderSig = sig;
        this.renderPaused(snapshot);
      }
      return;
    }

    if (snapshot.phase === 'victory' || snapshot.phase === 'gameover') {
      const sig = `${snapshot.phase}:${Math.floor(snapshot.elapsedSec)}:${snapshot.kills}`;
      if (sig !== this.lastRenderSig) {
        this.lastRenderSig = sig;
        this.renderSummary(snapshot);
      }
    }
  }

  public hidePhaseModal(): void {
    this.modalBackdrop.classList.add('hidden');
    this.lastRenderSig = '';
  }

  public dispose(): void {
    this.modalBackdrop.remove();
    this.settingsBackdrop.remove();
  }

  // ------------------------------------------------------------
  // 升级三选一
  // ------------------------------------------------------------

  private buildLevelupSignature(snapshot: HudSnapshot): string {
    const cards = snapshot.upgradeCards ?? [];
    const cardIds = cards.map((c) => `${c.kind}:${c.skillId ?? c.modId ?? c.title}:${c.nextLevel ?? 0}`).join('|');
    return `levelup:${snapshot.player.level}:${snapshot.player.rerollsLeft}:${cardIds}`;
  }

  private renderLevelUp(snapshot: HudSnapshot): void {
    const cards: UpgradeCard[] = snapshot.upgradeCards ?? [];
    const rerolls = snapshot.player.rerollsLeft;

    this.modalBackdrop.innerHTML = `
      <div class="lego-panel modal-box">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <div>
            <h2 class="modal-title">⚡ 升级突破 · 忍术强化三选一 (LV.${snapshot.player.level})</h2>
            <div style="font-size:12px;color:var(--text-dim);margin-top:2px;">
              按键盘 <b>1 / 2 / 3</b> 或点击卡片选择；拥有双元素即可立刻接通元素连携！
            </div>
          </div>
          <button
            type="button"
            class="btn-lego ${rerolls > 0 ? 'btn-lego-primary' : ''}"
            data-reroll
            ${rerolls > 0 ? '' : 'disabled'}
          >
            🎲 [R] 重抽 (${rerolls})
          </button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="cards-3-grid">
            ${cards.map((c, idx) => this.renderUpgradeCardHtml(c, idx)).join('')}
          </div>
        </div>
      </div>
    `;

    this.modalBackdrop.querySelector('[data-reroll]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onRerollUpgrades();
    });

    this.modalBackdrop.querySelectorAll<HTMLElement>('[data-pick-upgrade]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.pickUpgrade) as 0 | 1 | 2;
        this.callbacks.onUiClick();
        this.callbacks.onPickUpgrade(idx);
      });
    });
  }

  private renderUpgradeCardHtml(card: UpgradeCard, idx: number): string {
    const synergyBadges = (card.unlocksSynergies ?? [])
      .map((synId) => {
        const syn = SYNERGIES[synId];
        return `<div class="synergy-unlock-pill">⚡ 接入后点亮【${syn.name}】连携</div>`;
      })
      .join('');

    const goldenBadge = card.isGoldenNext
      ? `<div class="golden-next-pill">★ 黄金终阶觉醒！质变全屏/多段强化</div>`
      : '';

    const levelBadge =
      card.nextLevel !== undefined
        ? `<span style="font-size:11px;color:#fde047;margin-left:6px;">Lv.${card.currentLevel ?? 0} → Lv.${card.nextLevel}</span>`
        : '';

    return `
      <button
        type="button"
        class="pick-card ${card.isGoldenNext ? 'is-golden-next' : ''}"
        data-pick-upgrade="${idx}"
        style="--card-accent:${card.badgeColor};"
      >
        <span class="pick-card-key">${idx + 1}</span>
        <div class="pick-card-sub">${card.subtitle}${levelBadge}</div>
        <div class="pick-card-title">${card.title}</div>
        <div class="pick-card-desc">${card.description}</div>
        <div class="pick-card-badges">
          ${goldenBadge}
          ${synergyBadges}
        </div>
      </button>
    `;
  }

  // ------------------------------------------------------------
  // 设施支援三选一
  // ------------------------------------------------------------

  private buildSupportSignature(snapshot: HudSnapshot): string {
    const cards = snapshot.supportCards ?? [];
    return `support:${cards.map((c) => `${c.kind}:${c.supportId ?? c.title}`).join('|')}`;
  }

  private renderSupportPick(snapshot: HudSnapshot): void {
    const cards: SupportCard[] = snapshot.supportCards ?? [];
    this.modalBackdrop.innerHTML = `
      <div class="lego-panel modal-box">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <div>
            <h2 class="modal-title">🏮 设施净化成功 · 第 5 格强力援护三选一</h2>
            <div style="font-size:12px;color:var(--text-dim);margin-top:2px;">
              按 <b>1 / 2 / 3</b> 或点击选择强力召唤单位或秘宝补给！
            </div>
          </div>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="cards-3-grid">
            ${cards
              .map(
                (c, idx) => `
                  <button
                    type="button"
                    class="pick-card"
                    data-pick-support="${idx}"
                    style="--card-accent:${c.color};"
                  >
                    <span class="pick-card-key">${idx + 1}</span>
                    <div class="pick-card-sub">${c.subtitle}</div>
                    <div class="pick-card-title">${c.title}</div>
                    <div class="pick-card-desc">${c.description}</div>
                  </button>
                `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    this.modalBackdrop.querySelectorAll<HTMLElement>('[data-pick-support]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.pickSupport) as 0 | 1 | 2;
        this.callbacks.onUiClick();
        this.callbacks.onPickSupport(idx);
      });
    });
  }

  // ------------------------------------------------------------
  // Esc 暂停弹窗（含完整构筑与连携触发次数/伤害统计）
  // ------------------------------------------------------------

  private buildPausedSignature(snapshot: HudSnapshot): string {
    const synKey = snapshot.synergies
      .map((s) => `${s.id}:${s.active ? 1 : 0}:${s.triggerCount}:${Math.round(s.totalDamage)}`)
      .join(',');
    const skKey = snapshot.skills.map((s) => `${s.id}:${s.level}`).join(',');
    return `paused:${snapshot.player.level}:${snapshot.kills}:${skKey}:${synKey}`;
  }

  private renderPaused(snapshot: HudSnapshot): void {
    const ninja = NINJAS[snapshot.ninjaId];
    const { player } = snapshot;

    const skillsHtml = snapshot.skills
      .map((s) => {
        const cfg = SKILLS[s.id];
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:8px;background:rgba(30,41,59,0.75);border-left:3px solid ${
            s.isGolden ? '#fde047' : cfg.color
          };font-size:12px;">
            <span style="font-weight:800;">${s.isGolden ? `★ ${cfg.lv5Name}` : cfg.name}</span>
            <span style="color:${s.isGolden ? '#fde047' : '#cbd5e1'};font-weight:800;">Lv.${s.level}/5</span>
          </div>
        `;
      })
      .join('');

    const supportHtml = snapshot.support
      ? `<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(245,158,11,0.16);border:1px solid ${
          SUPPORTS[snapshot.support.id].color
        };font-size:12px;">
          <b>第 5 格援护：</b>${SUPPORTS[snapshot.support.id].name}
        </div>`
      : `<div style="margin-top:6px;font-size:11px;color:var(--text-dim);">第 5 格援护：尚未解锁（前往街区按 E 完成设施获取）</div>`;

    const modEntries = (Object.entries(player.mods) as [ModId, number][]).filter(([, v]) => v > 0);
    const modsHtml =
      modEntries.length > 0
        ? modEntries
            .map(([id, count]) => {
              const cfg = MODS[id];
              return `<span style="padding:3px 8px;border-radius:999px;background:rgba(30,41,59,0.85);border:1px solid ${cfg.color};font-size:11px;font-weight:700;">${cfg.name} ×${count}</span>`;
            })
            .join('')
        : `<span style="font-size:11px;color:var(--text-dim);">暂无秘卷改装词条</span>`;

    const synStatsHtml = SYNERGY_LIST.map((cfg) => {
      const stat = snapshot.synergies.find((s) => s.id === cfg.id);
      const active = stat?.active ?? false;
      const triggers = stat?.triggerCount ?? 0;
      const dmg = Math.round(stat?.totalDamage ?? 0);
      return `
        <div class="synergy-stat-item ${active ? 'is-active' : ''}" style="--syn-color:${cfg.color};">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;">
            <span style="color:${active ? cfg.color : '#94a3b8'};">⚡ ${cfg.name}</span>
            <span style="font-size:10px;padding:1px 6px;border-radius:999px;background:${
              active ? 'rgba(16,185,129,0.22)' : 'rgba(148,163,184,0.16)'
            };color:${active ? '#6ee7b7' : '#94a3b8'};">
              ${active ? '已接通' : '未点亮'}
            </span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:4px;font-size:11px;color:#cbd5e1;">
            <span>触发次数：<b>${triggers}</b> 次</span>
            <span>累计伤害：<b style="color:#fde047;">${dmg.toLocaleString()}</b></span>
          </div>
        </div>
      `;
    }).join('');

    this.modalBackdrop.innerHTML = `
      <div class="lego-panel modal-box">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">⏸ 战术暂停 · 本局构筑与连携伤害统计</h2>
          <span style="font-size:12px;color:#fde047;font-weight:700;">
            ${ninja.name} · LV.${player.level} · 存活 ${formatSec(snapshot.elapsedSec)}
          </span>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="pause-grid">
            <div class="pause-actions-col">
              <button type="button" class="btn-lego btn-lego-primary" data-pause-action="resume">▶ 继续战斗 [Esc]</button>
              <button type="button" class="btn-lego" data-pause-action="map">🗺 查看战术全图 [Tab]</button>
              <button type="button" class="btn-lego" data-pause-action="manual">📖 操作与机制手册</button>
              <button type="button" class="btn-lego" data-pause-action="settings">⚙ 系统设置</button>
              <button type="button" class="btn-lego" data-pause-action="restart">↻ 重新开始本局</button>
              <button type="button" class="btn-lego btn-lego-danger" data-pause-action="menu">🏠 返回主菜单</button>

              <div class="build-block" style="margin-top:4px;font-size:11px;line-height:1.6;">
                <div class="build-block-title">实时忍者属性</div>
                <div>生命：<b>${Math.ceil(player.hp)}/${Math.ceil(player.maxHp)}</b> · 护盾：<b>${Math.ceil(player.shield)}/${Math.ceil(player.maxShield)}</b></div>
                <div>伤害倍率：<b>${Math.round(player.damageMultiplier * 100)}%</b> · 暴击率：<b>${Math.round(player.critChance * 100)}%</b></div>
                <div>移速倍率：<b>${Math.round(player.speedMultiplier * 100)}%</b> · 磁吸：<b>${player.magnetRadius.toFixed(1)}m</b></div>
              </div>
            </div>

            <div class="pause-build-col">
              <div class="build-block">
                <div class="build-block-title">忍术栏位与第 5 格援护</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                  ${skillsHtml || '<div style="font-size:12px;color:var(--text-dim);">暂无忍术</div>'}
                </div>
                ${supportHtml}
              </div>

              <div class="build-block">
                <div class="build-block-title">秘卷改装词条</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">${modsHtml}</div>
              </div>

              <div class="build-block">
                <div class="build-block-title">6 条元素连携触发次数与累计联动伤害</div>
                <div class="synergy-stat-grid">${synStatsHtml}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const bind = (action: string, fn: () => void): void => {
      this.modalBackdrop.querySelector(`[data-pause-action="${action}"]`)?.addEventListener('click', () => {
        this.callbacks.onUiClick();
        fn();
      });
    };

    bind('resume', () => this.callbacks.onResume());
    bind('map', () => this.callbacks.onOpenMap());
    bind('manual', () => this.callbacks.onOpenManual());
    bind('settings', () => this.openSettings());
    bind('restart', () => this.callbacks.onRestart());
    bind('menu', () => this.callbacks.onReturnToMenu());
  }

  // ------------------------------------------------------------
  // 结算弹窗（通关 / 阵亡）
  // ------------------------------------------------------------

  private renderSummary(snapshot: HudSnapshot): void {
    const victory = snapshot.phase === 'victory';
    const sum = snapshot.summary;
    const ninja = NINJAS[sum?.ninjaId ?? snapshot.ninjaId];
    const synergies = sum?.synergies ?? snapshot.synergies;
    const skills = sum?.skills ?? snapshot.skills;
    const elapsed = sum?.elapsedSec ?? snapshot.elapsedSec;
    const kills = sum?.kills ?? snapshot.kills;
    const maxCombo = sum?.maxCombo ?? snapshot.combo;
    const studsEarned = sum?.studsEarned ?? snapshot.studsThisRun;

    const activeSynHtml = synergies
      .filter((s) => s.active || s.triggerCount > 0)
      .map((s) => {
        const cfg = SYNERGIES[s.id];
        return `
          <div class="synergy-stat-item is-active" style="--syn-color:${cfg.color};">
            <div style="font-weight:800;color:${cfg.color};">⚡ ${cfg.name}</div>
            <div style="font-size:11px;color:#cbd5e1;margin-top:3px;">
              触发 ${s.triggerCount} 次 · 累计伤害 <b style="color:#fde047;">${Math.round(s.totalDamage).toLocaleString()}</b>
            </div>
          </div>
        `;
      })
      .join('');

    this.modalBackdrop.innerHTML = `
      <div class="lego-panel modal-box" style="width:min(760px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title" style="color:${victory ? '#fde047' : '#fca5a5'};">
            ${victory ? '🏆 幻影忍者大捷 · 守护旋风古镇成功！' : '💥 力竭倒下 · 重整旋风再战！'}
          </h2>
          <span style="font-size:12px;color:var(--text-dim);">${ninja.name}</span>
        </div>
        <div class="modal-body modal-scrollable">
          ${
            sum?.devModeRun
              ? `<div class="dev-run-badge">🛠️ 开发者调试局 · 本局已隔离保护，未计入 Studs 与历史战绩</div>`
              : ''
          }
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px;">
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">作战时长</div>
              <div style="font-size:20px;font-weight:900;color:#fde047;">${formatSec(elapsed)}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">总击破数</div>
              <div style="font-size:20px;font-weight:900;">${kills.toLocaleString()}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">最高连击</div>
              <div style="font-size:20px;font-weight:900;color:#fb923c;">${maxCombo}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">收获 Studs</div>
              <div style="font-size:20px;font-weight:900;color:#fde047;">+${studsEarned.toLocaleString()}</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px;">
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">峰值 DPS</div>
              <div style="font-size:16px;font-weight:900;color:#38bdf8;">${(sum?.peakDps ?? 0).toLocaleString()}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">绝境逢生</div>
              <div style="font-size:16px;font-weight:900;color:#fde047;">${sum?.secondWindCount ?? 0} 次</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">盗宝骷髅</div>
              <div style="font-size:16px;font-weight:900;color:#fbbf24;">${sum?.goblinsKilled ?? 0} 只</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">${victory ? '心流导演' : '败因归因'}</div>
              <div style="font-size:13px;font-weight:900;color:${victory ? '#34d399' : '#fca5a5'};padding-top:2px;">
                ${
                  victory
                    ? sum?.flowDirectorEnabled
                      ? '心流开启'
                      : '固定曲线'
                    : sum?.defeatedBy || '暗影敌潮'
                }
              </div>
            </div>
          </div>

          <div class="build-block" style="margin-bottom:12px;">
            <div class="build-block-title">最终忍术构筑</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${skills
                .map((s) => {
                  const cfg = SKILLS[s.id];
                  return `<span style="padding:4px 10px;border-radius:8px;background:rgba(30,41,59,0.85);border:1px solid ${
                    s.isGolden ? '#fde047' : cfg.color
                  };font-size:12px;font-weight:800;">${cfg.name} Lv.${s.level}${s.isGolden ? ' ★黄金' : ''}</span>`;
                })
                .join('')}
              ${
                sum?.support
                  ? `<span style="padding:4px 10px;border-radius:8px;background:rgba(245,158,11,0.2);border:1px solid #fbbf24;font-size:12px;font-weight:800;">援护：${
                      SUPPORTS[sum.support].name
                    }</span>`
                  : ''
              }
            </div>
          </div>

          <div class="build-block" style="margin-bottom:16px;">
            <div class="build-block-title">本局元素连携战绩统计</div>
            ${
              activeSynHtml
                ? `<div class="synergy-stat-grid">${activeSynHtml}</div>`
                : '<div style="font-size:12px;color:var(--text-dim);">本局未触发元素连携，下次可尝试同时学习双元素忍术！</div>'
            }
          </div>

          <div style="display:flex;gap:12px;justify-content:flex-end;">
            <button type="button" class="btn-lego" data-sum-action="menu">🏠 返回主菜单（强化天赋）</button>
            <button type="button" class="btn-lego btn-lego-primary" data-sum-action="restart">⚔ 再来一局</button>
          </div>
        </div>
      </div>
    `;

    this.modalBackdrop.querySelector('[data-sum-action="menu"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onReturnToMenu();
    });
    this.modalBackdrop.querySelector('[data-sum-action="restart"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onRestart();
    });
  }

  // ------------------------------------------------------------
  // 系统设置弹窗（含镜距 0.7 ~ 1.4 滑块，显示百分比与米数）
  // ------------------------------------------------------------

  private renderSettingsModal(): void {
    const s = this.settings;
    const distMeters = Math.round(s.cameraDistance * 27);
    const distPct = Math.round(s.cameraDistance * 100);

    this.settingsBackdrop.innerHTML = `
      <div class="lego-panel modal-box" style="width:min(560px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">⚙ 系统设置</h2>
          <button type="button" class="btn-lego" data-set-close>完成</button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="settings-list">
            <div class="setting-row">
              <div>
                <div style="font-weight:800;">音效音量 (SFX)</div>
                <div style="font-size:11px;color:var(--text-dim);">乐高散架、圆钉拾取与技能音效</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <input type="range" class="setting-range" min="0" max="1" step="0.05" value="${s.sfxVolume}" data-set="sfxVolume" />
                <span style="width:40px;text-align:right;font-weight:800;" data-val="sfxVolume">${Math.round(s.sfxVolume * 100)}%</span>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">背景音乐音量 (BGM)</div>
                <div style="font-size:11px;color:var(--text-dim);">忍者摇滚主题曲与 Boss 战专属史诗配乐</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <input type="range" class="setting-range" min="0" max="1" step="0.05" value="${s.bgmVolume}" data-set="bgmVolume" />
                <span style="width:40px;text-align:right;font-weight:800;" data-val="bgmVolume">${Math.round(s.bgmVolume * 100)}%</span>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">俯视角镜距倍率</div>
                <div style="font-size:11px;color:var(--text-dim);">广域视野缩放 (0.55x ~ 2.0x，支持滚轮 / +/- / 捏合)</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <input type="range" class="setting-range" min="0.55" max="2.0" step="0.05" value="${s.cameraDistance}" data-set="cameraDistance" />
                <span style="min-width:78px;text-align:right;font-weight:800;color:#fde047;" data-val="cameraDistance">${distPct}% (${distMeters}m)</span>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">画面品质</div>
                <div style="font-size:11px;color:var(--text-dim);">阴影贴图精度与大气雾效</div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-lego ${s.quality === 'high' ? 'btn-lego-primary' : ''}" data-quality="high">高画质</button>
                <button type="button" class="btn-lego ${s.quality === 'low' ? 'btn-lego-primary' : ''}" data-quality="low">流畅</button>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">✨ 技能泛光特效 (Bloom)</div>
                <div style="font-size:11px;color:var(--text-dim);">让技能高光向周围扩散，关闭可提升流畅度</div>
              </div>
              <button type="button" class="btn-lego ${s.bloomEnabled ? 'btn-lego-jade' : ''}" data-toggle="bloomEnabled" aria-pressed="${s.bloomEnabled}">
                ${s.bloomEnabled ? '已开启' : '已关闭'}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">触屏虚拟摇杆</div>
                <div style="font-size:11px;color:var(--text-dim);">支持自动识别或强制开启调试</div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-lego ${s.showTouchControls === 'auto' ? 'btn-lego-primary' : ''}" data-touch="auto">自动</button>
                <button type="button" class="btn-lego ${s.showTouchControls === 'on' ? 'btn-lego-primary' : ''}" data-touch="on">开启</button>
                <button type="button" class="btn-lego ${s.showTouchControls === 'off' ? 'btn-lego-primary' : ''}" data-touch="off">关闭</button>
              </div>
            </div>

            <div class="setting-row">
              <div style="font-weight:800;">战斗伤害飘字</div>
              <button type="button" class="btn-lego ${s.showDamageNumbers ? 'btn-lego-jade' : ''}" data-toggle="showDamageNumbers">
                ${s.showDamageNumbers ? '已开启' : '已关闭'}
              </button>
            </div>

            <div class="setting-row">
              <div style="font-weight:800;">打击与连携屏幕震动</div>
              <button type="button" class="btn-lego ${s.screenShake ? 'btn-lego-jade' : ''}" data-toggle="screenShake">
                ${s.screenShake ? '已开启' : '已关闭'}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">温和心流导演 AI</div>
                <div style="font-size:11px;color:var(--text-dim);">0.8x~1.35x 软区间弹性调怪潮并保护升级爽窗</div>
              </div>
              <button type="button" class="btn-lego ${s.flowDirectorEnabled ? 'btn-lego-jade' : ''}" data-toggle="flowDirectorEnabled">
                ${s.flowDirectorEnabled ? '已开启' : '已关闭'}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">🎬 过场动画（出场 / Boss / 胜利）</div>
                <div style="font-size:11px;color:var(--text-dim);">优先播放对应过场视频，未放置时自动演播 3D 实时运镜</div>
              </div>
              <button type="button" class="btn-lego ${s.cinematicsEnabled ? 'btn-lego-jade' : ''}" data-toggle="cinematicsEnabled">
                ${s.cinematicsEnabled ? '已开启' : '已关闭'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.settingsBackdrop.querySelector('[data-set-close]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.closeSettings();
    });

    const emitChange = (): void => {
      this.callbacks.onUpdateSettings({ ...this.settings });
    };

    this.settingsBackdrop.querySelectorAll<HTMLInputElement>('[data-set]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.dataset.set as 'sfxVolume' | 'bgmVolume' | 'cameraDistance';
        const val = Number(input.value);
        this.settings[key] = val;
        const valEl = this.settingsBackdrop.querySelector<HTMLElement>(`[data-val="${key}"]`);
        if (valEl) {
          if (key === 'cameraDistance') {
            valEl.textContent = `${Math.round(val * 100)}% (${Math.round(val * 27)}m)`;
          } else {
            valEl.textContent = `${Math.round(val * 100)}%`;
          }
        }
        emitChange();
      });
    });

    this.settingsBackdrop.querySelectorAll<HTMLElement>('[data-quality]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onUiClick();
        const quality = btn.dataset.quality as 'high' | 'low';
        if (quality === this.settings.quality) return;
        this.settings.quality = quality;
        this.settings.bloomEnabled = quality === 'high';
        emitChange();
        this.renderSettingsModal();
      });
    });

    this.settingsBackdrop.querySelectorAll<HTMLElement>('[data-touch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onUiClick();
        this.settings.showTouchControls = btn.dataset.touch as 'auto' | 'on' | 'off';
        emitChange();
        this.renderSettingsModal();
      });
    });

    this.settingsBackdrop.querySelectorAll<HTMLElement>('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onUiClick();
        const key = btn.dataset.toggle as
          | 'bloomEnabled'
          | 'showDamageNumbers'
          | 'screenShake'
          | 'flowDirectorEnabled'
          | 'cinematicsEnabled';
        this.settings[key] = !this.settings[key];
        emitChange();
        this.renderSettingsModal();
      });
    });
  }

  public getCurrentPhase(): GamePhase {
    return this.currentPhase;
  }
}
