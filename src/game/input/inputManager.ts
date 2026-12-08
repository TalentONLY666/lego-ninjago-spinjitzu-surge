// ============================================================
// 双端操控输入管理器（桌面键鼠 + 移动端虚拟摇杆与触控按钮）
// ============================================================

import type { InputState } from '../types';

export type TouchMode = 'auto' | 'on' | 'off';

export class InputManager {
  private readonly container: HTMLElement;
  private readonly pressedKeys = new Set<string>();

  private dashPressed = false;
  private spinjitzuPressed = false;
  private interactPressed = false;
  private toggleMapPressed = false;
  private togglePausePressed = false;
  private pickCardIndex: 0 | 1 | 2 | null = null;
  private rerollPressed = false;
  private zoomDelta = 0;
  private resetZoomPressed = false;
  private lastPinchDist: number | null = null;

  // 虚拟摇杆状态
  private touchMode: TouchMode = 'auto';
  private activeTouchDetected = false;
  private inGame = false;
  private joyPointerId: number | null = null;
  private joyMoveX = 0;
  private joyMoveZ = 0;
  private joyOriginX = 0;
  private joyOriginY = 0;

  // 触控 DOM 元素
  private touchLayer: HTMLDivElement;
  private joyBase: HTMLDivElement;
  private joyStick: HTMLDivElement;
  private btnDash: HTMLButtonElement;
  private btnSpin: HTMLButtonElement;
  private btnInteract: HTMLButtonElement;
  private btnMap: HTMLButtonElement;
  private btnPause: HTMLButtonElement;

  private disposed = false;

  constructor(container: HTMLElement = document.body) {
    this.container = container;

    this.touchLayer = document.createElement('div');
    this.touchLayer.className = 'touch-controls-layer hidden';

    // 左下角虚拟摇杆
    this.joyBase = document.createElement('div');
    this.joyBase.className = 'touch-joystick-base';
    this.joyStick = document.createElement('div');
    this.joyStick.className = 'touch-joystick-knob';
    this.joyBase.appendChild(this.joyStick);

    // 右下角动作按键群
    const actionCluster = document.createElement('div');
    actionCluster.className = 'touch-action-cluster';

    this.btnInteract = this.createTouchButton('touch-btn touch-btn-interact', 'E', '互动');
    this.btnDash = this.createTouchButton('touch-btn touch-btn-dash', '⚡', '瞬步');
    this.btnSpin = this.createTouchButton('touch-btn touch-btn-spin', '旋', '旋风');

    actionCluster.appendChild(this.btnInteract);
    actionCluster.appendChild(this.btnDash);
    actionCluster.appendChild(this.btnSpin);

    // 右中上辅助按键（手机端方便触发 Tab 地图与 Esc 暂停）
    const utilCluster = document.createElement('div');
    utilCluster.className = 'touch-util-cluster';
    this.btnMap = this.createTouchButton('touch-util-btn', '图', '');
    this.btnPause = this.createTouchButton('touch-util-btn', '停', '');
    utilCluster.appendChild(this.btnMap);
    utilCluster.appendChild(this.btnPause);

    this.touchLayer.appendChild(this.joyBase);
    this.touchLayer.appendChild(actionCluster);
    this.touchLayer.appendChild(utilCluster);
    this.container.appendChild(this.touchLayer);

    this.bindDesktopEvents();
    this.bindTouchEvents();
    this.updateTouchVisibility();
  }

  /** 设置触控显示模式 */
  public setTouchMode(mode: TouchMode): void {
    this.touchMode = mode;
    this.updateTouchVisibility();
  }

  /** 设置是否处于游戏进行中状态（非菜单/弹窗时显示虚拟摇杆） */
  public setInGame(inGame: boolean): void {
    this.inGame = inGame;
    if (!inGame) {
      this.resetJoystick();
    }
    this.updateTouchVisibility();
  }

  /** 更新触控按钮视觉状态（可选调用：提示旋风就绪与靠近设施高亮） */
  public setTouchButtonHints(spinReady: boolean, canInteract: boolean): void {
    this.btnSpin.classList.toggle('is-ready', spinReady);
    this.btnInteract.classList.toggle('is-ready', canInteract);
  }

