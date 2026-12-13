import * as THREE from 'three';
import type { PickupItem } from '../types';

interface BrickParticle {
  active: boolean;
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  age: number;
  life: number;
  baseScale: number;
  shape: THREE.Vector3;
}

type TextureKind = 'glow' | 'ring' | 'streak';
const textures = new Map<TextureKind, THREE.CanvasTexture>();
const RING_PEAK = 0.84;
const TAU = Math.PI * 2;

function vfxTexture(kind: TextureKind): THREE.CanvasTexture {
  const cached = textures.get(kind);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  const size = 128;
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const clear = 'rgba(255,255,255,0)';
  if (kind === 'streak') {
    // 纵向明暗交替，首尾渐隐，横向接缝处保持同一亮度。
    ctx.fillStyle = 'rgba(255,255,255,0.13)';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 16; i++) {
      const x = i * 8 + 4;
      const w = 1.5 + (i * 7 % 6) * 0.5;
      const stripe = ctx.createLinearGradient(x - w, 0, x + w, 0);
      stripe.addColorStop(0, clear);
      stripe.addColorStop(0.5, i % 3 ? 'rgba(255,255,255,0.55)' : '#fff');
      stripe.addColorStop(1, clear);
      ctx.fillStyle = stripe;
      ctx.fillRect(x - w, (i * 13) % 29, 2 * w, size - (i * 11) % 41);
    }
    ctx.globalCompositeOperation = 'destination-in';
    const fade = ctx.createLinearGradient(0, 0, 0, size);
    fade.addColorStop(0, clear);
    fade.addColorStop(0.25, '#fff');
    fade.addColorStop(0.65, '#fff');
    fade.addColorStop(1, clear);
    ctx.fillStyle = fade;
  } else {
    const r = size / 2;
    const gradient = ctx.createRadialGradient(r, r, 0, r, r, r);
    if (kind === 'ring') {
      gradient.addColorStop(0, clear);
      gradient.addColorStop(0.58, clear);
      gradient.addColorStop(0.79, 'rgba(255,255,255,0.32)');
      gradient.addColorStop(RING_PEAK, '#fff');
      gradient.addColorStop(0.89, 'rgba(255,255,255,0.22)');
    } else {
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(0.14, 'rgba(255,255,255,0.95)');
      gradient.addColorStop(0.42, 'rgba(255,255,255,0.38)');
      gradient.addColorStop(0.72, 'rgba(255,255,255,0.09)');
    }
    gradient.addColorStop(1, clear);
    ctx.fillStyle = gradient;
  }
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.name = 'vfx-' + kind;
  textures.set(kind, texture);
  return texture;
}

export function getVfxStreakTexture(): THREE.CanvasTexture {
  return vfxTexture('streak');
}

export function disposeVfxTextures(): void {
  for (const texture of textures.values()) texture.dispose();
  textures.clear();
}

interface ActiveFx {
  group: THREE.Group;
  age: number;
  duration: number;
  warning: boolean;
  materials: { mat: THREE.Material; opacity: number }[];
  // 仅记录此特效独占的动态几何体。
  geometries: THREE.BufferGeometry[];
  animate: (t: number) => void;
}

const MAX_BRICK_PARTICLES = 280;
const MAX_ACTIVE_FX = 80;
const MAX_SPARKS = 640;
const BRICK_SHAPES = [
  new THREE.Vector3(1, 1, 1),
  new THREE.Vector3(0.86, 0.72, 1.65),
  new THREE.Vector3(1.35, 0.48, 0.98),
];

const STUD_TIER_COLORS: Record<NonNullable<PickupItem['tier']>, string> = {
  silver: '#cbd5e1',
  gold: '#facc15',
  blue: '#38bdf8',
  purple: '#c084fc',
};

// 所有命中、爆发和拖尾共用一批点。环形写入，更新时不创建临时对象。
class SparkPool {
  private readonly position = new THREE.BufferAttribute(new Float32Array(MAX_SPARKS * 3), 3);
  private readonly tint = new THREE.BufferAttribute(new Float32Array(MAX_SPARKS * 3), 3);
  private readonly sizeAlpha = new THREE.BufferAttribute(new Float32Array(MAX_SPARKS * 2), 2);
  private readonly slots = Array.from({ length: MAX_SPARKS }, () => ({
    vx: 0, vy: 0, vz: 0, gravity: 0, drag: 0, life: 0, remaining: 0, size: 0,
  }));
  private readonly colors = new Map<string, THREE.Color>();
  private cursor = 0;
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;

