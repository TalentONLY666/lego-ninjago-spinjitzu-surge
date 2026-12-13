import {
  CINEMATIC_SLOT_META,
  CINEMATIC_SLOT_ORDER,
  ZONES,
} from '../game/config';
import type {
  BossKind,
  CinematicSlotId,
  DevStudioKeyframe,
  DevStudioPose,
  DevStudioState,
  GamePhase,
} from '../game/types';

export interface DevStudioCallbacks {
  onExitStudio(): void;
  onSelectSlot(slotId: CinematicSlotId): void;
  onSelectZone(zoneId: string): void;
  onSelectPose(pose: DevStudioPose): void;
  onToggleFrozen(): void;
  onApplyKeyframe(kf: Exclude<DevStudioKeyframe, 'custom'>): void;
  onResetCamera(): void;
  onCaptureCurrent(): void;
  onCapturePair(): void;
  onPreview3D(): void;
  onPreviewBest(): void;
  onBindLocalVideo(slotId: CinematicSlotId, file: File): void;
  onClearLocalVideo(slotId: CinematicSlotId): void;
  // 局内调试操作
  onDevSpawnBoss(bossKind: BossKind): void;
  onDevTriggerVictory(): void;
  onDevToggleGodMode(): void;
  onDevLevelUp(): void;
  onDevDamageBoss(): void;
  onDevCaptureBattle1080p(): void;
  onUiClick(): void;
}

const POSE_LABELS: ReadonlyArray<{ id: DevStudioPose; label: string }> = [
  { id: 'idle', label: '站立待机' },
  { id: 'run', label: '疾跑冲锋' },
  { id: 'dash', label: '瞬步挥刃' },
  { id: 'spinjitzu', label: '旋风发光' },
  { id: 'victory', label: '跳跃欢呼' },
  { id: 'boss_roar', label: 'Boss 威慑' },
];

/**
 * 开发者摄影棚侧边控制台 + 局内可折叠调试条：
 * - 摄影棚模式：支持 13 个过场主题预设、6 街区切换、姿势与定格、首尾帧切换、1080p 导出与本地 MP4 拖入试播
 * - 局内调试条：仅开发者模式解锁后在 playing 阶段展示
 */
export class DevStudioView {
  private readonly studioRoot: HTMLDivElement;
  private readonly battleBarRoot: HTMLDivElement;
  private readonly callbacks: DevStudioCallbacks;

  private devModeEnabled = false;
  private currentPhase: GamePhase = 'menu';
  private panelHidden = false;
  private battleBarExpanded = false;
  private godMode = false;
  private studioState: DevStudioState | null = null;

  constructor(parent: HTMLElement, callbacks: DevStudioCallbacks) {
    this.callbacks = callbacks;

    this.studioRoot = document.createElement('div');
    this.studioRoot.className = 'dev-studio-overlay hidden';
    parent.appendChild(this.studioRoot);

    this.battleBarRoot = document.createElement('div');
    this.battleBarRoot.className = 'dev-battle-bar hidden';
    parent.appendChild(this.battleBarRoot);
  }

  public setDevModeEnabled(enabled: boolean): void {
    if (this.devModeEnabled === enabled) return;
    this.devModeEnabled = enabled;
    this.updateVisibility();
  }

  public setGodMode(enabled: boolean): void {
    if (this.godMode === enabled) return;
    this.godMode = enabled;
    if (this.devModeEnabled && this.currentPhase === 'playing') {
      this.renderBattleBar();
    }
  }

  public setPhase(phase: GamePhase): void {
    if (this.currentPhase === phase) return;
    this.currentPhase = phase;
    this.updateVisibility();
  }

  public updateStudioState(state: DevStudioState): void {
    this.studioState = state;
    if (this.currentPhase === 'dev_studio') {
      this.renderStudioPanel();
    }
  }