  /** 按帧提取并重置边沿触发输入 */
  public consumeInput(): InputState {
    let moveX = 0;
    let moveZ = 0;

    if (this.pressedKeys.has('KeyA') || this.pressedKeys.has('ArrowLeft')) moveX -= 1;
    if (this.pressedKeys.has('KeyD') || this.pressedKeys.has('ArrowRight')) moveX += 1;
    if (this.pressedKeys.has('KeyW') || this.pressedKeys.has('ArrowUp')) moveZ -= 1;
    if (this.pressedKeys.has('KeyS') || this.pressedKeys.has('ArrowDown')) moveZ += 1;

    // 合并键盘与虚拟摇杆方向
    if (Math.abs(this.joyMoveX) > 0.01 || Math.abs(this.joyMoveZ) > 0.01) {
      moveX += this.joyMoveX;
      moveZ += this.joyMoveZ;
    }

    const len = Math.hypot(moveX, moveZ);
    if (len > 1) {
      moveX /= len;
      moveZ /= len;
    }

    const state: InputState = {
      moveX,
      moveZ,
      dashPressed: this.dashPressed,
      spinjitzuPressed: this.spinjitzuPressed,
      interactPressed: this.interactPressed,
      toggleMapPressed: this.toggleMapPressed,
      togglePausePressed: this.togglePausePressed,
      pickCardIndex: this.pickCardIndex,
      rerollPressed: this.rerollPressed,
      zoomDelta: this.zoomDelta,
      resetZoomPressed: this.resetZoomPressed,
    };

    // 清零一次性边沿触发量
    this.dashPressed = false;
    this.spinjitzuPressed = false;
    this.interactPressed = false;
    this.toggleMapPressed = false;
    this.togglePausePressed = false;
    this.pickCardIndex = null;
    this.rerollPressed = false;
    this.zoomDelta = 0;
    this.resetZoomPressed = false;

    return state;
  }

