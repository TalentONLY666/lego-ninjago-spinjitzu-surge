// ============================================================
// UI 统一门面管理器：聚合主菜单、战斗 HUD、各类弹窗、战术地图与教学手册
// ============================================================

import type * as THREE from 'three';
import type {
  CustomDifficultyConfig,
  DamageNumberEvent,
  DifficultyId,
  GameMode,
  GamePhase,
  GameSettings,
  HudSnapshot,
  MetaSaveData,
  NinjaId,
  PlayerDamageInfo,
  PlayerState,
  UpgradeTalentId,
} from '../game/types';
import { GameHudView } from './hud';
import { ManualModal } from './manual';
import { MainMenuView } from './menus';
import { GameModalsView } from './modals';
import { TacticalMapModal } from './tacticalMap';

export interface UICallbacks {
  onStartRun(mode: GameMode, difficulty: DifficultyId, ninjaId: NinjaId): void;
  onResume(): void;
  onRestart(): void;
  onReturnToMenu(): void;
  onPickUpgrade(index: 0 | 1 | 2): void;
  onRerollUpgrades(): void;
  onPickSupport(index: 0 | 1 | 2): void;
  onToggleMap(): void;
  onTogglePause(): void;
  onUpdateSettings(settings: GameSettings): void;
  onToggleFlowDirector(enabled: boolean): void;
  onUpdateCustomDifficulty(partial: Partial<CustomDifficultyConfig>): void;
  onResetCustomDifficulty(): void;
  onZoomStep(delta: number): void;
  onZoomReset(): void;
  onUpgradeTalent(id: UpgradeTalentId): void;
  onRefundTalents(): void;
  onPlayUiSfx?: () => void;
}

export class UIManager {
  private readonly root: HTMLDivElement;
  private readonly callbacks: UICallbacks;

  private readonly mainMenu: MainMenuView;
  private readonly hud: GameHudView;
  private readonly modals: GameModalsView;
  private readonly tacticalMap: TacticalMapModal;
  private readonly manual: ManualModal;

  private showDamageNumbers = true;

  constructor(container: HTMLElement, initialSave: MetaSaveData, callbacks: UICallbacks) {
    this.callbacks = callbacks;
    this.showDamageNumbers = initialSave.settings.showDamageNumbers;

    this.root = document.createElement('div');
    this.root.className = 'ui-root';
    container.appendChild(this.root);

    const playUi = (): void => {
      this.callbacks.onPlayUiSfx?.();
    };

    this.mainMenu = new MainMenuView(this.root, initialSave, {
      onStartRun: (mode, diff, ninja) => this.callbacks.onStartRun(mode, diff, ninja),
      onToggleFlowDirector: (enabled) => this.callbacks.onToggleFlowDirector(enabled),
      onUpdateCustomDifficulty: (partial) => this.callbacks.onUpdateCustomDifficulty(partial),
      onResetCustomDifficulty: () => this.callbacks.onResetCustomDifficulty(),
      onUpgradeTalent: (id) => this.callbacks.onUpgradeTalent(id),
      onRefundTalents: () => this.callbacks.onRefundTalents(),
      onOpenManual: () => this.openManual(0),
      onOpenSettings: () => this.openSettings(),
      onUiClick: playUi,
    });

    this.hud = new GameHudView(this.root, {
      onToggleMap: () => this.callbacks.onToggleMap(),
      onTogglePause: () => this.callbacks.onTogglePause(),
      onZoomStep: (delta) => this.callbacks.onZoomStep(delta),
      onZoomReset: () => this.callbacks.onZoomReset(),
      onUiClick: playUi,
    });

    this.modals = new GameModalsView(this.root, initialSave.settings, {
      onResume: () => this.callbacks.onResume(),
      onRestart: () => this.callbacks.onRestart(),
      onReturnToMenu: () => this.callbacks.onReturnToMenu(),
      onPickUpgrade: (idx) => this.callbacks.onPickUpgrade(idx),
      onRerollUpgrades: () => this.callbacks.onRerollUpgrades(),
      onPickSupport: (idx) => this.callbacks.onPickSupport(idx),
      onOpenMap: () => this.callbacks.onToggleMap(),
      onOpenManual: () => this.openManual(0),
      onUpdateSettings: (settings) => {
        this.showDamageNumbers = settings.showDamageNumbers;
        this.callbacks.onUpdateSettings(settings);
      },
      onUiClick: playUi,
    });

    this.tacticalMap = new TacticalMapModal(this.root, {
      onClose: () => this.callbacks.onToggleMap(),
      onUiClick: playUi,
    });

    this.manual = new ManualModal(this.root, {
      onUiClick: playUi,
    });

    this.showScreen('menu');
  }