  private updateVisibility(): void {
    const showStudio = this.devModeEnabled && this.currentPhase === 'dev_studio';
    this.studioRoot.classList.toggle('hidden', !showStudio);
    if (showStudio && this.studioState) {
      this.renderStudioPanel();
    }

    const showBattleBar = this.devModeEnabled && this.currentPhase === 'playing';
    this.battleBarRoot.classList.toggle('hidden', !showBattleBar);
    if (showBattleBar) {
      this.renderBattleBar();
    }
  }

  // ------------------------------------------------------------
  // 摄影棚控制台渲染
  // ------------------------------------------------------------

  private renderStudioPanel(): void {
    const st = this.studioState;
    if (!st) return;

    if (this.panelHidden) {
      this.studioRoot.innerHTML = `
        <div class="dev-studio-collapsed-bar">
          <button type="button" class="btn-lego btn-lego-primary" data-ds="show-panel">👁 显示摄影棚控制台</button>
          <button type="button" class="btn-lego btn-lego-jade" data-ds="cap-cur">📸 拍当前帧 1080p</button>
        </div>
      `;
      this.studioRoot.querySelector('[data-ds="show-panel"]')?.addEventListener('click', () => {
        this.callbacks.onUiClick();
        this.panelHidden = false;
        this.renderStudioPanel();
      });
      this.studioRoot.querySelector('[data-ds="cap-cur"]')?.addEventListener('click', () => {
        this.callbacks.onUiClick();
        this.callbacks.onCaptureCurrent();
      });
      return;
    }

    const meta = CINEMATIC_SLOT_META[st.slotId];
    const introSlots = CINEMATIC_SLOT_ORDER.filter((id) => CINEMATIC_SLOT_META[id].kind === 'intro');
    const bossSlots = CINEMATIC_SLOT_ORDER.filter((id) => CINEMATIC_SLOT_META[id].kind === 'boss_intro');
    const victorySlots = CINEMATIC_SLOT_ORDER.filter((id) => CINEMATIC_SLOT_META[id].kind === 'victory');

    const videoStatusLabel =
      st.videoSourceKind === 'local_override'
        ? `🟡 本地试播：${st.videoFileName}`
        : st.videoSourceKind === 'slot_file'
          ? `🟢 已加载内置视频：${st.videoFileName}`
          : st.videoSourceKind === 'fallback_file'
            ? `🔵 使用通用视频回退：${st.videoFileName}`
            : '🎥 使用 3D 实时运镜兜底';

    const renderSlotChips = (ids: CinematicSlotId[]): string =>
      ids
        .map((id) => {
          const item = CINEMATIC_SLOT_META[id];
          const active = id === st.slotId ? 'is-selected' : '';
          return `<button type="button" class="dev-chip ${active}" data-ds-slot="${id}" style="--chip-accent:${item.accentColor};">${item.label}</button>`;
        })
        .join('');

    this.studioRoot.innerHTML = `
      <div class="dev-studio-sidebar lego-panel">
        <div class="lego-studs-strip"></div>
        <div class="dev-studio-header">
          <div>
            <div style="font-size:15px;font-weight:900;color:#fde047;">🎬 开发者过场摄影棚</div>
            <div style="font-size:11px;color:var(--text-dim);">目标路径：<code>public/videos/${st.expectedFileName}</code></div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-lego" data-ds="hide-panel" title="隐藏面板方便纯画面构图">👁 隐</button>
            <button type="button" class="btn-lego" data-ds="exit">← 返回</button>
          </div>
        </div>

        <div class="dev-studio-scroll">
          <div class="dev-status-banner">${st.statusMessage}</div>

          <div class="dev-block">
            <div class="dev-block-title">1. 选择 13 个过场主题预设</div>
            <div class="dev-sub-label">英雄开局出场 (5)</div>
            <div class="dev-chip-grid">${renderSlotChips(introSlots)}</div>
            <div class="dev-sub-label" style="margin-top:6px;">阶段 Boss 登场 (3)</div>
            <div class="dev-chip-grid">${renderSlotChips(bossSlots)}</div>
            <div class="dev-sub-label" style="margin-top:6px;">决战胜利凯旋 (5)</div>
            <div class="dev-chip-grid">${renderSlotChips(victorySlots)}</div>
          </div>

          <div class="dev-block">
            <div class="dev-block-title">2. 场景街区与动作姿势</div>
            <div class="dev-chip-grid">
              ${ZONES.map(
                (z) =>
                  `<button type="button" class="dev-chip ${z.id === st.zoneId ? 'is-selected' : ''}" data-ds-zone="${z.id}" style="--chip-accent:${z.themeColor};">${z.name}</button>`,
              ).join('')}
            </div>
            <div class="dev-chip-grid" style="margin-top:6px;">
              ${POSE_LABELS.map(
                (p) =>
                  `<button type="button" class="dev-chip ${p.id === st.pose ? 'is-selected' : ''}" data-ds-pose="${p.id}">${p.label}</button>`,
              ).join('')}
              <button type="button" class="dev-chip ${st.frozen ? 'is-selected' : ''}" data-ds="toggle-freeze">
                ${st.frozen ? '▶ 恢复动作' : '⏸ 定格当前帧'}
              </button>
            </div>
          </div>

          <div class="dev-block">
            <div class="dev-block-title">3. 首尾帧机位与 1920×1080 导出</div>
            <div style="font-size:11px;color:var(--text-dim);margin-bottom:6px;">
              左键拖拽旋转 · 滚轮缩放(${st.distance.toFixed(1)}m) · 右键调构图高度
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-lego ${st.keyframe === 'start' ? 'btn-lego-primary' : ''}" data-ds="kf-start">🎯 首帧机位</button>
              <button type="button" class="btn-lego ${st.keyframe === 'end' ? 'btn-lego-primary' : ''}" data-ds="kf-end">🏁 尾帧机位</button>
              <button type="button" class="btn-lego" data-ds="kf-reset">↺ 复位</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-lego btn-lego-jade" data-ds="cap-cur">📸 拍当前帧 (1080p)</button>
              <button type="button" class="btn-lego btn-lego-primary" data-ds="cap-pair">📸 连拍首帧+尾帧</button>
            </div>
          </div>

          <div class="dev-block">
            <div class="dev-block-title">4. 过场动画试播与本地 MP4 校验</div>
            <div style="font-size:11px;color:#cbd5e1;margin-bottom:6px;">
              当前槽位状态：<b>${videoStatusLabel}</b>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-lego" data-ds="preview-3d">▶ 预览 3D 兜底动画</button>
              <button type="button" class="btn-lego btn-lego-primary" data-ds="preview-best">🎬 试播当前优先过场</button>
              ${
                st.videoSourceKind === 'local_override'
                  ? '<button type="button" class="btn-lego" data-ds="clear-video">✕ 清除本地视频</button>'
                  : ''
              }
            </div>
            <label class="dev-dropzone" data-ds-drop>
              <input type="file" accept="video/mp4,video/webm" style="display:none;" data-ds-file />
              <span>📂 点击选择或直接拖入本地 <b>.mp4 / .webm</b> 试播「${meta.label}」</span>
            </label>
          </div>
        </div>
      </div>
    `;

    this.bindStudioEvents(st.slotId);
  }

