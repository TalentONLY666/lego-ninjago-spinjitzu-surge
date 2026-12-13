import type { CinematicOverlayBridge } from '../game/cinematic/CinematicDirector';
import type { CinematicRequest } from '../game/types';

/**
 * 电影宽屏过场覆盖层：
 * - 支持全屏 16:9 <video> 播放与 3D 实时过场双模式
 * - 带上下电影黑边、乐高名牌字幕、进度条及 Space/ESC/点击跳过
 */
export class CinematicOverlay implements CinematicOverlayBridge {
  private readonly root: HTMLDivElement;
  private readonly videoEl: HTMLVideoElement;
  private readonly badgeEl: HTMLDivElement;
  private readonly titleEl: HTMLDivElement;
  private readonly subtitleEl: HTMLDivElement;
  private readonly accentBarEl: HTMLDivElement;
  private readonly progressFillEl: HTMLDivElement;
  private readonly modeTagEl: HTMLSpanElement;
  private readonly skipBtn: HTMLButtonElement;

  private active = false;
  private onEndedCb: (() => void) | null = null;
  private onErrorCb: (() => void) | null = null;
  private onSkipCb: (() => void) | null = null;
  private disposed = false;

  constructor(parent: HTMLElement) {
    this.root = document.createElement('div');
    this.root.className = 'cinematic-overlay hidden';
    this.root.innerHTML = `
      <video class="cinematic-video hidden" playsinline preload="auto"></video>
      <div class="cinematic-vignette"></div>
      <div class="cinematic-bar cinematic-bar-top">
        <div class="cinematic-top-inner">
          <span class="cinematic-mode-tag" data-cin-mode>3D 实时演出</span>
        </div>
      </div>
      <div class="cinematic-bar cinematic-bar-bottom">
        <div class="cinematic-bottom-inner">
          <div class="cinematic-caption-card">
            <div class="cinematic-accent-bar" data-cin-accent></div>
            <div class="cinematic-caption-text">
              <div class="cinematic-badge" data-cin-badge></div>
              <div class="cinematic-title" data-cin-title></div>
              <div class="cinematic-subtitle" data-cin-subtitle></div>
            </div>
          </div>
          <div class="cinematic-controls">
            <button type="button" class="btn-lego cinematic-skip-btn" data-cin-skip>
              跳过过场 (Space / ESC) ⏭
            </button>
          </div>
        </div>
        <div class="cinematic-progress-track">
          <div class="cinematic-progress-fill" data-cin-progress></div>
        </div>
      </div>
    `;
    parent.appendChild(this.root);

    this.videoEl = this.root.querySelector<HTMLVideoElement>('.cinematic-video')!;
    this.badgeEl = this.root.querySelector<HTMLDivElement>('[data-cin-badge]')!;
    this.titleEl = this.root.querySelector<HTMLDivElement>('[data-cin-title]')!;
    this.subtitleEl = this.root.querySelector<HTMLDivElement>('[data-cin-subtitle]')!;
    this.accentBarEl = this.root.querySelector<HTMLDivElement>('[data-cin-accent]')!;
    this.progressFillEl = this.root.querySelector<HTMLDivElement>('[data-cin-progress]')!;
    this.modeTagEl = this.root.querySelector<HTMLSpanElement>('[data-cin-mode]')!;
    this.skipBtn = this.root.querySelector<HTMLButtonElement>('[data-cin-skip]')!;

    this.skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.onSkipCb?.();
    });

    // 点击过场黑边或非按钮区域也可一键跳过
    this.root.addEventListener('click', () => {
      if (this.active) {
        this.onSkipCb?.();
      }
    });

    this.videoEl.addEventListener('ended', () => {
      if (!this.active) return;
      this.onEndedCb?.();
    });

    this.videoEl.addEventListener('error', () => {
      if (!this.active) return;
      this.onErrorCb?.();
    });

    this.videoEl.addEventListener('timeupdate', () => {
      if (!this.active || !this.videoEl.duration || !Number.isFinite(this.videoEl.duration)) {
        return;
      }
      this.updateProgress(this.videoEl.currentTime / this.videoEl.duration);
    });
  }

  public showVideo(
    req: CinematicRequest,
    src: string,
    sfxVolume: number,
    onEnded: () => void,
    onError: () => void,
    onSkip: () => void,
  ): void {
    this.applyCaption(req, '🎬 高清过场视频');
    this.active = true;
    this.onEndedCb = onEnded;
    this.onErrorCb = onError;
    this.onSkipCb = onSkip;

    this.root.classList.remove('hidden', 'is-3d');
    this.root.classList.add('is-video');
    this.videoEl.classList.remove('hidden');
    this.progressFillEl.style.width = '0%';

    this.videoEl.src = src;
    this.videoEl.currentTime = 0;
    this.videoEl.volume = Math.max(0, Math.min(1, sfxVolume));
    this.videoEl.muted = sfxVolume <= 0.01;

    const playPromise = this.videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (!this.active || this.disposed) return;
        // 若浏览器拦截有声自动播放，自动降级为静音播
        this.videoEl.muted = true;
        const retry = this.videoEl.play();
        if (retry && typeof retry.catch === 'function') {
          retry.catch(() => {
            if (this.active && !this.disposed) {
              this.onErrorCb?.();
            }
          });
        }
      });
    }
  }

  public showLetterbox3D(req: CinematicRequest, onSkip: () => void): void {
    this.stopVideoPlayback();
    this.applyCaption(req, '🎥 3D 实时运镜演出');
    this.active = true;
    this.onEndedCb = null;
    this.onErrorCb = null;
    this.onSkipCb = onSkip;

    this.root.classList.remove('hidden', 'is-video');
    this.root.classList.add('is-3d');
    this.videoEl.classList.add('hidden');
    this.progressFillEl.style.width = '0%';
  }

  public updateProgress(progress01: number): void {
    const pct = Math.max(0, Math.min(100, progress01 * 100));
    this.progressFillEl.style.width = `${pct.toFixed(1)}%`;
  }

  public hide(): void {
    this.active = false;
    this.onEndedCb = null;
    this.onErrorCb = null;
    this.onSkipCb = null;
    this.stopVideoPlayback();
    this.root.classList.add('hidden');
    this.root.classList.remove('is-video', 'is-3d');
  }

  private applyCaption(req: CinematicRequest, modeText: string): void {
    this.modeTagEl.textContent = modeText;
    this.badgeEl.textContent = req.badge;
    this.badgeEl.style.color = req.accentColor;
    this.titleEl.textContent = req.title;
    this.subtitleEl.textContent = req.subtitle;
    this.accentBarEl.style.background = req.accentColor;
    this.progressFillEl.style.background = req.accentColor;
  }

  private stopVideoPlayback(): void {
    try {
      this.videoEl.pause();
      if (this.videoEl.getAttribute('src')) {
        this.videoEl.removeAttribute('src');
        this.videoEl.load();
      }
    } catch {
      // 忽略清理期间媒体异常
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.hide();
    this.root.remove();
  }
}
