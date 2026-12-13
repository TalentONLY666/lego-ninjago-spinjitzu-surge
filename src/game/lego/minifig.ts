import * as THREE from 'three';
import type { EnemyKind, NinjaId, SupportId } from '../types';
import { NINJAS } from '../config';
import { getVfxStreakTexture } from './particles';
import {
  getEnemyFaceTexture,
  getNinjaFaceTexture,
  getNinjaTorsoTexture,
} from './textures';

export interface LegoCharacterRig {
  group: THREE.Group;
  update(
    dt: number,
    speed: number,
    facing: number,
    isDashing: boolean,
    spinjitzuActive: boolean,
    spinColor?: string,
  ): void;
  setFlash(flashing: boolean): void;
}

export interface LegoEnemyVisualExtra {
  stealthAlpha?: number;
  transformStage?: 1 | 2 | 3;
  isTransforming?: boolean;
  elementColor?: string;
}

export interface LegoEnemyRig {
  group: THREE.Group;
  update(
    dt: number,
    speed: number,
    facing: number,
    flashTimer: number,
    chillTimer: number,
    burnTimer: number,
    extra?: LegoEnemyVisualExtra,
  ): void;
}

// ============================================================
// 共享几何体与状态材质缓存（支撑 120+ 同屏怪物零内存泄漏）
// ============================================================

interface SharedGeos {
  headCyl: THREE.CylinderGeometry;
  stud: THREE.CylinderGeometry;
  torso: THREE.BoxGeometry;
  hip: THREE.BoxGeometry;
  leg: THREE.BoxGeometry;
  arm: THREE.BoxGeometry;
  claw: THREE.TorusGeometry;
  shoulder: THREE.BoxGeometry;
  swordBlade: THREE.BoxGeometry;
  swordHilt: THREE.CylinderGeometry;
  cape: THREE.BoxGeometry;
  tailSeg: THREE.CylinderGeometry;
}

let sharedGeos: SharedGeos | null = null;

function getSharedGeos(): SharedGeos {
  if (sharedGeos) return sharedGeos;
  sharedGeos = {
    headCyl: new THREE.CylinderGeometry(0.27, 0.27, 0.44, 16),
    stud: new THREE.CylinderGeometry(0.13, 0.13, 0.09, 12),
    torso: new THREE.BoxGeometry(0.56, 0.56, 0.34),
    hip: new THREE.BoxGeometry(0.54, 0.14, 0.3),
    leg: new THREE.BoxGeometry(0.22, 0.42, 0.28),
    arm: new THREE.BoxGeometry(0.16, 0.44, 0.18),
    claw: new THREE.TorusGeometry(0.085, 0.032, 8, 12, Math.PI * 1.45),
    shoulder: new THREE.BoxGeometry(0.24, 0.2, 0.34),
    swordBlade: new THREE.BoxGeometry(0.07, 0.72, 0.04),
    swordHilt: new THREE.CylinderGeometry(0.035, 0.035, 0.18, 8),
    cape: new THREE.BoxGeometry(0.56, 0.68, 0.06),
    tailSeg: new THREE.CylinderGeometry(0.2, 0.26, 0.34, 12),
  };
  return sharedGeos;
}

const enemyMatCache = new Map<string, THREE.MeshStandardMaterial>();
let stateMaterials: {
  flash: THREE.MeshStandardMaterial;
  chill: THREE.MeshStandardMaterial;
  burn: THREE.MeshStandardMaterial;
} | null = null;

function getStateMaterials() {
  if (stateMaterials) return stateMaterials;
  stateMaterials = {
    flash: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#ffffff',
      emissiveIntensity: 0.9,
      roughness: 0.2,
    }),
    chill: new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#38bdf8',
      emissiveIntensity: 0.45,
      roughness: 0.25,
    }),
    burn: new THREE.MeshStandardMaterial({
      color: '#fed7aa',
      emissive: '#f97316',
      emissiveIntensity: 0.5,
      roughness: 0.35,
    }),
  };
  return stateMaterials;
}

function getEnemyMat(
  key: string,
  color: string,
  roughness = 0.45,
  metalness = 0.15,
  map?: THREE.Texture,
  emissive?: string,
  emissiveIntensity = 0,
): THREE.MeshStandardMaterial {
  const existing = enemyMatCache.get(key);
  if (existing) return existing;
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    map: map ?? null,
    emissive: emissive ? new THREE.Color(emissive) : new THREE.Color('#000000'),
    emissiveIntensity,
  });
  enemyMatCache.set(key, mat);
  return mat;
}

/** 清理缓存的共享几何体与材质 */
export function disposeMinifigCaches(): void {
  if (sharedGeos) {
    Object.values(sharedGeos).forEach((g) => g.dispose());
    sharedGeos = null;
  }
  for (const m of enemyMatCache.values()) {
    m.dispose();
  }
  enemyMatCache.clear();
  if (stateMaterials) {
    stateMaterials.flash.dispose();
    stateMaterials.chill.dispose();
    stateMaterials.burn.dispose();
    stateMaterials = null;
  }
}

function createClawMesh(mat: THREE.Material): THREE.Mesh {
  const geo = getSharedGeos().claw;
  const claw = new THREE.Mesh(geo, mat);
  claw.rotation.x = Math.PI * 0.5;
  claw.rotation.z = -Math.PI * 0.22;
  claw.position.set(0, -0.25, 0.04);
  return claw;
}

function enableShadows(obj: THREE.Object3D): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

// ============================================================
// 1. 乐高忍者 Q 版人仔模型 + 幻影旋转术龙卷特效
// ============================================================