  private bindStudioEvents(slotId: CinematicSlotId): void {
    this.studioRoot.querySelector('[data-ds="exit"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onExitStudio();
    });

    this.studioRoot.querySelector('[data-ds="hide-panel"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.panelHidden = true;
      this.renderStudioPanel();
    });

    this.studioRoot.querySelectorAll<HTMLElement>('[data-ds-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onUiClick();
        this.callbacks.onSelectSlot(btn.dataset.dsSlot as CinematicSlotId);
      });
    });

    this.studioRoot.querySelectorAll<HTMLElement>('[data-ds-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onUiClick();
        this.callbacks.onSelectZone(btn.dataset.dsZone as string);
      });
    });

    this.studioRoot.querySelectorAll<HTMLElement>('[data-ds-pose]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onUiClick();
        this.callbacks.onSelectPose(btn.dataset.dsPose as DevStudioPose);
      });
    });

    this.studioRoot.querySelector('[data-ds="toggle-freeze"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onToggleFrozen();
    });

    this.studioRoot.querySelector('[data-ds="kf-start"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onApplyKeyframe('start');
    });

    this.studioRoot.querySelector('[data-ds="kf-end"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onApplyKeyframe('end');
    });

    this.studioRoot.querySelector('[data-ds="kf-reset"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onResetCamera();
    });

    this.studioRoot.querySelector('[data-ds="cap-cur"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onCaptureCurrent();
    });

    this.studioRoot.querySelector('[data-ds="cap-pair"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onCapturePair();
    });

    this.studioRoot.querySelector('[data-ds="preview-3d"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onPreview3D();
    });

    this.studioRoot.querySelector('[data-ds="preview-best"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onPreviewBest();
    });

    this.studioRoot.querySelector('[data-ds="clear-video"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onClearLocalVideo(slotId);
    });

    const fileInput = this.studioRoot.querySelector<HTMLInputElement>('[data-ds-file]');
    const dropZone = this.studioRoot.querySelector<HTMLElement>('[data-ds-drop]');

    fileInput?.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (file) {
        this.callbacks.onBindLocalVideo(slotId, file);
      }
    });

    if (dropZone) {
      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('is-dragover');
      });
      dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('is-dragover');
      });
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('is-dragover');
        const file = e.dataTransfer?.files?.[0];
        if (file) {
          this.callbacks.onBindLocalVideo(slotId, file);
        }
      });
    }
  }

  // ------------------------------------------------------------
  // 局内可折叠调试条
  // ------------------------------------------------------------

  private renderBattleBar(): void {
    this.battleBarRoot.innerHTML = `
      <div class="dev-battle-pill">
        <button type="button" class="btn-lego ${this.battleBarExpanded ? 'btn-lego-primary' : ''}" data-db="toggle">
          🛠️ DEV ${this.battleBarExpanded ? '▴' : '▾'}
        </button>
        ${
          this.battleBarExpanded
            ? `
          <div class="dev-battle-drawer">
            <button type="button" class="dev-chip" data-db="boss_samukai">💀 召萨穆凯</button>
            <button type="button" class="dev-chip" data-db="boss_pythor">🐍 召派梭</button>
            <button type="button" class="dev-chip" data-db="boss_garmadon">👑 召加满都</button>
            <button type="button" class="dev-chip" data-db="victory">🏆 一键胜利</button>
            <button type="button" class="dev-chip ${this.godMode ? 'is-selected' : ''}" data-db="god">
              🛡 无敌: ${this.godMode ? '开' : '关'}
            </button>
            <button type="button" class="dev-chip" data-db="levelup">⬆ 升1级</button>
            <button type="button" class="dev-chip" data-db="dmg-boss">⚡ 削Boss35%血</button>
            <button type="button" class="dev-chip" data-db="shot">📸 无UI截图</button>
          </div>
        `
            : ''
        }
      </div>
    `;

    this.battleBarRoot.querySelector('[data-db="toggle"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.battleBarExpanded = !this.battleBarExpanded;
      this.renderBattleBar();
    });

    this.battleBarRoot.querySelector('[data-db="boss_samukai"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevSpawnBoss('boss_samukai');
    });
    this.battleBarRoot.querySelector('[data-db="boss_pythor"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevSpawnBoss('boss_pythor');
    });
    this.battleBarRoot.querySelector('[data-db="boss_garmadon"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevSpawnBoss('boss_garmadon');
    });
    this.battleBarRoot.querySelector('[data-db="victory"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevTriggerVictory();
    });
    this.battleBarRoot.querySelector('[data-db="god"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevToggleGodMode();
    });
    this.battleBarRoot.querySelector('[data-db="levelup"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevLevelUp();
    });
    this.battleBarRoot.querySelector('[data-db="dmg-boss"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevDamageBoss();
    });
    this.battleBarRoot.querySelector('[data-db="shot"]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onDevCaptureBattle1080p();
    });
  }

  public dispose(): void {
    this.studioRoot.remove();
    this.battleBarRoot.remove();
  }
}