  /** 切换当前核心界面阶段 */
  public showScreen(phase: GamePhase): void {
    const isMenu = phase === 'menu';
    this.mainMenu.setVisible(isMenu);
    this.hud.setVisible(!isMenu);
    this.tacticalMap.setVisible(phase === 'map');

    if (isMenu || phase === 'playing' || phase === 'map') {
      this.modals.hidePhaseModal();
    }
    if (isMenu) {
      this.hud.clearDamageNumbers();
    }
  }

  /** 刷新本地存档数据（主菜单 Studs / 天赋 / 战绩与设置同步） */
  public setSaveData(save: MetaSaveData): void {
    this.showDamageNumbers = save.settings.showDamageNumbers;
    this.mainMenu.setSaveData(save);
    this.modals.setSettings(save.settings);
  }

  /** 每帧或状态变更时同步 HUD 与对应弹窗视图 */
  public updateHud(snapshot: HudSnapshot): void {
    this.showScreen(snapshot.phase);
    if (snapshot.phase === 'menu') return;

    this.hud.update(snapshot);
    this.modals.sync(snapshot);
    if (snapshot.phase === 'map') {
      this.tacticalMap.render(snapshot);
    }
  }

  /** 触发屏幕投影伤害飘字 */
  public spawnDamageNumber(
    evt: DamageNumberEvent,
    camera: THREE.Camera,
    width: number,
    height: number
  ): void {
    if (!this.showDamageNumbers) return;
    this.hud.spawnDamageNumber(evt, camera, width, height);
  }

  /** 触发屏幕与血条受击反馈 */
  public triggerHitFeedback(info: PlayerDamageInfo): void {
    this.hud.triggerHitFeedback(info);
  }

  /** 更新角色头顶微型红血条 */
  public updateWorldPlayerHp(
    player: PlayerState,
    camera: THREE.Camera,
    width: number,
    height: number
  ): void {
    this.hud.updateWorldPlayerHp(player, camera, width, height);
  }

  /** 驱动飘字上升淡出动画 */
  public renderDamageNumbers(
    dt: number,
    camera: THREE.Camera,
    width: number,
    height: number
  ): void {
    if (!this.showDamageNumbers) {
      this.hud.clearDamageNumbers();
      return;
    }
    this.hud.updateDamageNumbers(dt, camera, width, height);
  }

  public clearDamageNumbers(): void {
    this.hud.clearDamageNumbers();
  }

  /** 随时打开操作与机制教学手册 */
  public openManual(tabIndex = 0): void {
    this.manual.open(tabIndex);
  }

  /** 打开系统设置弹窗 */
  public openSettings(): void {
    this.modals.openSettings();
  }

  /** 是否存在覆盖子弹窗（如教学手册或系统设置）处于打开状态 */
  public hasOverlayOpen(): boolean {
    return this.manual.isOpen() || this.modals.isSettingsOpen();
  }

  /** 关闭顶部覆盖子弹窗（返回 true 表示消费了一次关闭操作） */
  public closeTopOverlay(): boolean {
    if (this.manual.isOpen()) {
      this.manual.close();
      return true;
    }
    if (this.modals.isSettingsOpen()) {
      this.modals.closeSettings();
      return true;
    }
    return false;
  }

  public dispose(): void {
    this.mainMenu.dispose();
    this.hud.dispose();
    this.modals.dispose();
    this.tacticalMap.dispose();
    this.manual.dispose();
    this.root.remove();
  }
}