  /** 清理事件监听与 DOM */
  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onWindowBlur);
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('pointerdown', this.onGlobalPointerDown);
    window.removeEventListener('touchstart', this.onTouchPinchStart);
    window.removeEventListener('touchmove', this.onTouchPinchMove);
    window.removeEventListener('touchend', this.onTouchPinchEnd);
    window.removeEventListener('touchcancel', this.onTouchPinchEnd);

    this.container.classList.remove('has-touch-controls');
    this.touchLayer.remove();
  }

  // ------------------------------------------------------------
  // 内部：桌面键鼠监听
  // ------------------------------------------------------------

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    const code = e.code;

    // 阻止 Tab 切换焦点与方向键/空格滚动页面
    if (
      code === 'Tab' ||
      code === 'Space' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      e.preventDefault();
    }

    // 在表单输入框内输入时不触发快捷键
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
      if (code === 'Escape') {
        target.blur();
      }
      return;
    }

    this.pressedKeys.add(code);
    if (this.activeTouchDetected && this.touchMode === 'auto') {
      this.activeTouchDetected = false;
      this.updateTouchVisibility();
    }
    if (e.repeat) return;

    switch (code) {
      case 'Space':
      case 'ShiftLeft':
      case 'ShiftRight':
        this.dashPressed = true;
        break;
      case 'KeyQ':
        this.spinjitzuPressed = true;
        break;
      case 'KeyE':
        this.interactPressed = true;
        break;
      case 'Tab':
        this.toggleMapPressed = true;
        break;
      case 'Escape':
      case 'KeyP':
        this.togglePausePressed = true;
        break;
      case 'Digit1':
      case 'Numpad1':
        this.pickCardIndex = 0;
        break;
      case 'Digit2':
      case 'Numpad2':
        this.pickCardIndex = 1;
        break;
      case 'Digit3':
      case 'Numpad3':
        this.pickCardIndex = 2;
        break;
      case 'KeyR':
        this.rerollPressed = true;
        break;
      case 'Equal':
      case 'NumpadAdd':
        this.zoomDelta -= 0.14;
        break;
      case 'Minus':
      case 'NumpadSubtract':
        this.zoomDelta += 0.14;
        break;
      case 'Digit0':
      case 'Numpad0':
        this.resetZoomPressed = true;
        break;
      default:
        break;
    }
  };

  private readonly onKeyUp = (e: KeyboardEvent): void => {
    this.pressedKeys.delete(e.code);
  };

  private readonly onWindowBlur = (): void => {
    this.pressedKeys.clear();
    this.resetJoystick();
  };

  private readonly onWheel = (e: WheelEvent): void => {
    const target = e.target as HTMLElement | null;
    // 若鼠标位于可滚动弹窗内，不劫持滚轮缩放镜距
    if (target && target.closest('.modal-scrollable')) {
      return;
    }
    const dir = Math.sign(e.deltaY);
    if (dir !== 0) {
      this.zoomDelta += dir * 0.08;
    }
  };

  private readonly onTouchPinchStart = (e: TouchEvent): void => {
    if (!this.inGame || e.touches.length !== 2) {
      this.lastPinchDist = null;
      return;
    }
    const t0 = e.touches[0];
    const t1 = e.touches[1];
    this.lastPinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
  };

  private readonly onTouchPinchMove = (e: TouchEvent): void => {
    if (!this.inGame || e.touches.length !== 2) {
      this.lastPinchDist = null;
      return;
    }
    const t0 = e.touches[0];
    const t1 = e.touches[1];
    const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
    if (this.lastPinchDist !== null && dist > 10) {
      const diff = dist - this.lastPinchDist;
      if (Math.abs(diff) > 1.5) {
        // 双指张开拉近(-)、双指捏合拉远(+)
        this.zoomDelta -= diff * 0.0055;
      }
    }
    this.lastPinchDist = dist;
  };

  private readonly onTouchPinchEnd = (e: TouchEvent): void => {
    if (e.touches.length < 2) {
      this.lastPinchDist = null;
    }
  };

  private readonly onGlobalPointerDown = (e: PointerEvent): void => {
    if (this.touchMode !== 'auto') return;
    if (e.pointerType === 'touch') {
      if (!this.activeTouchDetected) {
        this.activeTouchDetected = true;
        this.updateTouchVisibility();
      }
    } else if (e.pointerType === 'mouse') {
      if (this.activeTouchDetected) {
        this.activeTouchDetected = false;
        this.updateTouchVisibility();
      }
    }
  };

  private bindDesktopEvents(): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onWindowBlur);
    window.addEventListener('wheel', this.onWheel, { passive: true });
    window.addEventListener('pointerdown', this.onGlobalPointerDown, { passive: true });
    window.addEventListener('touchstart', this.onTouchPinchStart, { passive: true });
    window.addEventListener('touchmove', this.onTouchPinchMove, { passive: true });
    window.addEventListener('touchend', this.onTouchPinchEnd, { passive: true });
    window.addEventListener('touchcancel', this.onTouchPinchEnd, { passive: true });
  }

  // ------------------------------------------------------------
  // 内部：虚拟摇杆与触控按钮
  // ------------------------------------------------------------

  private createTouchButton(className: string, symbol: string, label: string): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = className;
    const iconSpan = document.createElement('span');
    iconSpan.className = 'touch-btn-icon';
    iconSpan.textContent = symbol;
    btn.appendChild(iconSpan);

    if (label) {
      const labelSpan = document.createElement('span');
      labelSpan.className = 'touch-btn-label';
      labelSpan.textContent = label;
      btn.appendChild(labelSpan);
    }
    return btn;
  }

  private bindTouchEvents(): void {
    const maxRadius = 46;

    this.joyBase.addEventListener('pointerdown', (e: PointerEvent) => {
      if (this.joyPointerId !== null) return;
      e.preventDefault();
      this.joyPointerId = e.pointerId;
      this.joyBase.setPointerCapture(e.pointerId);
      const rect = this.joyBase.getBoundingClientRect();
      this.joyOriginX = rect.left + rect.width / 2;
      this.joyOriginY = rect.top + rect.height / 2;
      this.joyBase.classList.add('is-active');
      this.updateJoystickFromPoint(e.clientX, e.clientY, maxRadius);
    });

    this.joyBase.addEventListener('pointermove', (e: PointerEvent) => {
      if (e.pointerId !== this.joyPointerId) return;
      e.preventDefault();
      this.updateJoystickFromPoint(e.clientX, e.clientY, maxRadius);
    });

    const endJoystick = (e: PointerEvent): void => {
      if (e.pointerId !== this.joyPointerId) return;
      this.resetJoystick();
    };
    this.joyBase.addEventListener('pointerup', endJoystick);
    this.joyBase.addEventListener('pointercancel', endJoystick);

    const bindAction = (btn: HTMLButtonElement, onPress: () => void): void => {
      btn.addEventListener('pointerdown', (e: PointerEvent) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.add('is-pressed');
        onPress();
      });
      const release = (): void => {
        btn.classList.remove('is-pressed');
      };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('pointerleave', release);
    };

    bindAction(this.btnDash, () => {
      this.dashPressed = true;
    });
    bindAction(this.btnSpin, () => {
      this.spinjitzuPressed = true;
    });
    bindAction(this.btnInteract, () => {
      this.interactPressed = true;
    });
    bindAction(this.btnMap, () => {
      this.toggleMapPressed = true;
    });
    bindAction(this.btnPause, () => {
      this.togglePausePressed = true;
    });
  }

  private updateJoystickFromPoint(clientX: number, clientY: number, maxRadius: number): void {
    const dx = clientX - this.joyOriginX;
    const dy = clientY - this.joyOriginY;
    const dist = Math.hypot(dx, dy);
    const clampedDist = Math.min(dist, maxRadius);
    const angle = Math.atan2(dy, dx);

    const offsetX = Math.cos(angle) * clampedDist;
    const offsetY = Math.sin(angle) * clampedDist;
    this.joyStick.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;

    const norm = clampedDist / maxRadius;
    if (norm < 0.12) {
      this.joyMoveX = 0;
      this.joyMoveZ = 0;
    } else {
      const scaled = (norm - 0.12) / 0.88;
      this.joyMoveX = Math.cos(angle) * scaled;
      this.joyMoveZ = Math.sin(angle) * scaled;
    }
  }

  private resetJoystick(): void {
    this.joyPointerId = null;
    this.joyMoveX = 0;
    this.joyMoveZ = 0;
    this.joyBase.classList.remove('is-active');
    this.joyStick.style.transform = 'translate(0px, 0px)';
  }

  private isTouchEnabled(): boolean {
    if (this.touchMode === 'on') return true;
    if (this.touchMode === 'off') return false;
    if (typeof window === 'undefined') return false;
    if (this.activeTouchDetected) return true;
    const coarse = window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false;
    const anyFine = window.matchMedia ? window.matchMedia('(any-pointer: fine)').matches : false;
    return coarse && !anyFine;
  }

  private updateTouchVisibility(): void {
    const visible = this.inGame && this.isTouchEnabled();
    this.touchLayer.classList.toggle('hidden', !visible);
    this.container.classList.toggle('has-touch-controls', visible);
  }
}