export function createLegoNinjaMesh(ninjaId: NinjaId): LegoCharacterRig {
  const cfg = NINJAS[ninjaId];
  const geos = getSharedGeos();
  const group = new THREE.Group();
  const bodyRoot = new THREE.Group();
  group.add(bodyRoot);

  const mainMat = new THREE.MeshStandardMaterial({
    color: cfg.color,
    roughness: 0.35,
    metalness: 0.12,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: cfg.accentColor,
    roughness: 0.28,
    metalness: 0.35,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: cfg.visorColor,
    roughness: 0.45,
    metalness: 0.15,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#ffd43b',
    roughness: 0.35,
    metalness: 0.05,
  });
  const faceMat = new THREE.MeshStandardMaterial({
    map: getNinjaFaceTexture(ninjaId),
    roughness: 0.32,
    metalness: 0.05,
  });
  const torsoFrontMat = new THREE.MeshStandardMaterial({
    map: getNinjaTorsoTexture(ninjaId),
    roughness: 0.38,
    metalness: 0.1,
  });
  const goldWeaponMat = new THREE.MeshStandardMaterial({
    color: '#fbbf24',
    roughness: 0.2,
    metalness: 0.78,
    emissive: '#f59e0b',
    emissiveIntensity: 0.15,
  });

  const flashableMats = [mainMat, accentMat, darkMat, skinMat, faceMat, torsoFrontMat];

  // 短腿与胯部
  const hip = new THREE.Mesh(geos.hip, darkMat);
  hip.position.y = 0.46;
  bodyRoot.add(hip);

  const legPivotL = new THREE.Group();
  legPivotL.position.set(-0.14, 0.42, 0);
  const legL = new THREE.Mesh(geos.leg, mainMat);
  legL.position.y = -0.21;
  legPivotL.add(legL);
  bodyRoot.add(legPivotL);

  const legPivotR = new THREE.Group();
  legPivotR.position.set(0.14, 0.42, 0);
  const legR = new THREE.Mesh(geos.leg, mainMat);
  legR.position.y = -0.21;
  legPivotR.add(legR);
  bodyRoot.add(legPivotR);

  // 躯干（正面带道袍图案）
  const torsoMats = [mainMat, mainMat, mainMat, mainMat, torsoFrontMat, mainMat];
  const torso = new THREE.Mesh(geos.torso, torsoMats);
  torso.position.y = 0.81;
  bodyRoot.add(torso);

  // 护肩
  const shoulderPadL = new THREE.Mesh(geos.shoulder, accentMat);
  shoulderPadL.position.set(-0.32, 1.04, 0);
  shoulderPadL.scale.set(0.7, 0.65, 0.85);
  bodyRoot.add(shoulderPadL);

  const shoulderPadR = new THREE.Mesh(geos.shoulder, accentMat);
  shoulderPadR.position.set(0.32, 1.04, 0);
  shoulderPadR.scale.set(0.7, 0.65, 0.85);
  bodyRoot.add(shoulderPadR);

  // 双臂与 C 形乐高钳手
  const armPivotL = new THREE.Group();
  armPivotL.position.set(-0.36, 1.0, 0);
  const armL = new THREE.Mesh(geos.arm, mainMat);
  armL.position.y = -0.18;
  armPivotL.add(armL);
  armPivotL.add(createClawMesh(skinMat));
  bodyRoot.add(armPivotL);

  const armPivotR = new THREE.Group();
  armPivotR.position.set(0.36, 1.0, 0);
  const armR = new THREE.Mesh(geos.arm, mainMat);
  armR.position.y = -0.18;
  armPivotR.add(armR);
  armPivotR.add(createClawMesh(skinMat));
  bodyRoot.add(armPivotR);

  // 头部 + 忍罩顶饰 + 飘带
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.32;
  bodyRoot.add(headGroup);

  const headCylMats = [faceMat, mainMat, mainMat];
  const headMesh = new THREE.Mesh(geos.headCyl, headCylMats);
  // Three.js CylinderGeometry 的 UV u=0.5 在 -Z 方向，旋转 PI 使其正面朝 +Z
  headMesh.rotation.y = Math.PI;
  headGroup.add(headMesh);

  // 忍罩头顶折皱帽顶与经典乐高圆钉
  const hoodCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.285, 0.295, 0.14, 16),
    mainMat,
  );
  hoodCap.position.y = 0.19;
  headGroup.add(hoodCap);

  const headStud = new THREE.Mesh(geos.stud, accentMat);
  headStud.position.y = 0.29;
  headGroup.add(headStud);

  // 头巾双飘带（位于后脑 -Z）
  const ribbonGeo = new THREE.BoxGeometry(0.08, 0.04, 0.42);
  const ribbonL = new THREE.Mesh(ribbonGeo, accentMat);
  ribbonL.position.set(-0.09, 0.09, -0.34);
  ribbonL.rotation.y = 0.24;
  headGroup.add(ribbonL);

  const ribbonR = new THREE.Mesh(ribbonGeo, accentMat);
  ribbonR.position.set(0.09, 0.06, -0.34);
  ribbonR.rotation.y = -0.24;
  headGroup.add(ribbonR);

  // 背负专属元素武器
  const backPack = new THREE.Group();
  backPack.position.set(0, 0.85, -0.22);
  bodyRoot.add(backPack);

  if (cfg.weaponType === 'katana' || cfg.weaponType === 'dao') {
    const count = cfg.weaponType === 'katana' ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const sword = new THREE.Group();
      const blade = new THREE.Mesh(geos.swordBlade, goldWeaponMat);
      blade.position.y = 0.22;
      const hilt = new THREE.Mesh(geos.swordHilt, darkMat);
      hilt.position.y = -0.22;
      sword.add(blade, hilt);
      sword.rotation.z = count === 2 ? (i === 0 ? 0.55 : -0.55) : 0.48;
      sword.position.x = count === 2 ? (i === 0 ? -0.05 : 0.05) : 0;
      backPack.add(sword);
    }
  } else if (cfg.weaponType === 'nunchaku') {
    const stickGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.36, 8);
    const s1 = new THREE.Mesh(stickGeo, goldWeaponMat);
    s1.position.set(-0.1, 0, 0);
    s1.rotation.z = 0.35;
    const s2 = new THREE.Mesh(stickGeo, goldWeaponMat);
    s2.position.set(0.1, 0, 0);
    s2.rotation.z = -0.35;
    backPack.add(s1, s2);
  } else if (cfg.weaponType === 'shuriken') {
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      goldWeaponMat,
    );
    star.scale.set(1, 1, 0.24);
    backPack.add(star);
  } else {
    // scythe 大地战镰
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 1.05, 8),
      darkMat,
    );
    shaft.rotation.z = -0.45;
    const scytheBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.05),
      goldWeaponMat,
    );
    scytheBlade.position.set(-0.18, 0.42, 0);
    scytheBlade.rotation.z = -0.2;
    backPack.add(shaft, scytheBlade);
  }

  enableShadows(bodyRoot);

  // ------------------------------------------------------------
  // Q 键幻影旋转术（多层锥形元素龙卷特效）
  // ------------------------------------------------------------
  const spinjitzuGroup = new THREE.Group();
  spinjitzuGroup.visible = false;
  group.add(spinjitzuGroup);

  const spinBaseColor = new THREE.Color(cfg.color);
  const spinAccentColor = new THREE.Color(cfg.accentColor);

  const coneMatOuter = new THREE.MeshBasicMaterial({
    map: getVfxStreakTexture(),
    blending: THREE.AdditiveBlending,
    color: spinBaseColor,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const coneMatInner = new THREE.MeshBasicMaterial({
    map: getVfxStreakTexture(),
    blending: THREE.AdditiveBlending,
    color: spinAccentColor,
    transparent: true,
    opacity: 0.62,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ringMat = new THREE.MeshBasicMaterial({
    map: getVfxStreakTexture(),
    blending: THREE.AdditiveBlending,
    color: spinAccentColor,
    transparent: true,
    opacity: 0.8,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // 倒锥形旋转龙卷（上宽下窄）
  const coneOuter = new THREE.Mesh(
    new THREE.ConeGeometry(1.55, 2.3, 18, 1, true),
    coneMatOuter,
  );
  coneOuter.rotation.x = Math.PI;
  coneOuter.position.y = 1.15;
  spinjitzuGroup.add(coneOuter);

  const coneInner = new THREE.Mesh(
    new THREE.ConeGeometry(1.02, 2.0, 14, 1, true),
    coneMatInner,
  );
  coneInner.rotation.x = Math.PI;
  coneInner.position.y = 1.05;
  spinjitzuGroup.add(coneInner);

  const swirlRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = 0.68 + i * 0.42;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055, 8, 24), ringMat);
    ring.rotation.x = Math.PI * 0.5 + (i % 2 === 0 ? 0.14 : -0.14);
    ring.position.y = 0.45 + i * 0.52;
    spinjitzuGroup.add(ring);
    swirlRings.push(ring);
  }

  let walkPhase = 0;
  let spinPhase = 0;
  let activeSpinColorHex = cfg.color;

  return {
    group,
    update(dt, speed, facing, isDashing, spinjitzuActive, spinColor) {
      group.rotation.y = facing;

      if (spinjitzuActive) {
        spinjitzuGroup.visible = true;
        if (spinColor && spinColor !== activeSpinColorHex) {
          activeSpinColorHex = spinColor;
          coneMatOuter.color.set(spinColor);
        }
        spinPhase += dt * 24;
        bodyRoot.rotation.y = spinPhase;
        bodyRoot.position.y = 0.12 + Math.sin(spinPhase * 0.6) * 0.05;
        bodyRoot.rotation.x = 0;

        coneOuter.rotation.y = spinPhase * 0.8;
        coneInner.rotation.y = -spinPhase * 1.15;
        swirlRings.forEach((ring, idx) => {
          ring.rotation.z = spinPhase * (idx % 2 === 0 ? 1.2 : -1.4);
          const s = 1 + Math.sin(spinPhase * 0.35 + idx) * 0.08;
          ring.scale.set(s, s, 1);
        });

        // 双臂平举形成旋风姿态
        armPivotL.rotation.z = -1.1;
        armPivotR.rotation.z = 1.1;
        armPivotL.rotation.x = 0;
        armPivotR.rotation.x = 0;
        legPivotL.rotation.x = 0.25;
        legPivotR.rotation.x = -0.25;
        return;
      }

      spinjitzuGroup.visible = false;
      bodyRoot.rotation.y = 0;
      armPivotL.rotation.z = 0;
      armPivotR.rotation.z = 0;

      if (speed > 0.25 || isDashing) {
        const freq = isDashing ? 18 : Math.min(15, 7 + speed * 0.9);
        walkPhase += dt * freq;
        const swing = Math.sin(walkPhase) * (isDashing ? 0.85 : 0.62);
        legPivotL.rotation.x = swing;
        legPivotR.rotation.x = -swing;
        armPivotL.rotation.x = -swing * 0.85;
        armPivotR.rotation.x = swing * 0.85;
        bodyRoot.position.y = Math.abs(Math.cos(walkPhase)) * 0.06;
        bodyRoot.rotation.x = isDashing ? 0.32 : 0.09;
        ribbonL.rotation.x = -0.22 + Math.sin(walkPhase * 1.5) * 0.16;
        ribbonR.rotation.x = -0.22 - Math.sin(walkPhase * 1.5) * 0.16;
      } else {
        walkPhase += dt * 2.5;
        legPivotL.rotation.x *= 0.82;
        legPivotR.rotation.x *= 0.82;
        armPivotL.rotation.x *= 0.82;
        armPivotR.rotation.x *= 0.82;
        bodyRoot.rotation.x *= 0.82;
        bodyRoot.position.y = Math.sin(walkPhase) * 0.025;
        ribbonL.rotation.x = -0.08 + Math.sin(walkPhase) * 0.05;
        ribbonR.rotation.x = -0.08 - Math.sin(walkPhase) * 0.05;
      }
    },
    setFlash(flashing: boolean) {
      for (const m of flashableMats) {
        m.emissive.set(flashing ? '#ffffff' : '#000000');
        m.emissiveIntensity = flashing ? 0.85 : 0;
      }
    },
  };
}

// ============================================================
// 2. 怪物与 3 位阶段 Boss 乐高积木模型
// ============================================================

export function createLegoEnemyMesh(kind: EnemyKind): LegoEnemyRig {
  const geos = getSharedGeos();
  const group = new THREE.Group();
  const bodyRoot = new THREE.Group();
  group.add(bodyRoot);

  const isBoss =
    kind === 'boss_samukai' || kind === 'boss_pythor' || kind === 'boss_garmadon';

  const palette: Record<
    EnemyKind,
    { main: string; accent: string; dark: string; scale: number }
  > = {
    skeleton: { main: '#e2e8f0', accent: '#94a3b8', dark: '#334155', scale: 0.96 },
    bone_archer: { main: '#cbd5e1', accent: '#38bdf8', dark: '#1e293b', scale: 0.96 },
    serpentine: { main: '#65a30d', accent: '#facc15', dark: '#365314', scale: 1.0 },
    stone_charger: { main: '#3f3f46', accent: '#f97316', dark: '#18181b', scale: 1.32 },
    shadow_elite: { main: '#2e1065', accent: '#c084fc', dark: '#09090b', scale: 1.24 },
    treasure_goblin: { main: '#fef08a', accent: '#f59e0b', dark: '#78350f', scale: 1.05 },
    blood_totem: { main: '#1e1b2e', accent: '#ef4444', dark: '#09090b', scale: 1.15 },
    fang_altar: { main: '#3b0764', accent: '#a3e635', dark: '#18181b', scale: 1.15 },
    shadow_pillar: { main: '#18181b', accent: '#a855f7', dark: '#09090b', scale: 1.2 },
    boss_samukai: { main: '#f8fafc', accent: '#ef4444', dark: '#7f1d1d', scale: 2.0 },
    boss_pythor: { main: '#7c3aed', accent: '#a3e635', dark: '#3b0764', scale: 2.05 },
    boss_garmadon: { main: '#18181b', accent: '#a855f7', dark: '#09090b', scale: 2.3 },
  };

  const pal = palette[kind];
  bodyRoot.scale.setScalar(pal.scale);

  // 派梭使用独立克隆材质以安全支持光学隐身透明与 P3 白化蜕变；其余复用共享材质
  const useIsolatedBossMats = kind === 'boss_pythor' || kind === 'shadow_pillar';
  const mainMat = useIsolatedBossMats
    ? new THREE.MeshStandardMaterial({ color: pal.main, roughness: 0.45, metalness: 0.15 })
    : getEnemyMat(`${kind}_main`, pal.main, 0.45, 0.15);
  const accentMat = useIsolatedBossMats
    ? new THREE.MeshStandardMaterial({
        color: pal.accent,
        roughness: 0.3,
        metalness: 0.35,
        emissive: pal.accent,
        emissiveIntensity: 0.42,
      })
    : getEnemyMat(
        `${kind}_accent`,
        pal.accent,
        0.3,
        0.35,
        undefined,
        isBoss ||
          kind === 'stone_charger' ||
          kind === 'shadow_elite' ||
          kind === 'treasure_goblin' ||
          kind === 'blood_totem' ||
          kind === 'fang_altar'
          ? pal.accent
          : undefined,
        kind === 'boss_samukai'
          ? 0.52
          : isBoss || kind === 'blood_totem' || kind === 'fang_altar'
            ? 0.36
            : kind === 'treasure_goblin'
              ? 0.35
              : 0.15,
      );
  const darkMat = useIsolatedBossMats
    ? new THREE.MeshStandardMaterial({ color: pal.dark, roughness: 0.55, metalness: 0.2 })
    : getEnemyMat(`${kind}_dark`, pal.dark, 0.55, 0.2);
  const faceMat = useIsolatedBossMats
    ? new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.35,
        metalness: 0.05,
        map: getEnemyFaceTexture(kind),
      })
    : getEnemyMat(
        `${kind}_face`,
        '#ffffff',
        0.35,
        0.05,
        getEnemyFaceTexture(kind),
      );

  // 记录需要切换受击/冰冻/灼烧状态的网格
  const stateMeshes: THREE.Mesh[] = [];
  const registerMesh = (mesh: THREE.Mesh, origMat: THREE.Material | THREE.Material[]) => {
    mesh.userData.origMat = origMat;
    stateMeshes.push(mesh);
  };

  // 专属分支：血雷图腾 / 蛇族毒牙祭坛 / 四元素暗影柱
  if (kind === 'blood_totem' || kind === 'fang_altar' || kind === 'shadow_pillar') {
    const basePlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.64, 0.75, 0.28, 8),
      darkMat,
    );
    basePlinth.position.y = 0.14;
    registerMesh(basePlinth, darkMat);

    const pillar = new THREE.Mesh(
      kind === 'shadow_pillar'
        ? new THREE.BoxGeometry(0.68, 1.55, 0.68)
        : new THREE.CylinderGeometry(0.32, 0.44, 1.45, 8),
      mainMat,
    );
    pillar.position.y = 0.96;
    registerMesh(pillar, mainMat);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.18, 8),
      accentMat,
    );
    collar.position.y = 1.68;
    registerMesh(collar, accentMat);

    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.44, 0),
      accentMat,
    );
    crystal.position.y = 2.3;
    registerMesh(crystal, accentMat);

    if (kind === 'fang_altar') {
      const fangGeo = new THREE.ConeGeometry(0.11, 0.62, 6);
      const fangL = new THREE.Mesh(fangGeo, accentMat);
      fangL.position.set(-0.34, 1.75, 0);
      fangL.rotation.z = 0.28;
      const fangR = new THREE.Mesh(fangGeo, accentMat);
      fangR.position.set(0.34, 1.75, 0);
      fangR.rotation.z = -0.28;
      registerMesh(fangL, accentMat);
      registerMesh(fangR, accentMat);
      bodyRoot.add(fangL, fangR);
    }

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.06, 6, 20),
      accentMat,
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = 0.08;
    registerMesh(ring, accentMat);

    bodyRoot.add(basePlinth, pillar, collar, crystal, ring);
    enableShadows(bodyRoot);

    let totemClock = Math.random() * Math.PI * 2;
    let totemVisState: 'normal' | 'flash' | 'chill' | 'burn' = 'normal';
    let lastElemColor = '';

    return {
      group,
      update(dt, _speed, _facing, flashTimer, chillTimer, burnTimer, extra) {
        totemClock += dt * 4.2;
        crystal.position.y = 2.3 + Math.sin(totemClock) * 0.16;
        crystal.rotation.y += dt * 3.4;
        ring.rotation.z += dt * 2.2;

        if (kind === 'shadow_pillar' && extra?.elementColor && extra.elementColor !== lastElemColor) {
          lastElemColor = extra.elementColor;
          accentMat.color.set(extra.elementColor);
          accentMat.emissive.set(extra.elementColor);
        }

        const nextState: 'normal' | 'flash' | 'chill' | 'burn' =
          flashTimer > 0
            ? 'flash'
            : chillTimer > 0
              ? 'chill'
              : burnTimer > 0
                ? 'burn'
                : 'normal';
        if (nextState !== totemVisState) {
          totemVisState = nextState;
          const mats = getStateMaterials();
          for (const m of stateMeshes) {
            m.material =
              nextState === 'normal'
                ? (m.userData.origMat as THREE.Material | THREE.Material[])
                : mats[nextState];
          }
        }
      },
    };
  }

  // 下半身：蛇怪与派梭采用分段摇摆蛇尾，其余采用乐高短腿
  let legPivotL: THREE.Group | null = null;
  let legPivotR: THREE.Group | null = null;
  const tailSegments: THREE.Mesh[] = [];

  if (kind === 'serpentine' || kind === 'boss_pythor') {
    const tailBase = new THREE.Mesh(geos.tailSeg, mainMat);
    tailBase.position.set(0, 0.34, 0);
    registerMesh(tailBase, mainMat);
    bodyRoot.add(tailBase);

    for (let i = 0; i < 3; i++) {
      const seg = new THREE.Mesh(geos.tailSeg, i % 2 === 0 ? accentMat : mainMat);
      seg.scale.set(0.82 - i * 0.16, 0.72, 0.82 - i * 0.16);
      seg.position.set(0, 0.18, -0.28 - i * 0.24);
      seg.rotation.x = Math.PI * 0.38;
      registerMesh(seg, seg.material);
      bodyRoot.add(seg);
      tailSegments.push(seg);
    }
  } else {
    const hip = new THREE.Mesh(geos.hip, darkMat);
    hip.position.y = 0.46;
    registerMesh(hip, darkMat);
    bodyRoot.add(hip);

    legPivotL = new THREE.Group();
    legPivotL.position.set(-0.14, 0.42, 0);
    const lL = new THREE.Mesh(geos.leg, darkMat);
    lL.position.y = -0.21;
    registerMesh(lL, darkMat);
    legPivotL.add(lL);
    bodyRoot.add(legPivotL);

    legPivotR = new THREE.Group();
    legPivotR.position.set(0.14, 0.42, 0);
    const lR = new THREE.Mesh(geos.leg, darkMat);
    lR.position.y = -0.21;
    registerMesh(lR, darkMat);
    legPivotR.add(lR);
    bodyRoot.add(legPivotR);
  }

  // 躯干
  const torsoY = kind === 'serpentine' || kind === 'boss_pythor' ? 0.76 : 0.81;
  const torso = new THREE.Mesh(geos.torso, mainMat);
  torso.position.y = torsoY;
  if (kind === 'stone_charger') {
    torso.scale.set(1.22, 1.05, 1.15);
  }
  registerMesh(torso, mainMat);
  bodyRoot.add(torso);

  // 头部
  const headGroup = new THREE.Group();
  headGroup.position.y = torsoY + 0.51;
  bodyRoot.add(headGroup);

  const headCylMats = [faceMat, mainMat, mainMat];
  const head = new THREE.Mesh(geos.headCyl, headCylMats);
  head.rotation.y = Math.PI;
  registerMesh(head, headCylMats);
  headGroup.add(head);

  const stud = new THREE.Mesh(geos.stud, mainMat);
  stud.position.y = 0.25;
  registerMesh(stud, mainMat);
  headGroup.add(stud);

  // 特殊头饰与护甲细节
  if (kind === 'bone_archer') {
    const hood = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.32, 0.22, 12),
      darkMat,
    );
    hood.position.y = 0.16;
    registerMesh(hood, darkMat);
    headGroup.add(hood);
  } else if (kind === 'serpentine' || kind === 'boss_pythor') {
    const crest = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.42, 6),
      accentMat,
    );
    crest.position.set(0, 0.34, -0.05);
    crest.rotation.x = -0.4;
    registerMesh(crest, accentMat);
    headGroup.add(crest);
  } else if (kind === 'stone_charger') {
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 6), accentMat);
    hornL.position.set(-0.22, 0.24, 0.06);
    hornL.rotation.z = 0.5;
    const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 6), accentMat);
    hornR.position.set(0.22, 0.24, 0.06);
    hornR.rotation.z = -0.5;
    registerMesh(hornL, accentMat);
    registerMesh(hornR, accentMat);
    headGroup.add(hornL, hornR);
  } else if (kind === 'shadow_elite') {
    const cape = new THREE.Mesh(geos.cape, darkMat);
    cape.position.set(0, torsoY - 0.12, -0.22);
    cape.rotation.x = 0.16;
    registerMesh(cape, darkMat);
    bodyRoot.add(cape);
  }
  let samukaiAuraRing: THREE.Mesh | null = null;
  let pythorAuraRing: THREE.Mesh | null = null;
  let garmadonAuraRing: THREE.Mesh | null = null;

  if (kind === 'boss_pythor') {
    pythorAuraRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.045, 6, 22),
      accentMat,
    );
    pythorAuraRing.rotation.x = Math.PI * 0.5;
    pythorAuraRing.position.y = 0.08;
    pythorAuraRing.visible = false;
    registerMesh(pythorAuraRing, accentMat);
    bodyRoot.add(pythorAuraRing);
  }

  if (kind === 'boss_samukai') {
    // 贴近 MP4 战将造型：暗红平顶战盔 + 额前红晶 + 脚底猩红能量雷环
    const helmet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.36, 0.26, 12),
      darkMat,
    );
    helmet.position.y = 0.21;
    const crownRim = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.12, 0.58), darkMat);
    crownRim.position.y = 0.32;
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.14), accentMat);
    crest.position.set(0, 0.31, 0.26);
    registerMesh(helmet, darkMat);
    registerMesh(crownRim, darkMat);
    registerMesh(crest, accentMat);
    headGroup.add(helmet, crownRim, crest);

    samukaiAuraRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.65, 0.045, 6, 22),
      accentMat,
    );
    samukaiAuraRing.rotation.x = Math.PI * 0.5;
    samukaiAuraRing.position.y = 0.08;
    registerMesh(samukaiAuraRing, accentMat);
    bodyRoot.add(samukaiAuraRing);
  } else if (kind === 'boss_garmadon') {
    // 加满都招牌双层鬼王头盔 + 双金角 + 披风
    const helmBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.33, 0.36, 0.24, 12),
      darkMat,
    );
    helmBase.position.y = 0.18;
    const helmTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.16, 0.38),
      accentMat,
    );
    helmTop.position.y = 0.36;
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.35, 6), accentMat);
    hornL.position.set(-0.26, 0.36, 0.08);
    hornL.rotation.z = 0.45;
    const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.35, 6), accentMat);
    hornR.position.set(0.26, 0.36, 0.08);
    hornR.rotation.z = -0.45;
    registerMesh(helmBase, darkMat);
    registerMesh(helmTop, accentMat);
    registerMesh(hornL, accentMat);
    registerMesh(hornR, accentMat);
    headGroup.add(helmBase, helmTop, hornL, hornR);

    const cape = new THREE.Mesh(geos.cape, accentMat);
    cape.position.set(0, torsoY - 0.14, -0.24);
    cape.rotation.x = 0.2;
    registerMesh(cape, accentMat);
    bodyRoot.add(cape);

    garmadonAuraRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.05, 6, 24),
      accentMat,
    );
    garmadonAuraRing.rotation.x = Math.PI * 0.5;
    garmadonAuraRing.position.y = 0.09;
    registerMesh(garmadonAuraRing, accentMat);
    bodyRoot.add(garmadonAuraRing);
  } else if (kind === 'treasure_goblin') {
    // 黄金盗宝骷髅背后背着显眼的乐高黄金宝箱
    const chestBox = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.42, 0.4), accentMat);
    chestBox.position.set(0, torsoY + 0.04, -0.34);
    const chestBand = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 0.42), darkMat);
    chestBand.position.set(0, torsoY + 0.08, -0.34);
    const chestGem = new THREE.Mesh(geos.stud, accentMat);
    chestGem.position.set(0, torsoY + 0.28, -0.34);
    registerMesh(chestBox, accentMat);
    registerMesh(chestBand, darkMat);
    registerMesh(chestGem, accentMat);
    bodyRoot.add(chestBox, chestBand, chestGem);
  }

  // 手臂（萨穆凯 & 加满都有 4 条手臂！）
  const armPivots: THREE.Group[] = [];
  const addArmPair = (yOffset: number, withWeapon: boolean) => {
    const pL = new THREE.Group();
    pL.position.set(-0.37, yOffset, 0);
    const aL = new THREE.Mesh(geos.arm, mainMat);
    aL.position.y = -0.18;
    const cL = createClawMesh(darkMat);
    registerMesh(aL, mainMat);
    registerMesh(cL, darkMat);
    pL.add(aL, cL);

    const pR = new THREE.Group();
    pR.position.set(0.37, yOffset, 0);
    const aR = new THREE.Mesh(geos.arm, mainMat);
    aR.position.y = -0.18;
    const cR = createClawMesh(darkMat);
    registerMesh(aR, mainMat);
    registerMesh(cR, darkMat);
    pR.add(aR, cR);

    if (withWeapon) {
      if (kind === 'bone_archer') {
        const bow = new THREE.Mesh(
          new THREE.TorusGeometry(0.26, 0.035, 6, 12, Math.PI),
          accentMat,
        );
        bow.rotation.z = -Math.PI * 0.5;
        bow.position.set(0, -0.26, 0.22);
        registerMesh(bow, accentMat);
        pR.add(bow);
      } else if (kind !== 'treasure_goblin') {
        const bladeR = new THREE.Mesh(geos.swordBlade, accentMat);
        bladeR.position.set(0, -0.26, 0.34);
        bladeR.rotation.x = Math.PI * 0.45;
        registerMesh(bladeR, accentMat);
        pR.add(bladeR);

        if (kind === 'shadow_elite' || kind === 'boss_samukai' || kind === 'boss_garmadon') {
          const bladeL = new THREE.Mesh(geos.swordBlade, accentMat);
          bladeL.position.set(0, -0.26, 0.34);
          bladeL.rotation.x = Math.PI * 0.45;
          registerMesh(bladeL, accentMat);
          pL.add(bladeL);
        }
      }
    }

    bodyRoot.add(pL, pR);
    armPivots.push(pL, pR);
  };

  addArmPair(torsoY + 0.19, true);
  if (kind === 'boss_samukai' || kind === 'boss_garmadon') {
    addArmPair(torsoY - 0.07, true);
  }

  enableShadows(bodyRoot);

  let phase = Math.random() * Math.PI * 2;
  let currentVisualState: 'normal' | 'flash' | 'chill' | 'burn' = 'normal';
  let bleachedApplied = false;
  let currentScaleMult = 1.0;

  return {
    group,
    update(dt, speed, facing, flashTimer, chillTimer, burnTimer, extra) {
      group.rotation.y = facing;

      const animSpeed = extra?.isTransforming
        ? 14
        : speed > 0.1
          ? 6 + speed * 1.1
          : 2.5;
      phase += dt * animSpeed;

      const swing = speed > 0.1 ? Math.sin(phase) * 0.55 : Math.sin(phase) * 0.08;
      if (legPivotL && legPivotR) {
        legPivotL.rotation.x = swing;
        legPivotR.rotation.x = -swing;
      }

      tailSegments.forEach((seg, idx) => {
        seg.position.x = Math.sin(phase - idx * 0.7) * (0.09 + idx * 0.05);
      });

      armPivots.forEach((pivot, idx) => {
        const sign = idx % 2 === 0 ? -1 : 1;
        if (
          extra?.isTransforming ||
          (kind === 'boss_samukai' && group.position.y > 0.35)
        ) {
          // 升空蓄力或形态蜕变时张开手臂仰天咆哮
          pivot.rotation.x = -1.25;
          pivot.rotation.z = sign * 0.72;
        } else {
          pivot.rotation.z = 0;
          pivot.rotation.x = -0.35 + swing * 0.65 * sign;
        }
      });

      if (samukaiAuraRing) {
        samukaiAuraRing.rotation.z += dt * 4.0;
        const pulse = group.position.y > 0.35 ? 1.25 + Math.sin(phase * 1.5) * 0.15 : 1.0;
        samukaiAuraRing.scale.setScalar(pulse);
      }

      // 派梭：光学隐身透明 + P3 褪鳞白化蜕变
      if (kind === 'boss_pythor') {
        const targetAlpha = extra?.stealthAlpha ?? 1.0;
        const isTransparent = targetAlpha < 0.99;
        for (const mat of [mainMat, accentMat, darkMat, faceMat]) {
          if (mat.transparent !== isTransparent) {
            mat.transparent = isTransparent;
            mat.needsUpdate = true;
          }
          mat.opacity = targetAlpha;
        }
        if (extra?.transformStage === 3 && !bleachedApplied) {
          bleachedApplied = true;
          mainMat.color.set('#f8fafc');
          darkMat.color.set('#cbd5e1');
          accentMat.color.set('#e879f9');
          accentMat.emissive.set('#d946ef');
          if (pythorAuraRing) pythorAuraRing.visible = true;
        }
        if (pythorAuraRing && pythorAuraRing.visible) {
          pythorAuraRing.rotation.z += dt * 3.8;
        }
        const targetMult = extra?.transformStage === 3 ? 1.12 : 1.0;
        currentScaleMult += (targetMult - currentScaleMult) * Math.min(1, dt * 6);
        bodyRoot.scale.setScalar(pal.scale * currentScaleMult);
      }

      // 加满都：P3 鬼族暗影真身 (Oni Garmadon) 体型与鬼环扩增
      if (kind === 'boss_garmadon') {
        const targetMult = extra?.transformStage === 3 ? 1.28 : 1.0;
        currentScaleMult += (targetMult - currentScaleMult) * Math.min(1, dt * 6);
        bodyRoot.scale.setScalar(pal.scale * currentScaleMult);
        if (garmadonAuraRing) {
          garmadonAuraRing.rotation.z += dt * (extra?.transformStage === 3 ? 6.5 : 3.2);
          garmadonAuraRing.scale.setScalar(extra?.transformStage === 3 ? 1.22 : 1.0);
        }
      }

      bodyRoot.position.y = extra?.isTransforming
        ? 0.35 + Math.abs(Math.sin(phase * 0.8)) * 0.25
        : speed > 0.1
          ? Math.abs(Math.cos(phase)) * 0.05
          : 0;

      // 切换受击闪白 / 冰冻 / 灼烧状态材质（仅状态切换时写入）
      const nextState: 'normal' | 'flash' | 'chill' | 'burn' =
        flashTimer > 0
          ? 'flash'
          : chillTimer > 0
            ? 'chill'
            : burnTimer > 0
              ? 'burn'
              : 'normal';

      if (nextState !== currentVisualState) {
        currentVisualState = nextState;
        const mats = getStateMaterials();
        for (const m of stateMeshes) {
          m.material =
            nextState === 'normal'
              ? (m.userData.origMat as THREE.Material | THREE.Material[])
              : mats[nextState];
        }
      }
    },
  };
}

