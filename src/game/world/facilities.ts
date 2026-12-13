import * as THREE from 'three';
import type { FacilityConfig, FacilityState } from '../types';
import { FACILITIES } from '../config';
import { BrickBatch } from './mapBuilder';

const DOJO_SOUTH_GATE_X = 0;
const DOJO_SOUTH_GATE_Z = 22;

interface FacilityVisual {
  root: THREE.Group;
  propGroup: THREE.Group;
  ringMesh: THREE.Mesh;
  progressRing: THREE.Mesh;
  beamMesh: THREE.Mesh;
  animatedPart?: THREE.Object3D;
  ringMat: THREE.MeshBasicMaterial;
  progressMat: THREE.MeshBasicMaterial;
  beamMat: THREE.MeshBasicMaterial;
}

export class FacilityManager {
  private readonly scene: THREE.Scene;
  private readonly root = new THREE.Group();
  private readonly states: FacilityState[] = [];
  private readonly visuals = new Map<string, FacilityVisual>();

  private readonly geosToDispose: THREE.BufferGeometry[] = [];
  private readonly matsToDispose: THREE.Material[] = [];
  private elapsed = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.root.name = 'FacilityManagerRoot';
    this.scene.add(this.root);

    this.initVisuals();
    this.reset();
  }

  private trackGeo<T extends THREE.BufferGeometry>(geo: T): T {
    this.geosToDispose.push(geo);
    return geo;
  }

  private trackMat<T extends THREE.Material>(mat: T): T {
    this.matsToDispose.push(mat);
    return mat;
  }

  private initVisuals(): void {
    const beamGeo = this.trackGeo(new THREE.CylinderGeometry(0.45, 0.75, 11, 14, 1, true));

    for (const cfg of FACILITIES) {
      const facRoot = new THREE.Group();
      facRoot.position.set(cfg.x, 0, cfg.z);
      this.root.add(facRoot);

      // 地面互动范围光环
      const ringMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.48,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const ringMesh = new THREE.Mesh(
        this.trackGeo(new THREE.RingGeometry(cfg.radius - 0.35, cfg.radius, 40)),
        ringMat,
      );
      ringMesh.rotation.x = -Math.PI * 0.5;
      ringMesh.position.y = 0.165;

      // 地面充能进度内环
      const progressMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          color: '#facc15',
          transparent: true,
          opacity: 0.28,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const progressRing = new THREE.Mesh(
        this.trackGeo(new THREE.CircleGeometry(cfg.radius - 0.35, 36)),
        progressMat,
      );
      progressRing.rotation.x = -Math.PI * 0.5;
      progressRing.position.y = 0.158;
      progressRing.scale.setScalar(0.01);

      // 远景导引光柱
      const beamMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const beamMesh = new THREE.Mesh(beamGeo, beamMat);
      beamMesh.position.y = 5.5;

      const propGroup = new THREE.Group();
      const animatedPart = this.buildFacilityProp(cfg, propGroup);

      facRoot.add(ringMesh, progressRing, beamMesh, propGroup);

      this.visuals.set(cfg.id, {
        root: facRoot,
        propGroup,
        ringMesh,
        progressRing,
        beamMesh,
        animatedPart,
        ringMat,
        progressMat,
        beamMat,
      });
    }
  }

  private buildAltarBase(parent: THREE.Group, accent: THREE.ColorRepresentation): void {
    const blocks = new BrickBatch();
    const clips = new BrickBatch();
    const studs = new BrickBatch();
    const dark = '#30374b';
    const gold = '#ffbc40';
    // 每层用五排逐级缩短的砖收角，最外沿仍在原 2.1m 半径内。
    for (const [tier, size] of [3.84, 3.04, 2.24, 1.44].entries()) {
      const cell = size / 5;
      const y = 0.17 + tier * 0.2;
      const color = [dark, '#ab9f91', '#52576a', '#dfcaa1'][tier];
      for (let row = -2; row <= 2; row++) {
        const span = Math.abs(row) === 2 ? 2 : Math.abs(row) === 1 ? 4 : 5;
        const count = span === 5 ? 3 : 2;
        const width = span * cell / count;
        for (let i = 0; i < count; i++) {
          const x = (i - (count - 1) / 2) * width;
          blocks.add(color, x, y, row * cell, width - 0.012, 0.198, cell - 0.008);
        }
      }
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const x = 1.21 * sx;
        const z = 1.21 * sz;
        blocks.add(dark, x, 0.17, z, 0.53, 0.19, 0.53);
        clips.add(gold, x, 0.32, z, 0.53, 0.12, 0.53);
        clips.add(dark, x, 0.52, z, 0.37, 0.28, 0.37);
        clips.add(gold, x, 0.68, z, 0.48, 0.12, 0.48);
        for (const s of [-1, 1]) {
          clips.add('#9499a4', x + s * 0.19, 0.78, z, 0.1, 0.21, 0.33);
        }
        studs.add(accent, x, 0.84, z, 0.28, 0.2, 0.28);
        studs.add(gold, sx * 0.51, 0.307, sz * 1.72, 0.22, 0.085, 0.22);
        studs.add(gold, sx * 1.72, 0.307, sz * 0.21, 0.22, 0.085, 0.22);
      }
    }
    studs.add(gold, 0, 0.9, 0, 1.2, 0.08, 1.2);
    studs.add(accent, 0, 0.96, 0, 0.95, 0.05, 0.95);
    const mat = this.trackMat(new THREE.MeshStandardMaterial({ roughness: 0.34, metalness: 0.06 }));
    const box = this.trackGeo(new THREE.BoxGeometry());
    blocks.mount(parent, box, mat, true);
    clips.mount(parent, box, mat);
    studs.mount(parent, this.trackGeo(new THREE.CylinderGeometry(0.5, 0.5, 1, 10)), mat);
  }

  private buildFacilityProp(cfg: FacilityConfig, parent: THREE.Group): THREE.Object3D {
    const accentMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.35,
      }),
    );
    if (cfg.type === 'altar_hold') {
      this.buildAltarBase(parent, cfg.color);
      const crystal = new THREE.Mesh(this.trackGeo(new THREE.OctahedronGeometry(0.95, 0)), accentMat);
      crystal.position.y = 2.4;
      crystal.castShadow = true;
      parent.add(crystal);
      return crystal;
    }

    const stoneMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: '#a8a29e', roughness: 0.68 }),
    );
    const goldMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.25, metalness: 0.78 }),
    );
    const darkMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.45, metalness: 0.4 }),
    );

    if (cfg.type === 'escort_cart') {
      // 陈大师面条补给车（有轮子 + 餐车厢 + 招牌大碗）
      const cart = new THREE.Group();
      const body = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.0, 1.35, 3.0)), accentMat);
      body.position.y = 1.05;
      body.castShadow = true;

      const roof = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.3, 0.22, 3.3)), goldMat);
      roof.position.y = 2.45;
      roof.castShadow = true;

      const postGeo = this.trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 1.0, 8));
      for (const [px, pz] of [
        [-0.95, -1.35],
        [0.95, -1.35],
        [-0.95, 1.35],
        [0.95, 1.35],
      ]) {
        const post = new THREE.Mesh(postGeo, darkMat);
        post.position.set(px, 1.95, pz);
        cart.add(post);
      }

      const bowl = new THREE.Mesh(
        this.trackGeo(new THREE.CylinderGeometry(0.68, 0.42, 0.55, 12)),
        this.trackMat(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 })),
      );
      bowl.position.y = 2.85;

      const wheelGeo = this.trackGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.24, 12));
      for (const [wx, wz] of [
        [-1.08, -1.0],
        [1.08, -1.0],
        [-1.08, 1.0],
        [1.08, 1.0],
      ]) {
        const w = new THREE.Mesh(wheelGeo, darkMat);
        w.rotation.z = Math.PI * 0.5;
        w.position.set(wx, 0.42, wz);
        cart.add(w);
      }

      cart.add(body, roof, bowl);
      parent.add(cart);
      return bowl;
    }

    if (cfg.type === 'forge_purge') {
      // 铁匠腐化熔炉：重型方炉 + 炽热炉心
      const furnace = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.4, 2.2, 2.4)), darkMat);
      furnace.position.y = 1.1;
      furnace.castShadow = true;
      const core = new THREE.Mesh(this.trackGeo(new THREE.OctahedronGeometry(0.85, 0)), accentMat);
      core.position.y = 2.7;
      parent.add(furnace, core);
      return core;
    }

    if (cfg.type === 'bell_guardian') {
      // 翡翠古钟基座 + 悬钟
      const frame = new THREE.Group();
      const pGeo = this.trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 3.2, 8));
      const pL = new THREE.Mesh(pGeo, darkMat);
      pL.position.set(-1.1, 1.6, 0);
      const pR = new THREE.Mesh(pGeo, darkMat);
      pR.position.set(1.1, 1.6, 0);
      const beam = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.8, 0.35, 0.45)), stoneMat);
      beam.position.y = 3.25;
      const bell = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.55, 0.85, 1.2, 12)), goldMat);
      bell.position.y = 2.35;
      bell.castShadow = true;
      frame.add(pL, pR, beam, bell);
      parent.add(frame);
      return bell;
    }

    // harbor_beacon: 旧港灯塔
    const tower = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.85, 1.35, 4.4, 10)), stoneMat);
    tower.position.y = 2.2;
    tower.castShadow = true;
    const stripe = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(1.06, 1.18, 1.2, 10)), accentMat);
    stripe.position.y = 2.4;
    const beaconHead = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.65, 0.65, 0.85, 10)), goldMat);
    beaconHead.position.y = 4.8;
    const cap = new THREE.Mesh(this.trackGeo(new THREE.ConeGeometry(0.9, 0.7, 10)), darkMat);
    cap.position.y = 5.55;
    parent.add(tower, stripe, beaconHead, cap);
    return beaconHead;
  }

  reset(): void {
    this.states.length = 0;
    for (const cfg of FACILITIES) {
      const state: FacilityState = {
        id: cfg.id,
        type: cfg.type,
        name: cfg.name,
        zoneName: cfg.zoneName,
        x: cfg.x,
        z: cfg.z,
        radius: cfg.radius,
        state: 'idle',
        progress: 0,
        target: cfg.target,
        timer: 0,
        spawnedGuard: false,
      };
      if (cfg.type === 'escort_cart') {
        state.cartX = cfg.x;
        state.cartZ = cfg.z;
      }
      this.states.push(state);

      const vis = this.visuals.get(cfg.id);
      if (vis) {
        vis.root.position.set(cfg.x, 0, cfg.z);
        vis.progressRing.scale.setScalar(0.01);
        vis.ringMat.color.set(cfg.color);
        vis.ringMat.opacity = 0.48;
        vis.beamMat.opacity = 0.22;
        vis.beamMesh.visible = true;
      }
    }
  }

  getStates(): FacilityState[] {
    return this.states;
  }

  private getFacCenter(fac: FacilityState): { x: number; z: number } {
    if (fac.type === 'escort_cart' && fac.cartX !== undefined && fac.cartZ !== undefined) {
      return { x: fac.cartX, z: fac.cartZ };
    }
    return { x: fac.x, z: fac.z };
  }

  getNearbyInteractable(px: number, pz: number): FacilityState | null {
    let best: FacilityState | null = null;
    let bestDistSq = Infinity;

    for (const fac of this.states) {
      if (fac.state !== 'idle') continue;
      const c = this.getFacCenter(fac);
      const dx = px - c.x;
      const dz = pz - c.z;
      const distSq = dx * dx + dz * dz;
      if (distSq <= fac.radius * fac.radius && distSq < bestDistSq) {
        bestDistSq = distSq;
        best = fac;
      }
    }
    return best;
  }

  tryInteract(px: number, pz: number): FacilityState | null {
    const target = this.getNearbyInteractable(px, pz);
    if (!target) return null;
    target.state = 'active';
    target.timer = 0;
    return target;
  }

  onGuardKilled(facilityId: string): void {
    const fac = this.states.find((s) => s.id === facilityId);
    if (!fac || fac.state !== 'active') return;
    fac.progress = Math.min(fac.target, fac.progress + 1);
  }

  update(
    dt: number,
    px: number,
    pz: number,
    recentKillsInZone: number,
    onSpawnGuard: (fac: FacilityState) => void,
    onCompleted: (fac: FacilityState) => void,
  ): void {
    this.elapsed += dt;

    for (const fac of this.states) {
      const cfg = FACILITIES.find((f) => f.id === fac.id)!;
      const vis = this.visuals.get(fac.id);

      if (fac.state === 'active') {
        fac.timer += dt;

        // 首次激活触发守卫刷怪回调
        if (!fac.spawnedGuard) {
          fac.spawnedGuard = true;
          onSpawnGuard(fac);
        }

        const c = this.getFacCenter(fac);
        const inside = (px - c.x) ** 2 + (pz - c.z) ** 2 <= fac.radius * fac.radius;

        if (fac.type === 'altar_hold') {
          if (inside) {
            fac.progress = Math.min(fac.target, fac.progress + dt * (1.0 + recentKillsInZone * 0.12));
          }
        } else if (fac.type === 'escort_cart') {
          const rate = 100 / Math.max(1, cfg.duration);
          if (inside) {
            fac.progress = Math.min(
              fac.target,
              fac.progress + dt * (rate + recentKillsInZone * 0.6),
            );
          }
          const t = Math.min(1, fac.progress / fac.target);
          const nx = cfg.x + (DOJO_SOUTH_GATE_X - cfg.x) * t;
          const nz = cfg.z + (DOJO_SOUTH_GATE_Z - cfg.z) * t;
          const prevX = fac.cartX ?? cfg.x;
          const prevZ = fac.cartZ ?? cfg.z;
          fac.cartX = nx;
          fac.cartZ = nz;
          if (vis) {
            vis.root.position.set(nx, 0, nz);
            if (Math.hypot(nx - prevX, nz - prevZ) > 0.001) {
              vis.propGroup.rotation.y = Math.atan2(DOJO_SOUTH_GATE_X - cfg.x, DOJO_SOUTH_GATE_Z - cfg.z);
            }
          }
        } else if (fac.type === 'forge_purge') {
          // 靠 onGuardKilled(fac_forge) 完成
        } else if (fac.type === 'bell_guardian' || fac.type === 'harbor_beacon') {
          if (inside) {
            fac.progress = Math.min(
              fac.target,
              fac.progress + dt * (1.0 + recentKillsInZone * 0.18),
            );
          }
        }

        if (fac.progress >= fac.target) {
          fac.progress = fac.target;
          fac.state = 'completed';
          onCompleted(fac);
        }
      }

      // 更新 3D 表现
      if (vis) {
        const ratio = Math.max(0.01, Math.min(1, fac.progress / Math.max(1, fac.target)));
        if (fac.state === 'idle') {
          vis.ringMat.opacity = 0.35 + Math.sin(this.elapsed * 3) * 0.14;
          vis.beamMat.opacity = 0.18 + Math.sin(this.elapsed * 2.4) * 0.08;
          vis.progressRing.scale.setScalar(0.01);
        } else if (fac.state === 'active') {
          vis.ringMat.opacity = 0.72 + Math.sin(this.elapsed * 7) * 0.2;
          vis.beamMat.opacity = 0.36;
          vis.progressRing.scale.setScalar(ratio);
          vis.progressMat.opacity = 0.35;
        } else {
          // completed
          vis.ringMat.color.set('#facc15');
          vis.ringMat.opacity = 0.24;
          vis.progressRing.scale.setScalar(1);
          vis.progressMat.opacity = 0.12;
          vis.beamMesh.visible = false;
        }

        if (vis.animatedPart) {
          if (fac.type === 'altar_hold' || fac.type === 'forge_purge') {
            vis.animatedPart.rotation.y += dt * (fac.state === 'active' ? 3.8 : 1.4);
            vis.animatedPart.position.y = 2.4 + Math.sin(this.elapsed * 3.2) * 0.22;
          } else if (fac.type === 'bell_guardian') {
            vis.animatedPart.rotation.z =
              fac.state === 'active' ? Math.sin(this.elapsed * 8) * 0.22 : Math.sin(this.elapsed * 1.5) * 0.05;
          } else if (fac.type === 'harbor_beacon') {
            vis.animatedPart.rotation.y += dt * (fac.state === 'active' ? 6.0 : 1.5);
          }
        }
      }
    }
  }

  dispose(): void {
    this.root.traverse((obj) => {
      if (obj instanceof THREE.InstancedMesh) obj.dispose();
    });
    this.geosToDispose.forEach((g) => g.dispose());
    this.matsToDispose.forEach((m) => m.dispose());
    this.geosToDispose.length = 0;
    this.matsToDispose.length = 0;
    this.visuals.clear();
    this.scene.remove(this.root);
  }
}
