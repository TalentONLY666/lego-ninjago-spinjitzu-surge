import * as THREE from 'three';
import { AVAILABLE_CINEMATIC_VIDEOS } from 'virtual:cinematic-videos';
import { CINEMATIC_SLOT_META } from '../config';
import type { LegoFxSystem } from '../lego/particles';
import type { LegoCharacterRig, LegoEnemyRig } from '../lego/minifig';
import type {
  CinematicRequest,
  CinematicSlotId,
  CinematicVideoSourceKind,
} from '../types';

export interface ResolvedVideoSource {
  kind: CinematicVideoSourceKind;
  src: string | null;
  fileName: string | null;
}

export interface CinematicOverlayBridge {
  showVideo(
    req: CinematicRequest,
    src: string,
    sfxVolume: number,
    onEnded: () => void,
    onError: () => void,
    onSkip: () => void,
  ): void;
  showLetterbox3D(
    req: CinematicRequest,
    onSkip: () => void,
  ): void;
  updateProgress(progress01: number): void;
  hide(): void;
}

export interface CinematicStartHooks {
  onScreenShake?: (intensity: number) => void;
  onPlaySfx?: (sfx: string) => void;
  onComplete: (skipped: boolean) => void;
}

function easeOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutQuad(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * 过场动画导演（视频优先 + 3D 实时运镜兜底）：
 * - 优先查找：摄影棚本地临时试播 > public/videos/<slotId> > public/videos/<fallback>
 * - 无可用视频或视频加载失败时，自动无缝切换 3D 实时运镜过场动画
 */
export class CinematicDirector {
  private readonly localOverrides = new Map<
    CinematicSlotId,
    { url: string; fileName: string }
  >();

  private active = false;
  private mode: 'video' | '3d' = '3d';
  private request: CinematicRequest | null = null;
  private elapsed = 0;
  private duration = 2.8;
  private cueTriggered = new Set<string>();
  private hooks: CinematicStartHooks | null = null;
  private overlay: CinematicOverlayBridge | null = null;
  private sfxVolume = 0.7;

  public isActive(): boolean {
    return this.active;
  }

  public getCurrentRequest(): CinematicRequest | null {
    return this.request;
  }

  public setSfxVolume(vol: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
  }

  /** 在摄影棚绑定本地生成的 MP4/WebM 文件供即时试播 */
  public setLocalVideoOverride(
    slotId: CinematicSlotId,
    objectUrl: string,
    fileName: string,
  ): void {
    const prev = this.localOverrides.get(slotId);
    if (prev && prev.url !== objectUrl) {
      URL.revokeObjectURL(prev.url);
    }
    this.localOverrides.set(slotId, { url: objectUrl, fileName });
  }

  public clearLocalVideoOverride(slotId: CinematicSlotId): void {
    const prev = this.localOverrides.get(slotId);
    if (prev) {
      URL.revokeObjectURL(prev.url);
      this.localOverrides.delete(slotId);
    }
  }

  /** 按优先级解析指定槽位当前可用的视频源 */
  public resolveVideoSource(slotId: CinematicSlotId): ResolvedVideoSource {
    const local = this.localOverrides.get(slotId);
    if (local) {
      return {
        kind: 'local_override',
        src: local.url,
        fileName: local.fileName,
      };
    }

    const slotFile = this.findBundledFile(slotId);
    if (slotFile) {
      return {
        kind: 'slot_file',
        src: `./videos/${slotFile}`,
        fileName: slotFile,
      };
    }

    const meta = CINEMATIC_SLOT_META[slotId];
    if (meta?.fallbackFile) {
      const fbFile = this.findBundledFile(meta.fallbackFile);
      if (fbFile) {
        return {
          kind: 'fallback_file',
          src: `./videos/${fbFile}`,
          fileName: fbFile,
        };
      }
    }

    return {
      kind: '3d_realtime',
      src: null,
      fileName: null,
    };
  }

  private findBundledFile(baseName: string): string | null {
    const mp4 = `${baseName}.mp4`;
    if (AVAILABLE_CINEMATIC_VIDEOS.includes(mp4)) return mp4;
    const webm = `${baseName}.webm`;
    if (AVAILABLE_CINEMATIC_VIDEOS.includes(webm)) return webm;
    return null;
  }

  /** 启动过场动画 */
  public start(
    req: CinematicRequest,
    overlay: CinematicOverlayBridge,
    hooks: CinematicStartHooks,
    forceRealtime3D = false,
  ): void {
    this.cleanupInternal();

    this.active = true;
    this.request = req;
    this.elapsed = 0;
    this.cueTriggered.clear();
    this.overlay = overlay;
    this.hooks = hooks;

    const resolved = forceRealtime3D
      ? { kind: '3d_realtime' as const, src: null, fileName: null }
      : this.resolveVideoSource(req.slotId);

    if (resolved.src) {
      this.mode = 'video';
      overlay.showVideo(
        req,
        resolved.src,
        this.sfxVolume,
        () => this.finish(false),
        () => {
          // 视频解码或路径异常时立刻自动回退 3D 实时过场，避免卡死
          if (!this.active || !this.request || !this.overlay) return;
          this.enterRealtime3D(this.request, this.overlay);
        },
        () => this.skip(),
      );
      return;
    }

    this.enterRealtime3D(req, overlay);
  }

  private enterRealtime3D(
    req: CinematicRequest,
    overlay: CinematicOverlayBridge,
  ): void {
    this.mode = '3d';
    this.elapsed = 0;
    this.cueTriggered.clear();
    this.duration =
      req.kind === 'intro' ? 2.8 : req.kind === 'boss_intro' ? 3.0 : 3.2;

    overlay.showLetterbox3D(req, () => this.skip());

    if (req.kind === 'boss_intro') {
      this.hooks?.onPlaySfx?.('boss_spawn');
      this.hooks?.onScreenShake?.(0.75);
    } else if (req.kind === 'victory') {
      this.hooks?.onPlaySfx?.('victory');
    } else {
      this.hooks?.onPlaySfx?.('spinjitzu');
    }
  }

  /** 跳过当前过场 */
  public skip(): void {
    if (!this.active) return;
    this.finish(true);
  }

  private finish(skipped: boolean): void {
    if (!this.active) return;
    const cb = this.hooks;
    this.cleanupInternal();
    cb?.onComplete(skipped);
  }

  private cleanupInternal(): void {
    this.active = false;
    this.overlay?.hide();
    this.overlay = null;
    this.hooks = null;
    this.request = null;
    this.elapsed = 0;
    this.cueTriggered.clear();
  }

  /** 在主循环每帧更新过场镜头、演员动作与特效 */
  public update(
    dt: number,
    camera: THREE.PerspectiveCamera,
    playerRig: LegoCharacterRig | null,
    bossRig: LegoEnemyRig | null,
    fxSystem: LegoFxSystem,
  ): void {
    if (!this.active || !this.request) return;
    if (this.mode === 'video') {
      // 视频播完或跳过由 <video> 事件驱动
      return;
    }

    this.elapsed += dt;
    const progress = Math.min(1, this.elapsed / Math.max(0.1, this.duration));
    this.overlay?.updateProgress(progress);

    const { kind, focusX, focusZ, focusFacing, accentColor } = this.request;

    if (kind === 'intro') {
      this.updateIntro3D(progress, dt, camera, playerRig, fxSystem, focusX, focusZ, focusFacing, accentColor);
    } else if (kind === 'boss_intro') {
      this.updateBossIntro3D(progress, dt, camera, bossRig, fxSystem, focusX, focusZ, focusFacing, accentColor);
    } else {
      this.updateVictory3D(progress, dt, camera, playerRig, fxSystem, focusX, focusZ, focusFacing, accentColor);
    }

    if (this.elapsed >= this.duration) {
      this.finish(false);
    }
  }

  private updateIntro3D(
    p: number,
    dt: number,
    camera: THREE.PerspectiveCamera,
    playerRig: LegoCharacterRig | null,
    fxSystem: LegoFxSystem,
    fx: number,
    fz: number,
    facing: number,
    color: string,
  ): void {
    if (!this.cueTriggered.has('intro_burst')) {
      this.cueTriggered.add('intro_burst');
      fxSystem.spawnSkillFx('spinjitzu', {
        x: fx,
        z: fz,
        radius: 3.4,
        duration: 1.1,
        color,
      });
      fxSystem.spawnBrickBurst(fx, fz, color, 14);
    }
    if (p >= 0.48 && !this.cueTriggered.has('intro_pose')) {
      this.cueTriggered.add('intro_pose');
      fxSystem.spawnSkillFx('shockwave', {
        x: fx,
        z: fz,
        radius: 4.5,
        duration: 0.45,
        color,
      });
      this.hooks?.onPlaySfx?.('upgrade_pick');
    }

    if (playerRig) {
      const spinPhase = p < 0.46;
      playerRig.update(dt, spinPhase ? 6.5 : 0, facing, !spinPhase && p < 0.62, spinPhase, color);
      playerRig.group.position.set(fx, spinPhase ? Math.sin(p * Math.PI * 3) * 0.25 : 0, fz);
    }

    // 运镜：前 72% 贴近主角低角度环绕推近，后 28% 平滑抬升过渡回战局视角
    if (p < 0.72) {
      const t = easeOutCubic(p / 0.72);
      const yaw = facing + 0.65 - t * 0.85;
      const dist = 10.5 - t * 5.2;
      const camY = 1.9 + Math.sin(t * Math.PI) * 0.65;
      camera.position.set(
        fx + Math.sin(yaw) * dist,
        camY,
        fz + Math.cos(yaw) * dist,
      );
      camera.lookAt(fx, 1.05, fz);
    } else {
      const t = easeInOutQuad((p - 0.72) / 0.28);
      const startYaw = facing - 0.2;
      const startPos = new THREE.Vector3(
        fx + Math.sin(startYaw) * 5.3,
        1.9,
        fz + Math.cos(startYaw) * 5.3,
      );
      const battlePos = new THREE.Vector3(fx, 22.68, fz + 15.66);
      camera.position.lerpVectors(startPos, battlePos, t);
      camera.lookAt(fx, 1.05 - t * 0.4, fz);
    }
  }

  private updateBossIntro3D(
    p: number,
    dt: number,
    camera: THREE.PerspectiveCamera,
    bossRig: LegoEnemyRig | null,
    fxSystem: LegoFxSystem,
    bx: number,
    bz: number,
    facing: number,
    color: string,
  ): void {
    if (!this.cueTriggered.has('boss_ring')) {
      this.cueTriggered.add('boss_ring');
      fxSystem.spawnSkillFx('warn_circle', {
        x: bx,
        z: bz,
        radius: 5.2,
        duration: 1.5,
        color,
      });
      fxSystem.spawnBrickBurst(bx, bz, color, 18);
    }
    if (p >= 0.42 && !this.cueTriggered.has('boss_roar_wave')) {
      this.cueTriggered.add('boss_roar_wave');
      fxSystem.spawnSkillFx('shockwave', {
        x: bx,
        z: bz,
        radius: 6.5,
        duration: 0.6,
        color,
      });
      this.hooks?.onScreenShake?.(0.95);
    }

    if (bossRig) {
      bossRig.update(dt, 4.0, facing, p > 0.4 && p < 0.5 ? 0.08 : 0, 0, 0);
      bossRig.group.position.set(bx, 0, bz);
    }

    // 运镜：低仰角仰视 Boss 压迫弧线特写
    const t = easeOutCubic(Math.min(1, p / 0.8));
    const yaw = facing + 0.72 - t * 1.1;
    const dist = 10.0 - t * 4.4;
    const camY = 1.65 + (p > 0.8 ? easeInOutQuad((p - 0.8) / 0.2) * 8.5 : 0);
    camera.position.set(
      bx + Math.sin(yaw) * dist,
      camY,
      bz + Math.cos(yaw) * dist,
    );
    camera.lookAt(bx, 1.7, bz);
  }

  private updateVictory3D(
    p: number,
    dt: number,
    camera: THREE.PerspectiveCamera,
    playerRig: LegoCharacterRig | null,
    fxSystem: LegoFxSystem,
    px: number,
    pz: number,
    facing: number,
    color: string,
  ): void {
    if (!this.cueTriggered.has('vic_1') && p >= 0.05) {
      this.cueTriggered.add('vic_1');
      fxSystem.spawnSkillFx('shockwave', { x: px, z: pz, radius: 5.5, duration: 0.75, color: '#fbbf24' });
      fxSystem.spawnBrickBurst(px, pz, '#fbbf24', 18);
    }
    if (!this.cueTriggered.has('vic_2') && p >= 0.45) {
      this.cueTriggered.add('vic_2');
      fxSystem.spawnBrickBurst(px + 2.5, pz - 1.5, color, 16);
      fxSystem.spawnBrickBurst(px - 2.5, pz - 1.5, '#38bdf8', 16);
    }
    if (!this.cueTriggered.has('vic_3') && p >= 0.72) {
      this.cueTriggered.add('vic_3');
      fxSystem.spawnSkillFx('spinjitzu', { x: px, z: pz, radius: 3.8, duration: 0.9, color: '#fbbf24' });
    }

    if (playerRig) {
      playerRig.update(dt, 0, facing, false, p > 0.65, '#fbbf24');
      const jump = Math.abs(Math.sin(p * Math.PI * 4)) * 0.45;
      playerRig.group.position.set(px, jump, pz);
    }

    // 360° 英雄绕行仰拍
    const t = easeInOutQuad(p);
    const yaw = facing - 0.6 + t * Math.PI * 1.45;
    const dist = 5.2 + Math.sin(p * Math.PI) * 2.2;
    const camY = 1.6 + t * 2.4;
    camera.position.set(
      px + Math.sin(yaw) * dist,
      camY,
      pz + Math.cos(yaw) * dist,
    );
    camera.lookAt(px, 1.15, pz);
  }

  public dispose(): void {
    this.cleanupInternal();
    for (const item of this.localOverrides.values()) {
      URL.revokeObjectURL(item.url);
    }
    this.localOverrides.clear();
  }
}