// ============================================================
// 3. 第 5 格强力召唤援护模型
// ============================================================

export function createLegoSupportMesh(supportId: SupportId): THREE.Group {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#fbbf24',
    roughness: 0.22,
    metalness: 0.78,
    emissive: '#d97706',
    emissiveIntensity: 0.25,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    roughness: 0.45,
    metalness: 0.35,
  });

  if (supportId === 'gold_titan') {
    // 黄金机械泰坦
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 0.9), goldMat);
    torso.position.y = 2.0;
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.15, 16),
      new THREE.MeshBasicMaterial({ color: '#38bdf8' }),
    );
    core.rotation.x = Math.PI * 0.5;
    core.position.set(0, 2.1, 0.45);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.58, 0.62), goldMat);
    head.position.y = 3.05;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.2, 0.56), darkMat);
    legL.position.set(-0.42, 0.6, 0);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.2, 0.56), darkMat);
    legR.position.set(0.42, 0.6, 0);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.35, 0.48), goldMat);
    armL.position.set(-1.05, 1.9, 0.2);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.35, 0.48), goldMat);
    armR.position.set(1.05, 1.9, 0.2);
    g.add(torso, core, head, legL, legR, armL, armR);
  } else if (supportId === 'element_dragon') {
    // 四元素神龙
    const dragonMat = new THREE.MeshStandardMaterial({
      color: '#22c55e',
      emissive: '#15803d',
      emissiveIntensity: 0.3,
      roughness: 0.3,
    });
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.65, 1.15), dragonMat);
    head.position.set(0, 2.5, 1.2);
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.6, 6), goldMat);
    hornL.position.set(-0.28, 2.95, 0.9);
    hornL.rotation.x = -0.5;
    const hornR = hornL.clone();
    hornR.position.x = 0.28;
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 1.9), dragonMat);
    body.position.set(0, 2.4, -0.2);
    const wingGeo = new THREE.BoxGeometry(2.1, 0.08, 1.0);
    const wingL = new THREE.Mesh(wingGeo, goldMat);
    wingL.position.set(-1.45, 2.65, -0.1);
    wingL.rotation.z = 0.24;
    const wingR = new THREE.Mesh(wingGeo, goldMat);
    wingR.position.set(1.45, 2.65, -0.1);
    wingR.rotation.z = -0.24;
    g.add(head, hornL, hornR, body, wingL, wingR);
  } else if (supportId === 'bounty_barrage') {
    // 命运赏金空艇全息投影
    const hullMat = new THREE.MeshStandardMaterial({
      color: '#dc2626',
      emissive: '#991b1b',
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.88,
    });
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 3.0), hullMat);
    hull.position.y = 4.2;
    const prow = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.1, 4), goldMat);
    prow.rotation.x = Math.PI * 0.5;
    prow.rotation.y = Math.PI * 0.25;
    prow.position.set(0, 4.3, 1.95);
    const sailMat = new THREE.MeshBasicMaterial({
      color: '#fef3c7',
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.4), sailMat);
    sail.position.set(0, 5.2, 0);
    g.add(hull, prow, sail);
  } else if (supportId === 'spinjitzu_turret') {
    // 乐高旋转炮台
    const turretMat = new THREE.MeshStandardMaterial({
      color: '#2563eb',
      emissive: '#1d4ed8',
      emissiveIntensity: 0.25,
      roughness: 0.3,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.45, 8), darkMat);
    base.position.y = 0.22;
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.62, 12), turretMat);
    pod.position.y = 0.75;
    const barrelGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.95, 8);
    const barrelL = new THREE.Mesh(barrelGeo, goldMat);
    barrelL.rotation.x = Math.PI * 0.5;
    barrelL.position.set(-0.22, 0.82, 0.55);
    const barrelR = barrelL.clone();
    barrelR.position.x = 0.22;
    g.add(base, pod, barrelL, barrelR);
  } else {
    // wu_lantern: 吴大师圣光灯笼
    const glowMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 0.85, 8), glowMat);
    body.position.y = 1.95;
    const capTop = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.35, 8), goldMat);
    capTop.position.y = 2.52;
    const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.2, 0.22, 8), darkMat);
    capBot.position.y = 1.42;
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.05, 8, 28),
      new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.75 }),
    );
    halo.rotation.x = Math.PI * 0.5;
    halo.position.y = 0.2;
    g.add(body, capTop, capBot, halo);
  }

  enableShadows(g);
  return g;
}
