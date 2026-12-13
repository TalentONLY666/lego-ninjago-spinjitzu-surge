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
}

interface ActiveFx {
  kind: string;
  group: THREE.Group;
  age: number;
  duration: number;
  startScale: number;
  endScale: number;
  spinSpeed: number;
  mats: THREE.Material[];
  innerFill?: THREE.Mesh;
}

const MAX_BRICK_PARTICLES = 280;

const STUD_TIER_COLORS: Record<NonNullable<PickupItem['tier']>, string> = {
  silver: '#cbd5e1',
  gold: '#facc15',
  blue: '#38bdf8',
  purple: '#c084fc',
};

export class LegoFxSystem {
  private readonly scene: THREE.Scene;
  private readonly root = new THREE.Group();

  // 共享几何体与材质缓存
  private readonly brickGeo = new THREE.BoxGeometry(0.26, 0.18, 0.36);
  private readonly ringGeo = new THREE.RingGeometry(0.76, 1.0, 32);
  private readonly discGeo = new THREE.CircleGeometry(1.0, 28);
  private readonly slashGeo = new THREE.RingGeometry(0.55, 1.0, 20, 1, -0.85, 1.7);
  private readonly pillarGeo = new THREE.CylinderGeometry(0.55, 0.95, 7.5, 16, 1, true);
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
      });
    }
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
      p.mesh.scale.setScalar(p.baseScale);

      p.vx = Math.cos(angle) * spd;
      p.vy = 3.8 + Math.random() * 4.5;
      p.vz = Math.sin(angle) * spd;
      p.rx = (Math.random() - 0.5) * 14;
      p.ry = (Math.random() - 0.5) * 14;
      p.rz = (Math.random() - 0.5) * 14;
      p.age = 0;
      p.life = 0.65 + Math.random() * 0.4;
    }
  }

  /**
   * 对接 CombatCallbacks.onSpawnFx 的全部技能/连携/Boss预警特效
   */
  spawnSkillFx(fxType: string, params: Record<string, number | string>): void {
    const x = Number(params.x ?? 0);
    const z = Number(params.z ?? 0);
    const tx = params.tx !== undefined ? Number(params.tx) : params.toX !== undefined ? Number(params.toX) : x;
    const tz = params.tz !== undefined ? Number(params.tz) : params.toZ !== undefined ? Number(params.toZ) : z;
    const radius = Math.max(0.5, Number(params.radius ?? params.range ?? 3.6));
    const angle = Number(params.angle ?? params.facing ?? 0);
    const duration = Math.max(0.12, Number(params.duration ?? 0.38));
    const color = String(params.color ?? this.defaultColorForFx(fxType));

    // 1. 红色地面直线预警 (冲锋怪 / Boss 冲锋)
    if (fxType === 'charge_line') {
      const length = Math.max(2, Number(params.length ?? 11));
      const width = Math.max(0.6, Number(params.width ?? 1.5));
      const dirAngle =
        params.tx !== undefined || params.toX !== undefined
          ? Math.atan2(tx - x, tz - z)
          : angle;

      const fxGroup = new THREE.Group();
      fxGroup.position.set(x, 0.06, z);
      fxGroup.rotation.y = dirAngle;

      const bgMat = new THREE.MeshBasicMaterial({
        color: '#ef4444',
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const borderMat = new THREE.MeshBasicMaterial({
        color: '#fca5a5',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const strip = new THREE.Mesh(this.planeGeo, bgMat);
      strip.rotation.x = -Math.PI * 0.5;
      strip.scale.set(width, length, 1);
      strip.position.set(0, 0, length * 0.5);

      const borderL = new THREE.Mesh(this.planeGeo, borderMat);
      borderL.rotation.x = -Math.PI * 0.5;
      borderL.scale.set(0.1, length, 1);
      borderL.position.set(-width * 0.5, 0.01, length * 0.5);

      const borderR = borderL.clone();
      borderR.position.x = width * 0.5;

      fxGroup.add(strip, borderL, borderR);
      this.root.add(fxGroup);
      this.activeFxList.push({
        kind: 'charge_line',
        group: fxGroup,
        age: 0,
        duration: Math.max(0.35, duration),
        startScale: 1,
        endScale: 1,
        spinSpeed: 0,
        mats: [bgMat, borderMat],
      });
      return;
    }

    // 2. 圆形红圈预警 (Boss AOE)
    if (fxType === 'warn_circle' || fxType === 'danger_circle') {
      const fxGroup = new THREE.Group();
      fxGroup.position.set(x, 0.06, z);

      const outerMat = new THREE.MeshBasicMaterial({
        color: '#ef4444',
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const fillMat = new THREE.MeshBasicMaterial({
        color: '#dc2626',
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const ring = new THREE.Mesh(this.ringGeo, outerMat);
      ring.rotation.x = -Math.PI * 0.5;
      ring.scale.setScalar(radius);

      const fill = new THREE.Mesh(this.discGeo, fillMat);
      fill.rotation.x = -Math.PI * 0.5;
      fill.scale.setScalar(0.05);

      fxGroup.add(ring, fill);
      this.root.add(fxGroup);
      this.activeFxList.push({
        kind: 'warn_circle',
        group: fxGroup,
        age: 0,
        duration: Math.max(0.45, duration),
        startScale: radius,
        endScale: radius,
        spinSpeed: 0,
        mats: [outerMat, fillMat],
        innerFill: fill,
      });
      return;
    }

    // 3. 折线闪电
    if (
      fxType === 'thunder_shuriken' ||
      fxType === 'lightning' ||
      fxType === 'chain_lightning'
    ) {
      const fxGroup = new THREE.Group();
      const dx = tx - x;
      const dz = tz - z;
      const dist = Math.hypot(dx, dz) || 4;
      const segments = 6;
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const jitter = i === 0 || i === segments ? 0 : (Math.random() - 0.5) * 0.85;
        const px = x + dx * t + (-dz / dist) * jitter;
        const pz = z + dz * t + (dx / dist) * jitter;
        points.push(new THREE.Vector3(px, 0.85 + (i % 2) * 0.25, pz));
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 1,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      fxGroup.add(line);

      // 落点电环
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const hitRing = new THREE.Mesh(this.ringGeo, ringMat);
      hitRing.rotation.x = -Math.PI * 0.5;
      hitRing.position.set(tx, 0.08, tz);
      hitRing.scale.setScalar(1.2);
      fxGroup.add(hitRing);

      this.root.add(fxGroup);
      this.activeFxList.push({
        kind: 'lightning',
        group: fxGroup,
        age: 0,
        duration: 0.24,
        startScale: 1,
        endScale: 1,
        spinSpeed: 0,
        mats: [lineMat, ringMat],
      });
      return;
    }

    // 4. 扇形火斩 / 刀光
    if (fxType === 'flame_slash' || fxType === 'slash') {
      const fxGroup = new THREE.Group();
      fxGroup.position.set(x, 0.78, z);
      fxGroup.rotation.y = angle;

      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const arc = new THREE.Mesh(this.slashGeo, mat);
      arc.rotation.x = -Math.PI * 0.5;
      // RingGeometry 默认弧度以 +X 为 0，旋转使其指向 +Z
      arc.rotation.z = -Math.PI * 0.5;
      fxGroup.add(arc);

      this.root.add(fxGroup);
      this.activeFxList.push({
        kind: 'flame_slash',
        group: fxGroup,
        age: 0,
        duration: 0.28,
        startScale: radius * 0.45,
        endScale: radius,
        spinSpeed: 3.5,
        mats: [mat],
      });
      return;
    }

    // 5. 大地裂震环
    if (fxType === 'earth_hammer' || fxType === 'quake' || fxType === 'shockwave') {
      const fxGroup = new THREE.Group();
      fxGroup.position.set(x, 0.08, z);

      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(this.ringGeo, mat);
      ring.rotation.x = -Math.PI * 0.5;
      fxGroup.add(ring);

      const spikeMat = new THREE.MeshStandardMaterial({
        color: '#92400e',
        emissive: color,
        emissiveIntensity: 0.3,
        roughness: 0.7,
        transparent: true,
        opacity: 0.9,
      });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const spike = new THREE.Mesh(this.spikeGeo, spikeMat);
        spike.position.set(Math.cos(a) * 0.72, 0.35, Math.sin(a) * 0.72);
        spike.rotation.z = -Math.cos(a) * 0.25;
        spike.rotation.x = Math.sin(a) * 0.25;
        fxGroup.add(spike);
      }

      this.root.add(fxGroup);
      this.activeFxList.push({
        kind: 'quake',
        group: fxGroup,
        age: 0,
        duration: 0.45,
        startScale: 0.4,
        endScale: radius,
        spinSpeed: 0,
        mats: [mat, spikeMat],
      });
      return;
    }

    // 5.5 全屏血雷天罚猩红脉冲波（急速扩散）
    if (fxType === 'screen_pulse') {
      const fxGroup = new THREE.Group();
      fxGroup.position.set(x, 0.14, z);

      const outerMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const innerMat = new THREE.MeshBasicMaterial({
        color: '#fca5a5',
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(this.ringGeo, outerMat);
      ring.rotation.x = -Math.PI * 0.5;
      const ringInner = new THREE.Mesh(this.discGeo, innerMat);
      ringInner.rotation.x = -Math.PI * 0.5;
      fxGroup.add(ring, ringInner);

      this.root.add(fxGroup);
      this.activeFxList.push({
        kind: 'screen_pulse',
        group: fxGroup,
        age: 0,
        duration: 0.52,
        startScale: 1.2,
        endScale: Math.max(26, radius),
        spinSpeed: 0,
        mats: [outerMat, innerMat],
      });
      return;
    }

    // 5.6 血雷天降 / 毒蚀震柱 / 暗影柱垂直光柱 + 碎石飞溅
    if (
      fxType === 'blood_pillar' ||
      fxType === 'venom_pillar' ||
      fxType === 'shadow_pillar'
    ) {
      const fxGroup = new THREE.Group();
      fxGroup.position.set(x, 0.08, z);

      const pillarMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const pillar = new THREE.Mesh(this.pillarGeo, pillarMat);
      pillar.position.y = 4.8;
      pillar.scale.set(radius * 0.36, 1.35, radius * 0.36);

      const ringMat = new THREE.MeshBasicMaterial({
        color: '#fef08a',
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const wave = new THREE.Mesh(this.ringGeo, ringMat);
      wave.rotation.x = -Math.PI * 0.5;
      fxGroup.add(pillar, wave);
      this.root.add(fxGroup);

      this.spawnBrickBurst(
        x,
        z,
        fxType === 'venom_pillar' ? '#581c87' : fxType === 'shadow_pillar' ? '#18181b' : '#7f1d1d',
        14,
      );
      this.spawnBrickBurst(x, z, color, 10);

      this.activeFxList.push({
        kind: 'blood_pillar',
        group: fxGroup,
        age: 0,
        duration: 0.52,
        startScale: 0.45,
        endScale: radius,
        spinSpeed: 6.5,
        mats: [pillarMat, ringMat],
      });
      return;
    }

    // 6. 连携大爆破光柱 / 设施完成冲天光柱
    if (
      fxType.includes('synergy') ||
      fxType.includes('blast') ||
      fxType.includes('storm') ||
      fxType.includes('barrage') ||
      fxType.includes('steam') ||
      fxType.includes('pillar') ||
      fxType === 'facility_complete' ||
      fxType === 'levelup'
    ) {
      const fxGroup = new THREE.Group();
      fxGroup.position.set(x, 0.08, z);

      const pillarMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.62,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const pillar = new THREE.Mesh(this.pillarGeo, pillarMat);
      pillar.position.y = 3.7;
      pillar.scale.set(radius * 0.28, 1, radius * 0.28);

      const ringMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const wave = new THREE.Mesh(this.ringGeo, ringMat);
      wave.rotation.x = -Math.PI * 0.5;

      fxGroup.add(pillar, wave);
      this.root.add(fxGroup);
      this.spawnBrickBurst(x, z, color, 12);

      this.activeFxList.push({
        kind: 'synergy_pillar',
        group: fxGroup,
        age: 0,
        duration: 0.55,
        startScale: 0.35,
        endScale: radius,
        spinSpeed: 4.5,
        mats: [pillarMat, ringMat],
      });
      return;
    }

    // 7. 通用元素飞镖/冰环/绿能球/旋风锁链/水浪护盾/苦无轨迹
    const fxGroup = new THREE.Group();
    fxGroup.position.set(x, 0.28, z);

    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(this.ringGeo, mat);
    ring.rotation.x = -Math.PI * 0.5;
    fxGroup.add(ring);

    if (fxType === 'gold_kunai' || fxType === 'frost_shuriken' || fxType === 'green_orb') {
      const orb = new THREE.Mesh(this.xpGeo, mat);
      orb.position.set(0, 0.4, 0);
      orb.scale.setScalar(1.35);
      fxGroup.add(orb);
    }

    this.root.add(fxGroup);
    this.activeFxList.push({
      kind: fxType,
      group: fxGroup,
      age: 0,
      duration,
      startScale: 0.35,
      endScale: radius,
      spinSpeed: fxType === 'cyclone_chain' ? 10 : 3,
      mats: [mat],
    });
  }

  private defaultColorForFx(fxType: string): string {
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
        p.mesh.scale.setScalar(p.baseScale * fade);
      }
    }

    // 2. 更新技能与预警特效
    for (let i = this.activeFxList.length - 1; i >= 0; i--) {
      const fx = this.activeFxList[i];
      fx.age += dt;
      const t = Math.min(1, fx.age / fx.duration);

      if (fx.kind === 'warn_circle' && fx.innerFill) {
        const r = Math.max(0.05, fx.startScale * t);
        fx.innerFill.scale.setScalar(r);
      } else if (fx.kind === 'charge_line') {
        const pulse = 0.45 + Math.sin(fx.age * 24) * 0.25;
        fx.mats.forEach((m) => {
          if ('opacity' in m) (m as THREE.MeshBasicMaterial).opacity = pulse;
        });
      } else {
        const scale = fx.startScale + (fx.endScale - fx.startScale) * t;
        if (fx.kind === 'synergy_pillar') {
          const wave = fx.group.children[1];
          if (wave) wave.scale.setScalar(scale);
        } else if (fx.kind !== 'lightning') {
          fx.group.scale.setScalar(scale);
        }
        fx.group.rotation.y += fx.spinSpeed * dt;
        const alpha = Math.max(0, 1 - t);
        fx.mats.forEach((m) => {
          if ('opacity' in m) (m as THREE.MeshBasicMaterial).opacity = alpha * 0.85;
        });
      }

      if (fx.age >= fx.duration) {
        this.root.remove(fx.group);
        fx.group.traverse((obj) => {
          if (obj instanceof THREE.Line) obj.geometry.dispose();
        });
        fx.mats.forEach((m) => m.dispose());
        this.activeFxList.splice(i, 1);
      }
    }
  }

  dispose(): void {
    for (const fx of this.activeFxList) {
      fx.group.traverse((obj) => {
        if (obj instanceof THREE.Line) obj.geometry.dispose();
      });
      fx.mats.forEach((m) => m.dispose());
    }
    this.activeFxList.length = 0;

    this.brickGeo.dispose();
    this.ringGeo.dispose();
    this.discGeo.dispose();
    this.slashGeo.dispose();
    this.pillarGeo.dispose();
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