  constructor() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', this.position.setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('tint', this.tint.setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('sizeAlpha', this.sizeAlpha.setUsage(THREE.DynamicDrawUsage));
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        glow: { value: vfxTexture('glow') },
        pixelRatio: { value: 1 },
      },
      vertexShader: `
        attribute vec3 tint;
        attribute vec2 sizeAlpha;
        uniform float pixelRatio;
        varying vec4 spark;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * view;
          if (sizeAlpha.y <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = sizeAlpha.x * pixelRatio * clamp(32.0 / max(1.0, -view.z), 0.5, 2.2);
          spark = vec4(tint * 2.2, sizeAlpha.y);
        }
      `,
      fragmentShader: `
        uniform sampler2D glow;
        varying vec4 spark;
        void main() {
          gl_FragColor = vec4(spark.rgb, spark.a * texture2D(glow, gl_PointCoord).a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    this.points = new THREE.Points(geometry, material);
    this.points.frustumCulled = false;
    this.points.visible = false;
    this.points.renderOrder = 3;
  }

  emit(x: number, y: number, z: number, color: string, size: number, life: number,
       vx: number, vy: number, vz: number, gravity: number, drag: number): void {
    const i = this.cursor;
    this.cursor = (i + 1) % MAX_SPARKS;
    let rgb = this.colors.get(color);
    if (!rgb) {
      rgb = new THREE.Color(color);
      this.colors.set(color, rgb);
    }
    const slot = this.slots[i];
    slot.vx = vx;
    slot.vy = vy;
    slot.vz = vz;
    slot.gravity = gravity;
    slot.drag = drag;
    slot.life = slot.remaining = life;
    slot.size = size;
    this.position.setXYZ(i, x, y, z);
    this.tint.setXYZ(i, rgb.r, rgb.g, rgb.b);
    this.tint.needsUpdate = true;
    this.sizeAlpha.setXY(i, size, 1);
    this.points.visible = true;
  }

  update(dt: number): void {
    if (!this.points.visible) return;
    let alive = false;
    const pos = this.position;
    for (let i = 0; i < MAX_SPARKS; i++) {
      const slot = this.slots[i];
      if (slot.remaining <= 0) continue;
      slot.remaining -= dt;
      if (slot.remaining <= 0) {
        this.sizeAlpha.setXY(i, 0, 0);
        continue;
      }
      alive = true;
      const damping = Math.exp(-slot.drag * dt);
      slot.vx *= damping;
      slot.vz *= damping;
      slot.vy = slot.vy * damping - slot.gravity * dt;
      pos.setXYZ(i, pos.getX(i) + slot.vx * dt, pos.getY(i) + slot.vy * dt, pos.getZ(i) + slot.vz * dt);
      const f = slot.remaining / slot.life;
      this.sizeAlpha.setXY(i, slot.size * (0.38 + 0.62 * f), f * f * (3 - 2 * f));
    }
    this.points.visible = alive;
    pos.needsUpdate = this.sizeAlpha.needsUpdate = true;
  }

  clear(): void {
    for (const slot of this.slots) slot.remaining = 0;
    this.sizeAlpha.array.fill(0);
    this.points.visible = false;
    this.cursor = 0;
  }

  dispose(): void {
    this.points.geometry.dispose();
    this.points.material.dispose();
    this.colors.clear();
  }
}

export class LegoFxSystem {
  private readonly scene: THREE.Scene;
  private readonly root = new THREE.Group();

  // 共享几何体与材质缓存
  private readonly brickGeo = new THREE.BoxGeometry(0.26, 0.18, 0.36);
  private readonly ringGeo = new THREE.PlaneGeometry(2 / RING_PEAK, 2 / RING_PEAK);
  private readonly discGeo = new THREE.CircleGeometry(1.0, 28);
  private readonly slashGeo = new THREE.RingGeometry(0.55, 1.0, 20, 1, -0.85, 1.7);
  private readonly pillarGeo = new THREE.CylinderGeometry(0.55, 0.95, 7.5, 16, 1, true);
  private readonly coreGeo = this.pillarGeo.clone();
  private readonly planeGeo = new THREE.PlaneGeometry(1, 1);
  private readonly spikeGeo = new THREE.ConeGeometry(0.24, 0.95, 5);
  private readonly xpGeo = new THREE.OctahedronGeometry(0.26, 0);
  private readonly studBaseGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.1, 14);
  private readonly studTopGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 12);
  private readonly bowlGeo = new THREE.CylinderGeometry(0.36, 0.2, 0.26, 12);
  private readonly frenzyGeo = new THREE.OctahedronGeometry(0.38, 0);
  private readonly magnetArcGeo = new THREE.TorusGeometry(0.28, 0.09, 8, 16, Math.PI);

  private readonly colorMatCache = new Map<string, THREE.MeshStandardMaterial>();
  private readonly xpMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#06b6d4',
    emissiveIntensity: 0.65,
    roughness: 0.18,
    metalness: 0.2,
  });
  private readonly healMat = new THREE.MeshStandardMaterial({
    color: '#10b981',
    emissive: '#34d399',
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.2,
  });
  private readonly frenzyMat = new THREE.MeshStandardMaterial({
    color: '#fbbf24',
    emissive: '#f97316',
    emissiveIntensity: 0.78,
    roughness: 0.15,
    metalness: 0.65,
  });
  private readonly magnetRedMat = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    emissive: '#dc2626',
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.4,
  });
  private readonly magnetBlueMat = new THREE.MeshStandardMaterial({
    color: '#3b82f6',
    emissive: '#2563eb',
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.4,
  });
  private readonly studMats: Record<NonNullable<PickupItem['tier']>, THREE.MeshStandardMaterial>;

  // 对象池
  private readonly brickPool: BrickParticle[] = [];
  private readonly sparks = new SparkPool();
  private brickCursor = 0;
  private readonly activeFxList: ActiveFx[] = [];

  // 地面拾取物同步池
  private readonly activePickups = new Map<
    number,
    { group: THREE.Object3D; kind: PickupItem['kind'] }
  >();
  private readonly freeXpPool: THREE.Mesh[] = [];
  private readonly freeStudPool: THREE.Group[] = [];
  private readonly freeRelicPools: Record<'magnet' | 'heal' | 'frenzy', THREE.Group[]> = {
    magnet: [],
    heal: [],
    frenzy: [],
  };
  private elapsedTime = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.root.name = 'LegoFxRoot';
    this.scene.add(this.root);
    this.root.add(this.sparks.points);
    // 内芯只采样柔光中心纵切面，让圆柱周向亮度均匀。
    const uv = this.coreGeo.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setX(i, 0.5);

    this.studMats = {
      silver: this.makeStudMat(STUD_TIER_COLORS.silver),
      gold: this.makeStudMat(STUD_TIER_COLORS.gold),
      blue: this.makeStudMat(STUD_TIER_COLORS.blue),
      purple: this.makeStudMat(STUD_TIER_COLORS.purple),
    };

    // 预分配乐高碎块池
    const defaultMat = this.getBrickMat('#e2e8f0');
    for (let i = 0; i < MAX_BRICK_PARTICLES; i++) {
      const mesh = new THREE.Mesh(this.brickGeo, defaultMat);
      mesh.visible = false;
      this.root.add(mesh);
      this.brickPool.push({
        active: false,
        mesh,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        rz: 0,
        age: 0,
        life: 0.8,
        baseScale: 1,
        shape: BRICK_SHAPES[0],
      });
    }
  }

  setPixelRatio(pixelRatio: number): void {
    this.sparks.points.material.uniforms.pixelRatio.value = pixelRatio;
  }

  spawnSparkBurst(x: number, y: number, z: number, color: string, count = 12,
                  speed = 6, size = 14, gravity = 9, life = 0.46): void {
    const total = Math.min(count, MAX_SPARKS);
    for (let i = 0; i < total; i++) {
      const angle = TAU * (i + Math.random()) / total;
      const v = speed * (0.3 + Math.random() * 0.7);
      this.sparks.emit(x, y, z, color, size * (0.65 + Math.random() * 0.7),
        life * (0.7 + Math.random() * 0.6), Math.cos(angle) * v,
        (0.1 + Math.random() * 0.8) * speed, Math.sin(angle) * v, gravity, 2.1);
    }
  }

  spawnTrailSpark(x: number, y: number, z: number, color: string, size = 15, life = 0.22): void {
    this.sparks.emit(x, y, z, color, size, life, Math.random() - 0.5,
      Math.random() * 0.65, Math.random() - 0.5, -0.6, 3);
  }

  private makeStudMat(color: string): THREE.MeshStandardMaterial {
    return new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.72,
    });
  }

  private getBrickMat(color: string): THREE.MeshStandardMaterial {
    const cached = this.colorMatCache.get(color);
    if (cached) return cached;
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.38,
      metalness: 0.18,
    });
    this.colorMatCache.set(color, mat);
    return mat;
  }

  /**
   * 击杀怪物散架爆乐高积木块（带重力弹跳与翻滚缩放）
   */
  spawnBrickBurst(x: number, z: number, color: string, count = 10): void {
    const mat = this.getBrickMat(color);
    const total = Math.min(28, Math.max(1, count));
    for (let i = 0; i < total; i++) {
      const p = this.brickPool[this.brickCursor];
      this.brickCursor = (this.brickCursor + 1) % MAX_BRICK_PARTICLES;

      const angle = Math.random() * Math.PI * 2;
      const spd = 2.6 + Math.random() * 5.8;
      p.active = true;
      p.mesh.material = mat;
      p.mesh.visible = true;
      p.mesh.position.set(
        x + (Math.random() - 0.5) * 0.45,
        0.55 + Math.random() * 0.6,
        z + (Math.random() - 0.5) * 0.45,
      );
      p.mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      p.baseScale = 0.65 + Math.random() * 0.65;
      p.shape = BRICK_SHAPES[i % BRICK_SHAPES.length];
      p.mesh.scale.copy(p.shape).multiplyScalar(p.baseScale);

      p.vx = Math.cos(angle) * spd;
      p.vy = 3.8 + Math.random() * 4.5;
      p.vz = Math.sin(angle) * spd;
      p.rx = (Math.random() - 0.5) * 14;
      p.ry = (Math.random() - 0.5) * 14;
      p.rz = (Math.random() - 0.5) * 14;
      p.age = 0;
      p.life = 0.65 + Math.random() * 0.4;
    }
    this.spawnSparkBurst(x, 0.8, z, color, total, 8);
    this.spawnSparkBurst(x, 0.9, z, '#fff4c2', Math.ceil(total * 0.45), 5, 17);
  }

  private releaseFx(index: number): void {
    const fx = this.activeFxList[index];
    this.root.remove(fx.group);
    for (const entry of fx.materials) entry.mat.dispose();
    for (const geo of fx.geometries) geo.dispose();
    this.activeFxList.splice(index, 1);
  }

  private light(fx: ActiveFx, color: string, opacity: number, map?: TextureKind): THREE.MeshBasicMaterial {
    const mat = new THREE.MeshBasicMaterial({
      color, opacity, map: map ? vfxTexture(map) : null,
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      side: THREE.DoubleSide,
    });
    mat.forceSinglePass = true;
    fx.materials.push({ mat, opacity });
    return mat;
  }

  private ring(fx: ActiveFx, color: string, radius: number, opacity = 0.9, y = 0): THREE.Mesh {
    const mesh = new THREE.Mesh(this.ringGeo, this.light(fx, color, opacity, 'ring'));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = y;
    mesh.scale.setScalar(radius);
    fx.group.add(mesh);
    return mesh;
  }

  private flare(fx: ActiveFx, color: string, diameter: number, y: number, opacity = 1): THREE.Sprite {
    const mat = new THREE.SpriteMaterial({
      color, opacity, map: vfxTexture('glow'), transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    fx.materials.push({ mat, opacity });
    const sprite = new THREE.Sprite(mat);
    sprite.position.y = y;
    sprite.scale.setScalar(diameter);
    fx.group.add(sprite);
    return sprite;
  }

  private column(fx: ActiveFx, color: string, width: number, height: number, opacity: number, striped = false): THREE.Mesh {
    const mesh = new THREE.Mesh(striped ? this.pillarGeo : this.coreGeo,
      this.light(fx, color, opacity, striped ? 'streak' : 'glow'));
    mesh.position.y = height / 2;
    mesh.scale.set(width, height / 7.5, width);
    fx.group.add(mesh);
    return mesh;
  }

  // 同一组折点分别铺成外弧与白芯，避免 WebGL 线宽限制，全部分支只用两次绘制。
  private lightning(fx: ActiveFx, color: string, dx: number, dz: number, branches = 1): void {
    const points: THREE.Vector3[] = [];
    const segments = 8;
    const length = Math.hypot(dx, dz);
    for (let j = 0; j < branches; j++) {
      const a = Math.atan2(dz, dx) + TAU * j / branches;
      const c = Math.cos(a);
      const s = Math.sin(a);
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const jitter = i === 0 || i === segments ? 0 : (Math.random() - 0.5) * 0.95;
        const height = length < 0.01 ? 7 - 6.6 * t : 0.8 - 0.45 * t + (i % 2) * 0.22;
        points.push(new THREE.Vector3(c * length * t - s * jitter, height, s * length * t + c * jitter));
      }
    }
    for (const width of [0.38, 0.11]) {
      const vertices: number[] = [];
      const uv: number[] = [];
      const indices: number[] = [];
      for (let j = 0; j < branches; j++) {
        const a = Math.atan2(dz, dx) + TAU * j / branches;
        const wx = length < 0.01 ? width : -Math.sin(a) * width;
        const wz = length < 0.01 ? 0 : Math.cos(a) * width;
        for (let i = 0; i <= segments; i++) {
          const k = j * (segments + 1) + i;
          const p = points[k];
          vertices.push(p.x - wx, p.y, p.z - wz, p.x + wx, p.y, p.z + wz);
          uv.push(0, 0.5, 1, 0.5);
          const v = 2 * k;
          if (i < segments) indices.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(indices);
      fx.geometries.push(geo);
      const mat = this.light(fx, width > 0.2 ? color : '#ffffff', 1, 'glow');
      fx.group.add(new THREE.Mesh(geo, mat));
    }
  }

  private rockSpikes(fx: ActiveFx, count: number, radius: number, color: string): THREE.Group {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: '#92400e', emissive: color, emissiveIntensity: 0.32, roughness: 0.7,
      transparent: true, opacity: 0.95, depthWrite: false,
    });
    fx.materials.push({ mat, opacity: mat.opacity });
    for (let i = 0; i < count; i++) {
      const a = i * TAU / count;
      const spike = new THREE.Mesh(this.spikeGeo, mat);
      const height = (0.32 + 0.16 * (i % 2)) * radius;
      spike.position.set(Math.cos(a) * radius * 0.72, height * 0.39, Math.sin(a) * radius * 0.72);
      spike.scale.set(radius * 0.42, height, radius * 0.42);
      spike.rotation.z = -Math.cos(a) * 0.34;
      spike.rotation.x = Math.sin(a) * 0.34;
      group.add(spike);
    }
    fx.group.add(group);
    return group;
  }

  private sparkRing(x: number, z: number, radius: number, color: string, count: number,
                    speed: number, rise: number, size = 15): void {
    for (let i = 0; i < count; i++) {
      const a = TAU * (i + Math.random() * 0.4) / count;
      const c = Math.cos(a);
      const s = Math.sin(a);
      this.sparks.emit(x + c * radius, 0.25, z + s * radius, color,
        size * (0.7 + Math.random() * 0.6), 0.48 + Math.random() * 0.32,
        c * speed, rise * (0.6 + Math.random()), s * speed, -1.8, 1.4);
    }
  }

  private synergyFx(fx: ActiveFx, id: string, radius: number): boolean {
    const { x, z } = fx.group.position;
    fx.duration = 0.64;
    switch (id) {
      case 'overload_blast': {
        const fire = this.flare(fx, '#ff420e', radius, 1.1);
        const core = this.flare(fx, '#ffed92', radius * 0.66, 1.2);
        const heat = this.ring(fx, '#ff832f', radius);
        this.spawnSparkBurst(x, 0.9, z, '#ff681d', 36, 13, 19);
        this.spawnSparkBurst(x, 1, z, '#fff4b0', 14, 8, 13);
        fx.animate = t => {
          const blast = 1 - (1 - t) ** 3;
          fire.scale.setScalar(radius * (0.8 + 1.65 * blast));
          core.scale.setScalar(radius * (0.6 + Math.sin(Math.PI * t) * 0.65));
          heat.scale.setScalar(radius * (0.15 + 0.85 * blast));
        };
        return true;
      }
      case 'superconduct_storm': {
        this.lightning(fx, '#459aff', radius * 0.94, 0, 7);
        const frost = this.ring(fx, '#58baff', radius);
        const ice = this.ring(fx, '#cbfbff', radius * 0.7, 0.84, 0.18);
        this.sparkRing(x, z, radius * 0.55, '#87ecff', 32, 3.5, 3);
        this.spawnSparkBurst(x, 0.55, z, '#e1faff', 16, 11);
        fx.animate = t => {
          frost.scale.setScalar(radius * (0.54 + t * 0.46));
          ice.scale.setScalar(radius * (0.26 + t * 0.6));
          fx.group.rotation.y = 0.3 * t + 0.025 * Math.sin(t * 57);
        };
        return true;
      }
      case 'quake_pull': {
        const gravity = this.ring(fx, '#79ffbd', radius);
        const dust = this.ring(fx, '#ffb12e', radius * 0.75, 0.9, 0.16);
        const rocks = this.rockSpikes(fx, 9, radius, '#ffae32');
        this.sparkRing(x, z, radius * 0.94, '#ffd394', 38, -radius * 2.3, 1.3, 21);
        fx.animate = t => {
          gravity.scale.setScalar(radius * (1 - 0.94 * t));
          dust.scale.setScalar(radius * 0.8 * (1 - t) ** 2);
          rocks.scale.set(1 - t * 0.5, Math.sin(Math.PI * t), 1 - t * 0.5);
        };
        return true;
      }
      case 'melt_steam': {
        const core = this.flare(fx, '#ff491e', radius, 0.78);
        const mist = this.ring(fx, '#ffffff', radius, 0.85);
        const vapor = this.ring(fx, '#cfefff', radius, 0.64);
        this.sparkRing(x, z, radius * 0.48, '#effbff', 30, 1.8, 4.6, 40);
        this.spawnSparkBurst(x, 0.5, z, '#ff9836', 12, 6);
        fx.animate = t => {
          core.scale.setScalar(radius * (1.55 - 0.85 * t));
          mist.scale.setScalar(radius * (0.2 + 0.8 * t));
          vapor.scale.setScalar(radius * (0.26 + 0.56 * t));
          mist.position.y = 1.6 * t;
          vapor.position.y = 2.8 * t;
          mist.rotation.x = -Math.PI / 2 + 0.16 * Math.sin(t * 10);
          vapor.rotation.y = 0.22 * Math.cos(t * 12);
        };
        return true;
      }
      case 'golden_barrage': {
        const outer = this.ring(fx, '#ffb321', radius, 1);
        const inner = this.ring(fx, '#fff59d', radius * 0.62, 1, 0.12);
        const glyphMat = this.light(fx, '#ffe785', 0.9, 'glow');
        for (const circle of [outer, inner]) {
          for (let i = 0; i < 8; i++) {
            const a = i * TAU / 8;
            const glyph = new THREE.Mesh(this.planeGeo, glyphMat);
            glyph.position.set(Math.cos(a), Math.sin(a), 0.01);
            glyph.rotation.z = a;
            glyph.scale.set(0.56, 0.12, 1);
            circle.add(glyph);
          }
        }
        this.column(fx, '#ffce26', radius * 0.23, 9, 1, true);
        this.column(fx, '#fff7b0', radius * 0.08, 10, 0.95);
        this.sparkRing(x, z, radius * 0.58, '#ffdd42', 34, 0.4, 6.5, 18);
        fx.animate = t => {
          outer.rotation.z = t * 2.8;
          inner.rotation.z = -t * 4.5;
          fx.group.scale.y = 0.3 + 0.7 * Math.sin(Math.PI * t);
        };
        return true;
      }
      case 'tide_counter': {
        const wave = this.ring(fx, '#079aff', radius, 0.95);
        const foam = this.ring(fx, '#62fff7', radius * 0.7, 0.92);
        this.lightning(fx, '#1acaff', radius * 0.73, 0, 4);
        this.sparkRing(x, z, radius * 0.45, '#63ffff', 38, radius * 1.6, 3.6);
        fx.animate = t => {
          wave.scale.setScalar(radius * (0.28 + 0.72 * t));
          foam.scale.setScalar(radius * (0.18 + 0.67 * t));
          foam.position.y = 0.95 * Math.sin(Math.PI * t);
          fx.group.rotation.y = t * 1.6;
        };
        return true;
      }
      default:
        return false;
    }
  }

  spawnSkillFx(fxType: string, params: Record<string, number | string>): void {
    const x = Number(params.x ?? 0);
    const z = Number(params.z ?? 0);
    const tx = Number(params.tx ?? params.toX ?? x);
    const tz = Number(params.tz ?? params.toZ ?? z);
    const radius = Math.max(0.5, Number(params.radius ?? params.range ?? 3.6));
    const angle = Number(params.angle ?? params.facing ?? 0);
    const color = String(params.color ?? this.defaultColorForFx(fxType));
    const warning = fxType === 'charge_line' || fxType === 'warn_circle' || fxType === 'danger_circle';
    if (this.activeFxList.length >= MAX_ACTIVE_FX) {
      const oldest = this.activeFxList.findIndex(item => !item.warning);
      if (oldest < 0 && !warning) return;
      this.releaseFx(Math.max(0, oldest));
    }
    const group = new THREE.Group();
    group.position.set(x, 0.08, z);
    const fx: ActiveFx = {
      group, warning, age: 0, duration: Math.max(0.12, Number(params.duration ?? 0.38)),
      materials: [], geometries: [], animate: () => {},
    };

    if (fxType === 'charge_line') {
      const length = Math.max(2, Number(params.length ?? 11));
      const width = Math.max(0.6, Number(params.width ?? 1.5));
      group.rotation.y = params.tx !== undefined || params.toX !== undefined
        ? Math.atan2(tx - x, tz - z) : angle;
      const strip = new THREE.Mesh(this.planeGeo, this.light(fx, '#ef2222', 0.38));
      strip.rotation.x = -Math.PI / 2;
      strip.scale.set(width, length, 1);
      strip.position.z = length / 2;
      const left = new THREE.Mesh(this.planeGeo, this.light(fx, '#ff6252', 0.94));
      left.rotation.x = -Math.PI / 2;
      left.scale.set(0.11, length, 1);
      left.position.set(-width / 2, 0.01, length / 2);
      const right = left.clone();
      right.position.x = width / 2;
      const pulse = new THREE.Mesh(this.planeGeo, this.light(fx, '#ffe6b5', 1, 'glow'));
      pulse.rotation.x = -Math.PI / 2;
      pulse.scale.set(width * 1.8, 0.98, 1);
      group.add(strip, left, right, pulse);
      fx.duration = Math.max(0.35, fx.duration);
      fx.animate = t => {
        pulse.position.z = length * t;
        strip.material.opacity = 0.34 + 0.16 * Math.sin(t * TAU * 3);
        left.material.opacity = 0.7 + t * 0.3;
      };
    } else if (warning) {
      const edge = this.ring(fx, '#ff392e', radius);
      const scan = this.ring(fx, '#ffcd91', radius, 0.95, 0.03);
      const fill = new THREE.Mesh(this.discGeo, this.light(fx, '#ff231b', 0.32));
      fill.rotation.x = -Math.PI / 2;
      group.add(fill);
      fx.duration = Math.max(0.45, fx.duration);
      fx.animate = t => {
        fill.scale.setScalar(radius * t);
        scan.scale.setScalar(radius * t);
        edge.scale.setScalar(radius);
        fill.material.opacity = 0.24 + 0.16 * t;
        scan.position.y = 0.04 + 0.03 * Math.sin(t * TAU * 3);
      };
    } else if (fxType === 'thunder_shuriken' || fxType === 'lightning' || fxType === 'chain_lightning') {
      this.lightning(fx, color, tx - x, tz - z);
      const hit = this.ring(fx, color, 1);
      hit.position.set(tx - x, 0, tz - z);
      this.spawnSparkBurst(tx, 0.45, tz, color, 13, 6, 16);
      this.spawnSparkBurst(tx, 0.5, tz, '#edfcff', 6, 5);
      fx.duration = 0.26;
      fx.animate = t => hit.scale.setScalar(0.25 + 1.3 * t);
    } else if (fxType === 'flame_slash' || fxType === 'slash') {
      group.position.y = 0.78;
      const blade = new THREE.Mesh(this.slashGeo, this.light(fx, color, 1, 'ring'));
      const core = new THREE.Mesh(this.slashGeo, this.light(fx, '#ffe6a5', 0.95, 'ring'));
      blade.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
      core.rotation.copy(blade.rotation);
      core.scale.setScalar(0.88);
      group.add(blade, core);
      for (let i = 0; i < 18; i++) {
        const a = angle + 1.6 * (i / 17 - 0.5);
        this.spawnTrailSpark(x + Math.sin(a) * radius * 0.78, 0.78,
          z + Math.cos(a) * radius * 0.78, i % 3 ? color : '#ffda75', 16, 0.38);
      }
      fx.duration = 0.28;
      fx.animate = t => {
        group.scale.setScalar(radius * (0.5 + 0.65 * t));
        group.rotation.y = angle + (t - 0.5) * 0.92;
      };
    } else if (fxType === 'earth_hammer' || fxType === 'quake' || fxType === 'shockwave') {
      this.ring(fx, color, radius);
      this.rockSpikes(fx, 6, radius, color);
      fx.duration = 0.45;
      fx.animate = t => group.scale.setScalar(0.1 + 0.9 * t);
    } else if (fxType === 'screen_pulse') {
      const outer = this.ring(fx, color, 1);
      const inner = this.ring(fx, '#ff9b85', 1, 0.72, 0.12);
      const range = Math.max(26, radius);
      this.sparkRing(x, z, 1.2, color, 64, range * 2.6, 1.8, 21);
      fx.duration = 0.52;
      fx.animate = t => {
        outer.scale.setScalar(1.2 + (range - 1.2) * t);
        inner.scale.setScalar(0.8 + range * 0.77 * t);
      };
    } else if (fxType === 'blood_pillar' || fxType === 'venom_pillar' || fxType === 'shadow_pillar') {
      this.column(fx, '#fff5de', radius * 0.11, 10, 0.86);
      this.column(fx, color, radius * 0.29, 9.6, 0.95);
      const shell = this.column(fx, color, radius * 0.54, 9, 0.96, true);
      const wave = this.ring(fx, color, radius);
      const base = this.ring(fx, '#ffedb7', 1, 0.8, 0.06);
      this.sparkRing(x, z, radius * 0.34, color, 32, 1.1, 9, 19);
      this.spawnBrickBurst(x, z, fxType === 'venom_pillar' ? '#581c87'
        : fxType === 'shadow_pillar' ? '#18181b' : '#7f1d1d', 14);
      this.spawnBrickBurst(x, z, color, 10);
      fx.duration = 0.58;
      fx.animate = t => {
        shell.rotation.y = t * 5.8;
        wave.scale.setScalar(radius * (0.2 + 0.8 * t));
        base.scale.setScalar(radius * (0.28 + 0.26 * Math.sin(t * Math.PI)));
      };
    } else if (fxType === 'synergy_burst' && this.synergyFx(fx, String(params.synergyId), radius)) {
      // 专属连携已设置各层动画。
    } else if (/synergy|blast|storm|barrage|steam|pillar/.test(fxType) ||
               fxType === 'facility_complete' || fxType === 'levelup') {
      const pillar = this.column(fx, color, radius * 0.32, 7.5, 0.85, true);
      const wave = this.ring(fx, color, 1);
      this.spawnBrickBurst(x, z, color, 12);
      fx.duration = 0.55;
      fx.animate = t => {
        pillar.rotation.y = t * 3;
        wave.scale.setScalar(0.35 + (radius - 0.35) * t);
      };
    } else {
      group.position.y = 0.28;
      this.ring(fx, color, 1);
      if (fxType === 'gold_kunai' || fxType === 'frost_shuriken' || fxType === 'green_orb') {
        this.flare(fx, color, 1.4, 0.4);
      }
      fx.animate = t => group.scale.setScalar(0.35 + (radius - 0.35) * t);
    }

    fx.animate(0);
    this.root.add(group);
    this.activeFxList.push(fx);
  }

  private defaultColorForFx(fxType: string): string {
    if (fxType === 'blood_pillar' || fxType === 'screen_pulse') return '#ff244d';
    if (fxType === 'venom_pillar') return '#a3ff3f';
    if (fxType === 'shadow_pillar') return '#ad5cff';
    if (fxType.includes('flame') || fxType.includes('fire')) return '#ff5722';
    if (fxType.includes('thunder') || fxType.includes('lightning')) return '#3b82f6';
    if (fxType.includes('frost') || fxType.includes('ice')) return '#38bdf8';
    if (fxType.includes('earth') || fxType.includes('quake')) return '#d97706';
    if (fxType.includes('green') || fxType.includes('energy')) return '#22c55e';
    if (fxType.includes('cyclone') || fxType.includes('wind')) return '#10b981';
    if (fxType.includes('water') || fxType.includes('tide')) return '#06b6d4';
    if (fxType.includes('warn') || fxType.includes('charge')) return '#ef4444';
    return '#fbbf24';
  }

  /**
   * 同步地面经验晶体与乐高 Studs 圆钉金币（对象池零分配）
   */
  syncPickups(pickups: PickupItem[]): void {
    const aliveIds = new Set<number>();

    for (let i = 0; i < pickups.length; i++) {
      const item = pickups[i];
      aliveIds.add(item.id);
      let entry = this.activePickups.get(item.id);

      if (!entry) {
        if (item.kind === 'xp') {
          const mesh =
            this.freeXpPool.pop() ?? new THREE.Mesh(this.xpGeo, this.xpMat);
          mesh.visible = true;
          this.root.add(mesh);
          entry = { group: mesh, kind: 'xp' };
        } else if (item.kind === 'stud') {
          const g = this.freeStudPool.pop() ?? this.createStudMesh();
          const tier = item.tier ?? 'gold';
          const mat = this.studMats[tier];
          g.children.forEach((child) => {
            if (child instanceof THREE.Mesh) child.material = mat;
          });
          g.visible = true;
          this.root.add(g);
          entry = { group: g, kind: 'stud' };
        } else {
          const g =
            this.freeRelicPools[item.kind].pop() ?? this.createRelicMesh(item.kind);
          g.visible = true;
          this.root.add(g);
          entry = { group: g, kind: item.kind };
        }
        this.activePickups.set(item.id, entry);
      }

      const isRelic =
        item.kind === 'magnet' || item.kind === 'heal' || item.kind === 'frenzy';
      const bob = Math.sin(this.elapsedTime * (isRelic ? 5.2 : 4.5) + item.id * 0.7) * (isRelic ? 0.16 : 0.1);
      entry.group.position.set(
        item.x,
        (isRelic ? 0.65 : item.magnetized ? 0.58 : 0.34) + bob,
        item.z,
      );
      entry.group.rotation.y =
        this.elapsedTime * (isRelic ? 3.2 : item.magnetized ? 6.5 : 2.6) + item.id;
    }

    // 回收已被拾取的物体到空闲池
    for (const [id, entry] of this.activePickups) {
      if (!aliveIds.has(id)) {
        entry.group.visible = false;
        if (entry.kind === 'xp') {
          this.freeXpPool.push(entry.group as THREE.Mesh);
        } else if (entry.kind === 'stud') {
          this.freeStudPool.push(entry.group as THREE.Group);
        } else {
          this.freeRelicPools[entry.kind].push(entry.group as THREE.Group);
        }
        this.activePickups.delete(id);
      }
    }
  }

  private createRelicMesh(kind: 'magnet' | 'heal' | 'frenzy'): THREE.Group {
    const g = new THREE.Group();
    if (kind === 'heal') {
      const bowl = new THREE.Mesh(this.bowlGeo, this.healMat);
      const rim = new THREE.Mesh(this.studBaseGeo, this.studMats.gold);
      rim.scale.set(1.45, 0.5, 1.45);
      rim.position.y = 0.14;
      const tea = new THREE.Mesh(this.studTopGeo, this.frenzyMat);
      tea.position.y = 0.2;
      g.add(bowl, rim, tea);
    } else if (kind === 'magnet') {
      const arc = new THREE.Mesh(this.magnetArcGeo, this.magnetRedMat);
      arc.position.y = 0.08;
      const tipL = new THREE.Mesh(this.studTopGeo, this.magnetBlueMat);
      tipL.position.set(-0.28, -0.02, 0);
      const tipR = new THREE.Mesh(this.studTopGeo, this.magnetBlueMat);
      tipR.position.set(0.28, -0.02, 0);
      g.add(arc, tipL, tipR);
    } else {
      const crystal = new THREE.Mesh(this.frenzyGeo, this.frenzyMat);
      crystal.scale.set(0.85, 1.45, 0.85);
      const base = new THREE.Mesh(this.studBaseGeo, this.studMats.gold);
      base.position.y = -0.34;
      g.add(crystal, base);
    }
    return g;
  }

  private createStudMesh(): THREE.Group {
    const g = new THREE.Group();
    const base = new THREE.Mesh(this.studBaseGeo, this.studMats.gold);
    const top = new THREE.Mesh(this.studTopGeo, this.studMats.gold);
    top.position.y = 0.08;
    g.add(base, top);
    return g;
  }

  update(dt: number): void {
    this.elapsedTime += dt;

    // 1. 更新乐高积木碎片物理
    const gravity = 22;
    for (let i = 0; i < this.brickPool.length; i++) {
      const p = this.brickPool[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }

      p.vy -= gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += p.rx * dt;
      p.mesh.rotation.y += p.ry * dt;
      p.mesh.rotation.z += p.rz * dt;

      if (p.mesh.position.y < 0.1) {
        p.mesh.position.y = 0.1;
        p.vy = Math.abs(p.vy) * 0.42;
        p.vx *= 0.72;
        p.vz *= 0.72;
      }

      const t = p.age / p.life;
      if (t > 0.65) {
        const fade = Math.max(0.01, (1 - t) / 0.35);
        p.mesh.scale.copy(p.shape).multiplyScalar(p.baseScale * fade);
      }
    }

    this.sparks.update(dt);
    for (let i = this.activeFxList.length - 1; i >= 0; i--) {
      const fx = this.activeFxList[i];
      fx.age += dt;
      if (fx.age >= fx.duration) {
        this.releaseFx(i);
        continue;
      }
      const t = fx.age / fx.duration;
      fx.animate(t);
      if (!fx.warning) {
        const alpha = 1 - t * t * (3 - 2 * t);
        for (const entry of fx.materials) entry.mat.opacity = entry.opacity * alpha;
      }
    }
  }

  clearEffects(): void {
    while (this.activeFxList.length) this.releaseFx(this.activeFxList.length - 1);
    this.sparks.clear();
    for (const p of this.brickPool) {
      p.active = p.mesh.visible = false;
    }
  }

  dispose(): void {
    this.clearEffects();
    this.sparks.dispose();

    this.brickGeo.dispose();
    this.ringGeo.dispose();
    this.discGeo.dispose();
    this.slashGeo.dispose();
    this.pillarGeo.dispose();
    this.coreGeo.dispose();
    this.planeGeo.dispose();
    this.spikeGeo.dispose();
    this.xpGeo.dispose();
    this.studBaseGeo.dispose();
    this.studTopGeo.dispose();
    this.bowlGeo.dispose();
    this.frenzyGeo.dispose();
    this.magnetArcGeo.dispose();

    this.xpMat.dispose();
    this.healMat.dispose();
    this.frenzyMat.dispose();
    this.magnetRedMat.dispose();
    this.magnetBlueMat.dispose();
    Object.values(this.studMats).forEach((m) => m.dispose());
    for (const mat of this.colorMatCache.values()) {
      mat.dispose();
    }
    this.colorMatCache.clear();
    this.activePickups.clear();
    this.freeXpPool.length = 0;
    this.freeStudPool.length = 0;
    this.freeRelicPools.magnet.length = 0;
    this.freeRelicPools.heal.length = 0;
    this.freeRelicPools.frenzy.length = 0;
    this.scene.remove(this.root);
  }
}
