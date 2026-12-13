import * as THREE from 'three';
import {
  CINEMATIC_SLOT_META,
  NINJAS,
  ZONES,
  ZONE_STUDIO_SPOTS,
} from '../config';
import {
  createLegoEnemyMesh,
  createLegoNinjaMesh,
  type LegoCharacterRig,
  type LegoEnemyRig,
} from '../lego/minifig';
import type { LegoFxSystem } from '../lego/particles';
import type {
  CinematicRequest,
  CinematicSlotId,
  DevStudioCameraPreset,
  DevStudioKeyframe,
  DevStudioPose,
  DevStudioState,
} from '../types';
import type { CinematicDirector } from './CinematicDirector';

/**
 * 同步渲染并导出 1920×1080（16:9）无 UI 高清 PNG 截图。
 * 摄影棚与局内调试条共用此函数，保证不抖动页面且不输出黑图。
 */
export function captureCanvas1080p(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  container: HTMLElement,
  filename: string,
): boolean {
  const prevPixelRatio = renderer.getPixelRatio();
  const prevAspect = camera.aspect;
  const origW = Math.max(1, container.clientWidth);
  const origH = Math.max(1, container.clientHeight);

  try {
    renderer.setPixelRatio(1);
    renderer.setSize(1920, 1080, false);
    camera.aspect = 16 / 9;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);

    const dataUrl = renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename.endsWith('.png') ? filename : `${filename}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  } catch {
    return false;
  } finally {
    renderer.setPixelRatio(prevPixelRatio);
    renderer.setSize(origW, origH, false);
    camera.aspect = prevAspect;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
}

/**
 * 开发者摄影棚控制器：
 * - 管理 13 个过场主题预设的 3D 演员生成、街区切换、姿势与动画定格
 * - 提供自由轨道拖曳视角、首尾帧快速机位、1920×1080 纯净 PNG 导出
 */
export class DevStudioController {
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly container: HTMLElement;
  private readonly fxSystem: LegoFxSystem;
  private readonly cinematicDirector: CinematicDirector;
  private readonly onStateChange: (state: DevStudioState) => void;

  private active = false;
  private state: DevStudioState;
  private ninjaRig: LegoCharacterRig | null = null;
  private bossRig: LegoEnemyRig | null = null;
  private actorPos = { x: 0, z: 14 };
  private actorFacing = 0;
  private actorScaleHeight = 1.1;

  // 鼠标拖拽状态
  private draggingMode: 'none' | 'orbit' | 'pan' = 'none';
  private lastPointerX = 0;
  private lastPointerY = 0;
  private animClock = 0;

  constructor(
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    renderer: THREE.WebGLRenderer,
    container: HTMLElement,
    fxSystem: LegoFxSystem,
    cinematicDirector: CinematicDirector,
    onStateChange: (state: DevStudioState) => void,
  ) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.container = container;
    this.fxSystem = fxSystem;
    this.cinematicDirector = cinematicDirector;
    this.onStateChange = onStateChange;

    const initialMeta = CINEMATIC_SLOT_META.intro_kai;
    this.state = {
      slotId: 'intro_kai',
      zoneId: initialMeta.defaultZoneId,
      pose: initialMeta.startPreset.pose,
      frozen: false,
      keyframe: 'start',
      yaw: initialMeta.startPreset.yaw,
      pitch: initialMeta.startPreset.pitch,
      distance: initialMeta.startPreset.distance,
      heightOffset: initialMeta.startPreset.heightOffset,
      lateralOffset: initialMeta.startPreset.lateralOffset,
      videoSourceKind: '3d_realtime',
      videoFileName: null,
      expectedFileName: 'intro_kai.mp4',
      statusMessage: '左键拖拽旋转视角 · 滚轮缩放 · 右键调整构图高度',
    };

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    dom.addEventListener('wheel', this.onWheel, { passive: false });
    dom.addEventListener('contextmenu', this.onContextMenu);
  }

  public isActive(): boolean {
    return this.active;
  }

  public getState(): DevStudioState {
    return { ...this.state };
  }

  public getActorFocus(): { x: number; z: number } {
    return { ...this.actorPos };
  }

  public getNinjaRig(): LegoCharacterRig | null {
    return this.ninjaRig;
  }

  public getBossRig(): LegoEnemyRig | null {
    return this.bossRig;
  }

  /** 进入摄影棚 */
  public enter(initialSlot: CinematicSlotId = 'intro_kai'): void {
    this.active = true;
    this.selectSlot(initialSlot);
  }

  /** 退出摄影棚并彻底清理临时演员 */
  public exit(): void {
    this.active = false;
    this.draggingMode = 'none';
    this.clearActors();
  }

  /** 切换 13 个预设主题之一 */
  public selectSlot(slotId: CinematicSlotId): void {
    const meta = CINEMATIC_SLOT_META[slotId];
    this.state.slotId = slotId;
    this.state.zoneId = meta.defaultZoneId;
    this.state.keyframe = 'start';
    this.state.frozen = false;
    this.applyCameraPreset(meta.startPreset);
    this.spawnActorForSlot(slotId);
    this.placeActorAtZone(meta.defaultZoneId);
    this.refreshVideoStatus();
    this.state.statusMessage = `已切换到【${meta.label}】，推荐视频文件名：public/videos/${slotId}.mp4`;
    this.emitState();
  }

  /** 切换背景拍摄街区 */
  public selectZone(zoneId: string): void {
    if (!ZONE_STUDIO_SPOTS[zoneId]) return;
    this.state.zoneId = zoneId;
    this.placeActorAtZone(zoneId);
    const zoneName = ZONES.find((z) => z.id === zoneId)?.name ?? zoneId;
    this.state.statusMessage = `已转移拍摄场景到【${zoneName}】`;
    this.emitState();
  }

  /** 切换动作姿势 */
  public setPose(pose: DevStudioPose): void {
    this.state.pose = pose;
    const meta = CINEMATIC_SLOT_META[this.state.slotId];
    if (pose === 'spinjitzu') {
      this.fxSystem.spawnSkillFx('spinjitzu', {
        x: this.actorPos.x,
        z: this.actorPos.z,
        radius: 3.2,
        duration: 0.9,
        color: meta.accentColor,
      });
    } else if (pose === 'victory' || pose === 'boss_roar') {
      this.fxSystem.spawnSkillFx('shockwave', {
        x: this.actorPos.x,
        z: this.actorPos.z,
        radius: 4.2,
        duration: 0.6,
        color: meta.accentColor,
      });
    }
    this.emitState();
  }

  /** 切换定格/继续动画 */
  public toggleFrozen(): void {
    this.state.frozen = !this.state.frozen;
    this.state.statusMessage = this.state.frozen
      ? '画面已定格，可自由绕行选角度后点击拍图'
      : '动作已恢复播放';
    this.emitState();
  }

  /** 一键切换首帧/尾帧机位 */
  public applyKeyframe(kf: Exclude<DevStudioKeyframe, 'custom'>): void {
    const meta = CINEMATIC_SLOT_META[this.state.slotId];
    const preset = kf === 'start' ? meta.startPreset : meta.endPreset;
    this.state.keyframe = kf;
    this.applyCameraPreset(preset);
    this.state.statusMessage =
      kf === 'start' ? '已定位到推荐【首帧机位】' : '已定位到推荐【尾帧机位】';
    this.emitState();
  }

  public resetCamera(): void {
    const kf = this.state.keyframe === 'end' ? 'end' : 'start';
    this.applyKeyframe(kf);
  }

  /** 拍当前画面 1920x1080 纯净 PNG */
  public captureCurrentFrame(): void {
    const suffix =
      this.state.keyframe === 'start'
        ? 'start'
        : this.state.keyframe === 'end'
          ? 'end'
          : 'custom';
    const file = `${this.state.slotId}_${suffix}.png`;
    const ok = captureCanvas1080p(
      this.renderer,
      this.scene,
      this.camera,
      this.container,
      file,
    );
    this.state.statusMessage = ok
      ? `✅ 已导出 1920×1080 纯净截图：${file}`
      : '❌ 截图导出失败，请重试';
    this.emitState();
  }

  /** 一键连续拍下推荐的首帧 + 尾帧两张 1920x1080 PNG */
  public captureStartAndEndPair(): void {
    const meta = CINEMATIC_SLOT_META[this.state.slotId];
    const backup = {
      keyframe: this.state.keyframe,
      yaw: this.state.yaw,
      pitch: this.state.pitch,
      distance: this.state.distance,
      heightOffset: this.state.heightOffset,
      lateralOffset: this.state.lateralOffset,
      pose: this.state.pose,
      actorFacing: this.actorFacing,
    };

    // 拍首帧
    this.applyCameraPreset(meta.startPreset);
    this.updateCameraNow();
    this.stepActorPose(0.016);
    const ok1 = captureCanvas1080p(
      this.renderer,
      this.scene,
      this.camera,
      this.container,
      `${this.state.slotId}_start.png`,
    );

    // 拍尾帧
    this.applyCameraPreset(meta.endPreset);
    this.updateCameraNow();
    this.stepActorPose(0.016);
    const ok2 = captureCanvas1080p(
      this.renderer,
      this.scene,
      this.camera,
      this.container,
      `${this.state.slotId}_end.png`,
    );

    // 恢复用户原状态
    this.state.keyframe = backup.keyframe;
    this.state.yaw = backup.yaw;
    this.state.pitch = backup.pitch;
    this.state.distance = backup.distance;
    this.state.heightOffset = backup.heightOffset;
    this.state.lateralOffset = backup.lateralOffset;
    this.state.pose = backup.pose;
    this.actorFacing = backup.actorFacing;
    this.updateCameraNow();

    this.state.statusMessage =
      ok1 && ok2
        ? `✅ 已连拍首尾两帧：${this.state.slotId}_start.png & _end.png`
        : '⚠️ 部分截图导出未成功，请检查浏览器下载权限';
    this.emitState();
  }

  /** 构建当前槽位对应的过场请求，供摄影棚直接试播 */
  public buildPreviewRequest(): CinematicRequest {
    const meta = CINEMATIC_SLOT_META[this.state.slotId];
    return {
      kind: meta.kind,
      slotId: meta.slotId,
      ninjaId: meta.ninjaId,
      bossKind: meta.bossKind,
      focusX: this.actorPos.x,
      focusZ: this.actorPos.z,
      focusFacing: this.actorFacing,
      title: meta.title,
      subtitle: meta.subtitle,
      accentColor: meta.accentColor,
      badge: meta.badge,
    };
  }

  public refreshVideoStatus(): void {
    const res = this.cinematicDirector.resolveVideoSource(this.state.slotId);
    this.state.videoSourceKind = res.kind;
    this.state.videoFileName = res.fileName;
    this.state.expectedFileName = `${this.state.slotId}.mp4`;
    this.emitState();
  }

  /** 每帧驱动摄影棚演员与轨道相机 */
  public update(dt: number): void {
    if (!this.active) return;
    if (!this.state.frozen) {
      this.animClock += dt;
      this.stepActorPose(dt);
    }
    this.updateCameraNow();
  }

  private stepActorPose(dt: number): void {
    const stepDt = this.state.frozen ? 0 : dt;
    const pose = this.state.pose;
    const meta = CINEMATIC_SLOT_META[this.state.slotId];

    if (this.ninjaRig) {
      const speed = pose === 'run' || pose === 'spinjitzu' ? 6.5 : pose === 'dash' ? 9 : 0;
      const isDash = pose === 'dash';
      const spin = pose === 'spinjitzu';
      const spinColor = meta.ninjaId ? NINJAS[meta.ninjaId].accentColor : '#fbbf24';
      this.ninjaRig.update(stepDt, speed, this.actorFacing, isDash, spin, spinColor);
      const jumpY =
        pose === 'victory'
          ? Math.abs(Math.sin(this.animClock * 4.5)) * 0.42
          : pose === 'dash'
            ? 0.14
            : 0;
      this.ninjaRig.group.position.set(this.actorPos.x, jumpY, this.actorPos.z);
    }

    if (this.bossRig) {
      const speed = pose === 'boss_roar' || pose === 'run' ? 4.4 : 0;
      this.bossRig.update(stepDt, speed, this.actorFacing, 0, 0, 0);
      const bobY = pose === 'boss_roar' ? Math.abs(Math.sin(this.animClock * 3.8)) * 0.18 : 0;
      this.bossRig.group.position.set(this.actorPos.x, bobY, this.actorPos.z);
    }
  }

  private updateCameraNow(): void {
    const { yaw, pitch, distance, heightOffset, lateralOffset } = this.state;
    const cosP = Math.cos(pitch);
    const camX = this.actorPos.x + Math.sin(yaw) * cosP * distance + Math.cos(yaw) * lateralOffset;
    const camY = Math.max(0.45, heightOffset + Math.sin(pitch) * distance);
    const camZ = this.actorPos.z + Math.cos(yaw) * cosP * distance - Math.sin(yaw) * lateralOffset;
    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(
      this.actorPos.x + Math.cos(yaw) * lateralOffset * 0.35,
      this.actorScaleHeight,
      this.actorPos.z - Math.sin(yaw) * lateralOffset * 0.35,
    );
  }

  private applyCameraPreset(preset: DevStudioCameraPreset): void {
    this.state.yaw = preset.yaw;
    this.state.pitch = preset.pitch;
    this.state.distance = preset.distance;
    this.state.heightOffset = preset.heightOffset;
    this.state.lateralOffset = preset.lateralOffset;
    this.state.pose = preset.pose;
    this.actorFacing = preset.actorFacing;
  }

  private spawnActorForSlot(slotId: CinematicSlotId): void {
    this.clearActors();
    const meta = CINEMATIC_SLOT_META[slotId];
    if (meta.ninjaId) {
      this.ninjaRig = createLegoNinjaMesh(meta.ninjaId);
      this.scene.add(this.ninjaRig.group);
      this.actorScaleHeight = 1.05;
    } else if (meta.bossKind) {
      this.bossRig = createLegoEnemyMesh(meta.bossKind);
      this.scene.add(this.bossRig.group);
      this.actorScaleHeight = 1.65;
    }
  }

  private placeActorAtZone(zoneId: string): void {
    const spot = ZONE_STUDIO_SPOTS[zoneId] ?? ZONE_STUDIO_SPOTS.dojo_plaza;
    this.actorPos = { x: spot.x, z: spot.z };
    if (this.ninjaRig) {
      this.ninjaRig.group.position.set(spot.x, 0, spot.z);
    }
    if (this.bossRig) {
      this.bossRig.group.position.set(spot.x, 0, spot.z);
    }
  }

  private clearActors(): void {
    if (this.ninjaRig) {
      this.scene.remove(this.ninjaRig.group);
      this.ninjaRig = null;
    }
    if (this.bossRig) {
      this.scene.remove(this.bossRig.group);
      this.bossRig = null;
    }
  }

  private emitState(): void {
    this.onStateChange(this.getState());
  }

  // ------------------------------------------------------------
  // 轨道鼠标控制
  // ------------------------------------------------------------

  private readonly onPointerDown = (e: PointerEvent): void => {
    if (!this.active || this.cinematicDirector.isActive()) return;
    if (e.target !== this.renderer.domElement) return;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.draggingMode = e.button === 2 || e.shiftKey ? 'pan' : 'orbit';
  };

  private readonly onPointerMove = (e: PointerEvent): void => {
    if (!this.active || this.draggingMode === 'none') return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;

    this.state.keyframe = 'custom';
    if (this.draggingMode === 'orbit') {
      this.state.yaw -= dx * 0.008;
      this.state.pitch = Math.max(-0.15, Math.min(1.15, this.state.pitch + dy * 0.006));
    } else {
      this.state.lateralOffset = Math.max(-4, Math.min(4, this.state.lateralOffset - dx * 0.012));
      this.state.heightOffset = Math.max(0.2, Math.min(4.2, this.state.heightOffset + dy * 0.012));
    }
    this.emitState();
  };

  private readonly onPointerUp = (): void => {
    this.draggingMode = 'none';
  };

  private readonly onWheel = (e: WheelEvent): void => {
    if (!this.active || this.cinematicDirector.isActive()) return;
    e.preventDefault();
    this.state.keyframe = 'custom';
    this.state.distance = Math.max(
      2.6,
      Math.min(18, this.state.distance + e.deltaY * 0.006),
    );
    this.emitState();
  };

  private readonly onContextMenu = (e: MouseEvent): void => {
    if (this.active) {
      e.preventDefault();
    }
  };

  public dispose(): void {
    this.clearActors();
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    dom.removeEventListener('wheel', this.onWheel);
    dom.removeEventListener('contextmenu', this.onContextMenu);
  }
}
