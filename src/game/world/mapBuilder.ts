import * as THREE from 'three';
import type { WorldQuery, ZoneInfo } from '../types';
import { WORLD_HALF_SIZE, WORLD_SIZE, ZONES } from '../config';
import { getAltarSignTexture, getLegoPatternTexture, getLegoStudGroundTexture, getSmoothTileTexture } from '../lego/textures';

const slate = '#343849';
const stone = '#bdb3a3';
const gold = '#ffb733';
const red = '#be3024';
const lacquer = '#641f26';
const timber = '#653123';
const quarterTurn = Math.PI / 2;

/** 同一形状、材质和投影策略共用一次绘制，色差由实例属性提供。 */
export class BrickBatch {
  private readonly parts: { matrix: THREE.Matrix4; color: THREE.Color }[] = [];

  add(
    color: THREE.ColorRepresentation, x: number, y: number, z: number,
    width: number, height: number, depth: number, yaw = 0, roll = 0, pitch = 0,
  ): void {
    const matrix = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ'));
    matrix.scale(new THREE.Vector3(width, height, depth));
    matrix.setPosition(x, y, z);
    this.parts.push({ matrix, color: new THREE.Color(color) });
  }

  mount(parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, castShadow = false): THREE.InstancedMesh {
    const mesh = new THREE.InstancedMesh(geo, mat, this.parts.length);
    this.parts.forEach(({ matrix, color }, i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color);
    });
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    this.parts.length = 0;
    return mesh;
  }
}

// 将单位方砖的顶面收窄或压低，保留垂直的瓦口和底面。
function shapedBrick(kind: 'cap' | 'slope' | 'hip'): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry();
  const p = geo.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) < 0) continue;
    const x = p.getX(i);
    const z = p.getZ(i);
    if (kind === 'cap') p.setXYZ(i, x * 0.62, 0.5, z * 0.62);
    else if (kind === 'slope' ? z > 0 : x > 0 || z < 0) p.setY(i, -0.24);
  }
  geo.computeVertexNormals();
  return geo;
}

interface CircleCollider {
  x: number;
  z: number;
  r: number;
}

interface BoxCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export class LegoWorld implements WorldQuery {
  readonly worldSize = WORLD_SIZE;

  private readonly scene: THREE.Scene;
  private readonly root = new THREE.Group();
  private readonly sunLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly fillLight: THREE.DirectionalLight;

  private readonly circleColliders: CircleCollider[] = [];
  private readonly boxColliders: BoxCollider[] = [];

  private readonly geosToDispose: THREE.BufferGeometry[] = [];
  private readonly matsToDispose: THREE.Material[] = [];

  private readonly box = this.trackGeo(new THREE.BoxGeometry());
  private readonly round = this.trackGeo(new THREE.CylinderGeometry(0.5, 0.5, 1, 10));
  private readonly cap = this.trackGeo(shapedBrick('cap'));
  private readonly plastic = this.makeStdMat({ roughness: 0.34, metalness: 0.06 });
  private readonly lampPlastic = this.makeStdMat({
    roughness: 0.35, metalness: 0.04, emissive: '#ff962a', emissiveIntensity: 0.38,
  });
  private readonly masonry = new BrickBatch();
  private readonly trim = new BrickBatch();
  private readonly studs = new BrickBatch();
  private readonly caps = new BrickBatch();

  // 动画引用
  private readonly dojoRoofGroup = new THREE.Group();
  private readonly dojoRoofMats: THREE.MeshStandardMaterial[] = [];
  private readonly roofCasters: THREE.InstancedMesh[] = [];
  private dojoRoofOpacity = 1.0;

  private readonly sakuraCanopies: THREE.Object3D[] = [];
  private readonly distantLanterns: THREE.Mesh[] = [];
  private frontLanternCount = 0;
  private readonly lanternParts: { mesh: THREE.InstancedMesh; heights: number[] }[] = [];
  private readonly sakuraPetals: { mesh: THREE.Mesh; baseX: number; baseZ: number; phase: number }[] = [];
  private waterMesh: THREE.Mesh | null = null;
  private waterTex: THREE.CanvasTexture | null = null;
  private elapsed = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.root.name = 'LegoWorldRoot';
    this.scene.add(this.root);

    // 暖阳高饱和环境背景与轻量暖雾（适配拉远广角视野）
    this.scene.background = new THREE.Color('#dbeafe');
    this.scene.fog = new THREE.FogExp2('#fef3c7', 0.002);

    // 1. 暖阳光照体系
    this.hemiLight = new THREE.HemisphereLight('#fffbeb', '#475569', 0.9);
    this.root.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff1d0', 2.05);
    this.sunLight.position.set(34, 48, 28);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 175;
    const d = 54;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.root.add(this.sunLight);
    this.root.add(this.sunLight.target);

    this.fillLight = new THREE.DirectionalLight('#93c5fd', 0.45);
    this.fillLight.position.set(-28, 22, -24);
    this.root.add(this.fillLight);

    // 2. 建造 6 大命名街区地面与道路
    this.buildGroundAndZones();

    // 3. 建造外围乐高铁栏杆边界 (-80..80)
    this.buildArenaFence();

    // 4. 建造中心「旋风道场广场」红墙金瓦中式大殿（屋顶可动态半透）
    this.buildCenterDojo();

    // 5. 建造北侧「樱花灯笼巷」
    this.buildSakuraAlley();
    this.masonry.mount(this.root, this.box, this.plastic, true);
    this.trim.mount(this.root, this.box, this.plastic);
    this.studs.mount(this.root, this.round, this.plastic);
    this.caps.mount(this.root, this.cap, this.plastic);

    // 6. 建造西侧「凯氏铁匠坊」
    this.buildForgeQuarter();

    // 7. 建造东侧「翡翠钟楼台」
    this.buildBellCourtyard();

    // 8. 建造西南「陈大师面馆街」
    this.buildNoodleMarket();

    // 9. 建造东南「幻影旧港湾」
    this.buildNinjagoHarbor();
  }

  private trackGeo<T extends THREE.BufferGeometry>(geo: T): T {
    this.geosToDispose.push(geo);
    return geo;
  }

  private trackMat<T extends THREE.Material>(mat: T): T {
    this.matsToDispose.push(mat);
    return mat;
  }

  private makeStdMat(params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
    return this.trackMat(new THREE.MeshStandardMaterial(params));
  }

  private addBoxProp(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    collide = false,
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (collide) this.addBoxCollider(x, z, w, d);
    return mesh;
  }

  private addBoxCollider(x: number, z: number, w: number, d: number): void {
    this.boxColliders.push({
      minX: x - w * 0.5,
      maxX: x + w * 0.5,
      minZ: z - d * 0.5,
      maxZ: z + d * 0.5,
    });
  }

  private buildGroundAndZones(): void {
    // 基底底板 (-80..80)
    const baseGeo = this.trackGeo(new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE));
    const baseMat = this.makeStdMat({
      map: getLegoStudGroundTexture('base_stone', '#475569', '#94a3b8', 32, 32),
      roughness: 0.78,
    });
    const baseGround = new THREE.Mesh(baseGeo, baseMat);
    baseGround.rotation.x = -Math.PI * 0.5;
    baseGround.receiveShadow = true;
    this.root.add(baseGround);

    // 各个街区专属带乐高圆钉纹理的彩色地砖片（严格齐边拼接 + polygonOffset 消除闪烁）
    const addZonePatch = (
      id: string,
      w: number,
      d: number,
      cx: number,
      cz: number,
      baseHex: string,
      accentHex: string,
      repX: number,
      repZ: number,
      y = 0.016,
      polyFactor = -1,
    ) => {
      const mat = this.makeStdMat({
        map: getLegoStudGroundTexture(id, baseHex, accentHex, repX, repZ),
        roughness: 0.72,
        polygonOffset: true,
        polygonOffsetFactor: polyFactor,
        polygonOffsetUnits: polyFactor,
      });
      const mesh = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(w, d)), mat);
      mesh.rotation.x = -Math.PI * 0.5;
      mesh.position.set(cx, y, cz);
      mesh.receiveShadow = true;
      this.root.add(mesh);
    };

    // 北侧樱花灯笼巷 (-80..80, -80..-24)
    addZonePatch('sakura', 160, 56, 0, -52, '#4c3549', '#f472b6', 24, 9);
    // 西侧凯氏铁匠坊 (-80..-24, -24..24) 严格齐边避免与南侧街区重叠
    addZonePatch('forge', 56, 48, -52, 0, '#4a2f2b', '#fb7185', 9, 8);
    // 东侧翡翠钟楼台 (24..80, -24..24) 严格齐边避免与南侧街区重叠
    addZonePatch('bell', 56, 48, 52, 0, '#28453b', '#34d399', 9, 8);
    // 西南陈大师面馆街 (-80..0, 24..80)
    addZonePatch('noodle', 80, 56, -40, 52, '#4d3b2c', '#fb923c', 13, 9);
    // 东南幻影旧港湾 (0..80, 24..80) 港湾石地底板
    addZonePatch('harbor', 80, 56, 40, 52, '#2d4152', '#38bdf8', 13, 9);
    // 中心旋风道场广场 (-24..24, -24..24) 独立分层避免与外圈街区打架
    addZonePatch('dojo', 48, 48, 0, 0, '#57534e', '#f59e0b', 10, 10, 0.03, -2);

    // 十字主干道（乐高浅灰光滑石板大道，东西段拆开避让南北主道，彻底消除十字路口 Z-fighting）
    const roadMat = this.makeStdMat({
      map: getLegoStudGroundTexture('road', '#78716c', '#e7e5e4', 2, 24),
      roughness: 0.65,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const roadNS = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(8.5, 152)), roadMat);
    roadNS.rotation.x = -Math.PI * 0.5;
    roadNS.position.set(0, 0.045, 0);
    roadNS.receiveShadow = true;

    const roadEWMat = this.makeStdMat({
      map: getLegoStudGroundTexture('road_ew', '#78716c', '#e7e5e4', 11, 2),
      roughness: 0.65,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const roadWest = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(71.75, 8.5)), roadEWMat);
    roadWest.rotation.x = -Math.PI * 0.5;
    roadWest.position.set(-40.125, 0.045, 0);
    roadWest.receiveShadow = true;

    const roadEast = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(71.75, 8.5)), roadEWMat);
    roadEast.rotation.x = -Math.PI * 0.5;
    roadEast.position.set(40.125, 0.045, 0);
    roadEast.receiveShadow = true;
    this.root.add(roadNS, roadWest, roadEast);
    this.buildPaving();
  }

  private buildPaving(): void {
    const tiles = new BrickBatch();
    // 各块铺装精确裁至街区/道路边界。缝线画在砖面，避免露出下层圆钉。
    const pave = (
      left: number, right: number, north: number, south: number, top: number,
      columns: number, rows: number, colors: string[],
    ) => {
      const w = (right - left) / columns;
      const d = (south - north) / rows;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns + row % 2; col++) {
          const x = left + (col - (row % 2) / 2) * w;
          const a = Math.max(left, x);
          const b = Math.min(right, x + w);
          const tint = colors[(row * 7 + col * 3 + row * col) % colors.length];
          tiles.add(tint, (a + b) / 2, top / 2, north + (row + 0.5) * d, b - a, top, d);
        }
      }
    };
    const plaza = ['#91867d', '#968b80', '#8c8278', '#928881', '#998f86'];
    const alley = ['#966372', '#8c5b6d', '#945f70', '#885969', '#916172'];
    const warm = ['#f4d6aa', '#ffe2b7', '#f6dab2', '#f8deb9', '#f0d2a7'];
    for (const [a, b] of [[-24, -4.25], [4.25, 24]]) {
      pave(a, b, -24, -4.25, 0.064, 6, 12, plaza);
      pave(a, b, 4.25, 24, 0.064, 6, 12, plaza);
      pave(a, b, -60, -24, 0.064, 6, 22, alley);
    }
    pave(-4.25, 4.25, -60, -10.2, 0.08, 3, 34, warm);
    pave(-11, 11, -11, 11, 0.135, 7, 14, ['#b56636', '#ae5c31', '#bf703a', '#b96432']);
    const curbLength = (60 - 12.14) / 24;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 24; i++) {
        const z = -60 + curbLength * (i + 0.5);
        tiles.add(i % 2 ? slate : '#404659', s * 4.5, 0.06, z, 0.5, 0.12, curbLength);
        if (i % 4 === 0) {
          this.studs.add('#758095', s * 4.5, 0.152, z, 0.23, 0.07, 0.23);
        }
      }
    }
    // 四面相同的两级踏步、前沿压条与门槛，最高处仅略高于室内板面。
    for (let side = 0; side < 4; side++) {
      const yaw = side * quarterTurn;
      const sin = Math.sin(yaw);
      const cos = Math.cos(yaw);
      for (const [r, d, top, tint] of [
        [11.78, 0.48, 0.1, '#bcb19e'], [11.49, 0.1, 0.125, '#706866'],
        [11.22, 0.44, 0.125, '#ded0b9'], [12.08, 0.12, 0.1, slate],
        [10.84, 0.32, 0.16, lacquer],
      ] as const) {
        for (let i = -2; i <= 2; i++) {
          const u = i * 2.08;
          tiles.add(tint, cos * u + sin * r, top / 2, cos * r - sin * u, 2.08, top, d, yaw);
        }
      }
      for (const u of [-4.93, -4.52, 4.52, 4.93]) {
        this.studs.add(stone, cos * u + sin * 11.24, 0.158, cos * 11.24 - sin * u, 0.22, 0.07, 0.22);
      }
    }
    tiles.mount(this.root, this.box, this.makeStdMat({
      map: getSmoothTileTexture(), roughness: 0.37, metalness: 0.05,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    }));
  }

  private buildArenaFence(): void {
    const ironMat = this.makeStdMat({ color: '#334155', roughness: 0.4, metalness: 0.6 });
    const goldCapMat = this.makeStdMat({ color: '#fbbf24', roughness: 0.25, metalness: 0.75 });
    const railGeo = this.trackGeo(new THREE.BoxGeometry(16, 0.26, 0.28));
    const postGeo = this.trackGeo(new THREE.CylinderGeometry(0.32, 0.36, 2.2, 8));
    const studGeo = this.trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 8));

    const edge = WORLD_HALF_SIZE - 0.8;
    const step = 16;

    const placeWallLine = (isX: boolean, fixedCoord: number) => {
      for (let t = -edge; t <= edge; t += step) {
        const px = isX ? t : fixedCoord;
        const pz = isX ? fixedCoord : t;
        const post = new THREE.Mesh(postGeo, ironMat);
        post.position.set(px, 1.1, pz);
        post.castShadow = true;
        const cap = new THREE.Mesh(studGeo, goldCapMat);
        cap.position.set(px, 2.26, pz);
        this.root.add(post, cap);

        if (t < edge) {
          for (const ry of [0.7, 1.45]) {
            const rail = new THREE.Mesh(railGeo, ironMat);
            rail.position.set(
              isX ? px + step * 0.5 : fixedCoord,
              ry,
              isX ? fixedCoord : pz + step * 0.5,
            );
            if (!isX) rail.rotation.y = Math.PI * 0.5;
            rail.castShadow = true;
            this.root.add(rail);
          }
        }
      }
    };

    placeWallLine(true, -edge);
    placeWallLine(true, edge);
    placeWallLine(false, -edge);
    placeWallLine(false, edge);
  }

  private buildCenterDojo(): void {
    const dojoGroup = new THREE.Group();
    this.root.add(dojoGroup);

    // 中心黄金旋风地面徽记
    const crestMat = this.makeStdMat({
      color: '#f59e0b',
      emissive: '#d97706',
      emissiveIntensity: 0.22,
      roughness: 0.3,
      metalness: 0.6,
      polygonOffset: true,
      polygonOffsetFactor: -5,
      polygonOffsetUnits: -5,
    });
    const crestRing = new THREE.Mesh(
      this.trackGeo(new THREE.RingGeometry(2.6, 3.2, 24)),
      crestMat,
    );
    crestRing.rotation.x = -Math.PI * 0.5;
    crestRing.position.set(0, 0.142, 0);
    dojoGroup.add(crestRing);
    for (let i = 0; i < 24; i++) {
      const angle = (i + 0.5) * Math.PI / 12;
      this.trim.add(i % 3 ? slate : gold, Math.sin(angle) * 3.46, 0.145,
        Math.cos(angle) * 3.46, 0.82, 0.028, 0.43, angle);
    }

    const pillars = new BrickBatch();
    for (const [cx, cz] of [[-10.2, -10.2], [10.2, -10.2], [-10.2, 10.2], [10.2, 10.2]]) {
      const sx = Math.sign(cx);
      const sz = Math.sign(cz);
      // 整面墙仍使用原来的两个碰撞盒，不为单砖登记碰撞。
      this.circleColliders.push({ x: cx, z: cz, r: 0.85 });
      this.addBoxCollider(cx - sx * 2.1, cz, 4.2, 0.9);
      this.addBoxCollider(cx, cz - sz * 2.1, 0.9, 4.2);
      this.buildWall(cx, cz, -sx, 0);
      this.buildWall(cx, cz, 0, -sz);

      pillars.add('#d93724', cx, 2.6, cz, 1.24, 5.2, 1.24);
      this.masonry.add(slate, cx, 0.3, cz, 1.5, 0.34, 1.5);
      this.trim.add(stone, cx, 0.55, cz, 1.4, 0.16, 1.4);
      this.studs.add(gold, cx, 0.71, cz, 1.31, 0.16, 1.31);
      this.studs.add(gold, cx, 4.34, cz, 1.31, 0.18, 1.31);
      this.masonry.add(lacquer, cx, 4.57, cz, 1.46, 0.28, 1.46);
      this.masonry.add(red, cx, 4.82, cz, 2.5, 0.22, 1.32);
      this.masonry.add(lacquer, cx, 5.04, cz, 1.46, 0.22, 2.6);
    }
    pillars.mount(dojoGroup, this.trackGeo(new THREE.CylinderGeometry(0.55 / 1.24, 0.5, 1, 12)), this.plastic, true);
    this.buildStoneLamps();
    this.buildDojoRoof();
    dojoGroup.add(this.dojoRoofGroup);
  }

  private buildWall(cx: number, cz: number, dx: number, dz: number): void {
    const yaw = dx ? 0 : quarterTurn;
    // 缩进砖面内的暗色背板封住拼缝，避免透过砖缝看到天空。
    this.masonry.add('#442529', cx + dx * 2.3, 1.96, cz + dz * 2.3, 3.72, 3.6, 0.8, yaw);
    const course = (row: number, y: number, height: number, depth: number, color: string) => {
      // 柱心至墙端 4.2m，柱身遮住第一块砖的端头。
      for (let i = 0; i < 3 + row % 2; i++) {
        const begin = (i - 0.5 * (row % 2)) * 1.4;
        const a = Math.max(0.45, begin);
        const b = Math.min(4.2, begin + 1.4);
        const u = (a + b) / 2;
        const tint = color === red && (row + i) % 3 === 0 ? '#d33d29' : color;
        this.masonry.add(tint, cx + dx * u, y, cz + dz * u, b - a - 0.024, height - 0.015, depth, yaw);
      }
    };
    course(0, 0.38, 0.5, 0.96, slate);
    for (let i = 0; i < 6; i++) {
      course(i + 1, 0.855 + i * 0.45, 0.45, 0.9, i === 0 || i === 5 ? stone : red);
    }
    course(7, 3.45, 0.24, 1.04, lacquer);
    course(8, 3.685, 0.23, 1.19, slate);
    for (const u of [1.05, 1.52, 3.85]) {
      if (cz !== -10.2 || !dx || u < 3) {
        this.studs.add('#515566', cx + dx * u, 3.85, cz + dz * u, 0.31, 0.13, 0.31);
      }
    }
  }

  private buildStoneLamps(): void {
    const cores = new BrickBatch();
    for (const [x, z] of [[-17, -17], [17, -17], [-17, 17], [17, 17]]) {
      this.circleColliders.push({ x, z, r: 0.75 });
      this.masonry.add(slate, x, 0.21, z, 1.35, 0.3, 1.35);
      this.caps.add(stone, x, 0.5, z, 1.24, 0.28, 1.24);
      this.masonry.add('#968f87', x, 1.32, z, 0.68, 1.36, 0.68);
      this.trim.add(slate, x, 2.08, z, 0.93, 0.16, 0.93);
      this.trim.add(stone, x, 2.26, z, 1.27, 0.2, 1.27);
      cores.add('#ffe4a1', x, 2.76, z, 0.63, 0.77, 0.63);
      for (const a of [-0.47, 0.47]) {
        for (const b of [-0.47, 0.47]) {
          this.trim.add(slate, x + a, 2.76, z + b, 0.13, 0.8, 0.13);
        }
      }
      this.trim.add('#625e61', x, 3.23, z, 1.5, 0.14, 1.5);
      this.caps.add(slate, x, 3.47, z, 1.5, 0.34, 1.5);
      this.caps.add(stone, x, 3.74, z, 0.72, 0.2, 0.72);
      this.studs.add(gold, x, 3.92, z, 0.31, 0.16, 0.31);
    }
    cores.mount(this.root, this.box, this.lampPlastic);
  }

  private buildDojoRoof(): void {
    const roofMat = this.makeStdMat({ roughness: 0.33, metalness: 0.06, transparent: true, opacity: 1 });
    this.dojoRoofMats.push(roofMat);
    const beams = new BrickBatch();
    const tiles = new BrickBatch();
    const hips = new BrickBatch();
    const ornaments = new BrickBatch();

    // 门梁下缘 4.56m，承托落在两端角墙上，出挑的小瓦檐朝北。
    for (const s of [-1, 1]) {
      beams.add(red, 6.6 * s, 4.18, -10.2, 0.78, 0.76, 0.84);
      beams.add(lacquer, 6.6 * s, 4.45, -10.92, 1.12, 0.22, 2.5);
      ornaments.add(gold, 6.6 * s, 4.08, -10.2, 0.88, 0.14, 0.95);
    }
    beams.add(lacquer, 0, 4.78, -10.2, 15, 0.44, 0.83);
    beams.add(red, 0, 4.76, -12, 15.6, 0.4, 0.57);
    ornaments.add(gold, 0, 4.6, -12.31, 15.7, 0.08, 0.09);
    for (let i = -7; i <= 7; i++) {
      tiles.add(i % 2 ? red : '#ae2625', i, 5.11, -12.72, 0.986, 0.4, 1.66, Math.PI);
    }
    ornaments.add(slate, 0, 4.87, -12.41, 2.65, 0.58, 0.24);
    for (let i = -1; i <= 1; i++) {
      ornaments.add(gold, i * 0.61, 4.87, -12.56, 0.3, 0.3, 0.1, 0, Math.PI / 4);
    }

    // 每层四条斜瓦带，角部单独用对角分坡砖闭合。瓦口覆盖下一排的高边。
    const tier = (radius: number, base: number, rows: number, run: number) => {
      const rise = 0.55;
      for (let side = 0; side < 4; side++) {
        const yaw = side * quarterTurn;
        const sin = Math.sin(yaw);
        const cos = Math.cos(yaw);
        const edge = radius - 0.21;
        beams.add(lacquer, sin * edge, base - 0.1, cos * edge, 2 * radius - 0.43, 0.24, 0.42, yaw);
        ornaments.add(gold, sin * radius, base - 0.03, cos * radius, radius * 2, 0.1, 0.08, yaw);
        const diagonal = yaw + Math.PI / 4;
        const corner = (r: number) => [r * (cos + sin), r * (cos - sin)];
        for (let row = 0; row < rows; row++) {
          const inner = radius - (row + 1) * run;
          const r = inner + run / 2;
          const y = base + rise * row;
          const count = Math.ceil(2 * inner / 1.06);
          const w = 2 * inner / count;
          for (let i = 0; i < count; i++) {
            const u = (i + 0.5) * w - inner;
            const tint = (row + i) % 3 === 0 ? '#cb3325' : '#af2522';
            tiles.add(tint, cos * u + sin * r, y + 0.36, cos * r - sin * u, w - 0.012, 0.72, run, yaw);
          }
          const [x, z] = corner(r);
          hips.add(red, x, y + 0.36, z, run, 0.72, run, yaw - quarterTurn);
          ornaments.add(lacquer, x, y + 0.55, z, 0.42, 0.25, run * Math.SQRT2, diagonal, 0,
            Math.atan(rise / (run * Math.SQRT2)));
        }
        // 翘角由三块逐渐上挑的脊砖和金色端头拼成。
        for (let j = 0; j < 4; j++) {
          const [x, z] = corner(radius - 0.52 + 0.31 * j);
          ornaments.add(j === 3 ? gold : lacquer, x, base + 0.46 + j * j * 0.07, z,
            0.5, 0.32, 0.55, diagonal, 0, -j * 0.25);
        }
      }
    };
    tier(12.5, 5.15, 4, 1.5);
    beams.add(lacquer, 0, 7.63, 0, 13.04, 0.62, 13.04);
    ornaments.add(gold, 0, 7.73, 0, 13.22, 0.12, 13.22);
    tier(7.65, 7.94, 5, 1.4);
    beams.add(lacquer, 0, 10.79, 0, 1.34, 0.36, 1.34);
    ornaments.add(gold, 0, 11.06, 0, 1.68, 0.2, 1.68);
    ornaments.add('#e48216', 0, 11.38, 0, 0.93, 0.44, 0.93, Math.PI / 4);
    ornaments.add(gold, 0, 11.8, 0, 0.76, 0.76, 0.76, Math.PI / 4, Math.PI / 4);
    ornaments.add('#ffe08a', 0, 12.43, 0, 0.22, 0.4, 0.22);

    this.roofCasters.push(
      beams.mount(this.dojoRoofGroup, this.box, roofMat, true),
      tiles.mount(this.dojoRoofGroup, this.trackGeo(shapedBrick('slope')), roofMat, true),
      hips.mount(this.dojoRoofGroup, this.trackGeo(shapedBrick('hip')), roofMat, true),
    );
    ornaments.mount(this.dojoRoofGroup, this.box, roofMat);
  }

  private buildSakuraAlley(): void {
    const g = new THREE.Group();
    this.root.add(g);

    const trunkMat = this.makeStdMat({ color: '#5c3a21', roughness: 0.75 });
    const sakuraMat1 = this.makeStdMat({ color: '#f9a8d4', roughness: 0.55 });
    const sakuraMat2 = this.makeStdMat({ color: '#f472b6', roughness: 0.55 });
    const redPostMat = this.makeStdMat({ color: '#b91c1c', roughness: 0.4 });
    const lanternGlow = this.makeStdMat({
      color: '#fef08a',
      emissive: '#f97316',
      emissiveIntensity: 0.75,
    });

    // 樱花树位置（避开 fac_altar (0,-54) 周边净空与中轴主干道）
    const treePositions: [number, number][] = [
      [-18, -38],
      [18, -38],
      [-32, -52],
      [32, -52],
      [-52, -38],
      [52, -38],
      [-56, -64],
      [56, -64],
      [-22, -68],
      [22, -68],
    ];

    const trunkGeo = this.trackGeo(new THREE.CylinderGeometry(0.42, 0.58, 3.2, 8));
    const canopyGeo1 = this.trackGeo(new THREE.BoxGeometry(3.8, 1.6, 3.8));
    const canopyGeo2 = this.trackGeo(new THREE.BoxGeometry(2.6, 1.4, 2.6));
    const petalGeo = this.trackGeo(new THREE.BoxGeometry(0.28, 0.06, 0.28));

    treePositions.forEach(([tx, tz], idx) => {
      const tree = new THREE.Group();
      tree.position.set(tx, 0, tz);

      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 1.6;
      trunk.castShadow = true;

      const crown = new THREE.Group();
      crown.position.y = 3.6;
      const c1 = new THREE.Mesh(canopyGeo1, sakuraMat1);
      const c2 = new THREE.Mesh(canopyGeo2, sakuraMat2);
      c2.position.y = 1.15;
      c1.castShadow = true;
      c2.castShadow = true;
      crown.add(c1, c2);
      this.sakuraCanopies.push(crown);

      tree.add(trunk, crown);
      g.add(tree);
      this.circleColliders.push({ x: tx, z: tz, r: 0.8 });

      // 飘落樱花积木瓣
      const petal = new THREE.Mesh(petalGeo, sakuraMat2);
      petal.position.set(tx, 2.5, tz);
      g.add(petal);
      this.sakuraPetals.push({ mesh: petal, baseX: tx, baseZ: tz, phase: idx * 1.1 });
    });

    // 灯笼柱排
    const lanternPositions: [number, number][] = [
      [-9, -34],
      [9, -34],
      [-12, -54],
      [12, -54],
      [-38, -32],
      [38, -32],
    ];
    const poleGeo = this.trackGeo(new THREE.CylinderGeometry(0.18, 0.24, 3.6, 8));
    const bulbGeo = this.trackGeo(new THREE.CylinderGeometry(0.45, 0.45, 0.72, 8));

    const poles = new BrickBatch();
    const bands = new BrickBatch();
    const shades = new BrickBatch();
    const tops = new BrickBatch();
    const signs = new BrickBatch();
    for (const [lx, lz] of lanternPositions) {
      this.circleColliders.push({ x: lx, z: lz, r: 0.45 });
      if (Math.abs(lx) > 12) {
        const pole = new THREE.Mesh(poleGeo, redPostMat);
        pole.position.set(lx, 1.8, lz);
        pole.castShadow = true;
        const bulb = new THREE.Mesh(bulbGeo, lanternGlow);
        bulb.position.set(lx, 3.85, lz);
        g.add(pole, bulb);
        this.distantLanterns.push(bulb);
        continue;
      }

      const inward = -Math.sign(lx);
      const x = lx + inward * 1.49;
      this.masonry.add(slate, lx, 0.22, lz, 0.88, 0.32, 0.88);
      this.caps.add(stone, lx, 0.52, lz, 0.83, 0.28, 0.83);
      poles.add(red, lx, 2.78, lz, 0.41, 4.26, 0.41);
      for (const h of [0.8, 3.67, 4.64]) {
        this.studs.add(lacquer, lx, h, lz, 0.55, 0.24, 0.55);
        this.studs.add(gold, lx, h, lz, 0.57, 0.09, 0.57);
        this.trim.add(slate, lx, h, lz + 0.25, 0.16, 0.19, 0.13);
      }
      this.trim.add(timber, lx + 0.73 * inward, 4.74, lz, 2.24, 0.24, 0.28);
      this.trim.add(lacquer, lx + 0.5 * inward, 4.15, lz, 1.47, 0.16, 0.18, 0, inward * 0.81);
      this.caps.add(gold, lx, 5, lz, 0.58, 0.2, 0.58);
      this.trim.add(slate, x, 4.49, lz, 0.09, 0.39, 0.09);

      // 每盏按相同顺序写入各批次，动画只更新实例矩阵的竖直位移。
      this.frontLanternCount++;
      for (const j of [-1, 0, 1]) {
        const d = j === 0 ? 0.92 : 0.81;
        shades.add('#ffb85b', x, 3.85 + j * 0.21, lz, d, 0.2, d);
      }
      for (const s of [-1, 1]) {
        bands.add(red, x, 3.85 + s * 0.105, lz, 0.94, 0.03, 0.94);
        bands.add(lacquer, x, 3.85 + s * 0.35, lz, 0.77, 0.09, 0.77);
        bands.add(gold, x, 3.85 + s * 0.409, lz, 0.54, 0.03, 0.54);
      }
      tops.add(slate, x, 4.34, lz, 1.06, 0.2, 1.06);
      bands.add(red, x, 3.3, lz, 0.14, 0.28, 0.14);
      bands.add(gold, x, 3.17, lz, 0.21, 0.08, 0.21);
    }
    poles.mount(g, this.round, this.plastic, true);
    for (const mesh of [
      bands.mount(g, this.round, this.plastic),
      shades.mount(g, this.round, this.lampPlastic),
      tops.mount(g, this.cap, this.plastic),
    ]) {
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.computeBoundingSphere();
      if (mesh.boundingSphere) mesh.boundingSphere.radius += 0.06;
      // Matrix4 按列存储，平移量 y 在每个实例的第 13 号分量。
      const heights = Array.from(
        { length: mesh.count / this.frontLanternCount },
        (_, i) => mesh.instanceMatrix.array[i * 16 + 13],
      );
      this.lanternParts.push({ mesh, heights });
    }

    // 北门两侧沿角墙外端放置，巷口贴近首排灯柱。主路及台阶前的中轴保持净空。
    this.buildCrate(-6.65, -13.6);
    this.buildCrate(-8.03, -13.6);
    this.buildCrate(10.17, -34);
    this.buildCrate(-15.59, -17);
    this.buildSign(6.98, -13.6, signs);
    this.buildSign(-9, -32.85, signs);
    signs.mount(g, this.trackGeo(new THREE.PlaneGeometry()), this.makeStdMat({
      map: getAltarSignTexture(), roughness: 0.35, metalness: 0.05,
    }));
  }

  private buildCrate(x: number, z: number): void {
    this.trim.add(timber, x, 0.6, z, 1.14, 1.08, 1.14);
    for (let i = 0; i < 4; i++) {
      this.trim.add(i % 2 ? '#b46630' : '#c77b3d', x, 0.215 + i * 0.25, z, 1.19, 0.226, 1.19);
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const a = x + sx * 0.535;
        const b = z + sz * 0.535;
        this.trim.add('#884520', a, 0.61, b, 0.18, 1.08, 0.18);
        for (const y of [0.2, 1.03]) this.trim.add(slate, a, y, b, 0.22, 0.18, 0.22);
        this.studs.add(gold, x + sx * 0.32, 1.35, z + sz * 0.32, 0.15, 0.07, 0.15);
      }
    }
    this.caps.add('#e2984d', x, 1.23, z, 1.31, 0.18, 1.31);
    for (const s of [-1, 1]) {
      this.trim.add('#804323', x, 0.63, z + s * 0.6, 1.23, 0.14, 0.07, 0, s * 0.71);
    }
  }

  private buildSign(x: number, z: number, signs: BrickBatch): void {
    for (const s of [-1, 1]) {
      const px = x + s * 0.96;
      this.trim.add(slate, px, 0.23, z, 0.48, 0.34, 0.48);
      this.trim.add(timber, px, 1.38, z, 0.24, 2, 0.24);
      for (const y of [1.26, 2.06]) {
        this.trim.add(gold, px, y, z, 0.32, 0.14, 0.32);
        this.trim.add(lacquer, px, y, z + 0.21, 0.17, 0.23, 0.15);
      }
    }
    this.trim.add(lacquer, x, 1.66, z + 0.18, 2.3, 0.99, 0.15);
    signs.add('#ffffff', x, 1.66, z + 0.263, 2.16, 0.81, 1);
    this.trim.add(gold, x, 2.32, z, 2.67, 0.1, 0.87);
    for (let i = -2; i <= 2; i++) {
      this.caps.add(i % 2 ? slate : '#474a5c', x + i * 0.55, 2.51, z, 0.545, 0.28, 1.04);
    }
    this.trim.add(lacquer, x, 2.7, z, 2.78, 0.12, 0.28);
  }

  private buildForgeQuarter(): void {
    const g = new THREE.Group();
    this.root.add(g);

    const brickMat = this.makeStdMat({ color: '#57534e', roughness: 0.72 });
    const darkIronMat = this.makeStdMat({ color: '#1e293b', roughness: 0.35, metalness: 0.7 });
    const lavaMat = this.makeStdMat({
      color: '#f97316',
      emissive: '#ea580c',
      emissiveIntensity: 0.9,
    });
    const redRoofMat = this.makeStdMat({
      map: getLegoPatternTexture('roof_red', 4, 3),
      roughness: 0.45,
    });

    // 凯氏铁匠屋工坊（位于西北偏西 x=-66, z=-12，不挡 fac_forge (-54, 2)）
    this.addBoxProp(g, 8.5, 4.4, 7.0, -67, 2.2, -12, brickMat, true);
    const roof = new THREE.Mesh(this.trackGeo(new THREE.ConeGeometry(6.8, 2.6, 4)), redRoofMat);
    roof.rotation.y = Math.PI * 0.25;
    roof.position.set(-67, 5.7, -12);
    roof.castShadow = true;
    g.add(roof);

    // 炽热大烟囱
    this.addBoxProp(g, 2.0, 7.2, 2.0, -70, 3.6, -14, darkIronMat, false);
    const chimneyGlow = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.7, 0.7, 0.3, 10)),
      lavaMat,
    );
    chimneyGlow.position.set(-70, 7.25, -14);
    g.add(chimneyGlow);

    // 铁砧与武器堆台（避开 fac_forge (-54, 2) 半径区）
    for (const [ax, az] of [
      [-40, -14],
      [-42, 18],
      [-68, 16],
    ]) {
      this.addBoxProp(g, 2.4, 1.1, 1.4, ax, 0.55, az, darkIronMat, true);
      const ember = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.0, 0.25, 0.8)), lavaMat);
      ember.position.set(ax, 1.15, az);
      g.add(ember);
    }
  }

  private buildBellCourtyard(): void {
    const g = new THREE.Group();
    this.root.add(g);

    const jadeRoofMat = this.makeStdMat({
      map: getLegoPatternTexture('roof_jade', 4, 4),
      roughness: 0.42,
    });
    const stoneMat = this.makeStdMat({ color: '#d6d3d1', roughness: 0.68 });
    const greenPillarMat = this.makeStdMat({ color: '#059669', roughness: 0.38 });
    const goldBellMat = this.makeStdMat({
      color: '#facc15',
      roughness: 0.22,
      metalness: 0.85,
      emissive: '#ca8a04',
      emissiveIntensity: 0.25,
    });

    // 翡翠钟楼大亭（建在东部 (66, -12) 避开 fac_bell (54, 2) 正中心走位圈）
    const pavX = 66;
    const pavZ = -12;
    this.addBoxProp(g, 9.5, 0.5, 9.5, pavX, 0.25, pavZ, stoneMat, false);
    const pGeo = this.trackGeo(new THREE.CylinderGeometry(0.45, 0.5, 5.4, 10));
    for (const [dx, dz] of [
      [-3.8, -3.8],
      [3.8, -3.8],
      [-3.8, 3.8],
      [3.8, 3.8],
    ]) {
      const col = new THREE.Mesh(pGeo, greenPillarMat);
      col.position.set(pavX + dx, 2.9, pavZ + dz);
      col.castShadow = true;
      g.add(col);
      this.circleColliders.push({ x: pavX + dx, z: pavZ + dz, r: 0.75 });
    }

    const bellRoof = new THREE.Mesh(this.trackGeo(new THREE.ConeGeometry(7.8, 3.4, 4)), jadeRoofMat);
    bellRoof.rotation.y = Math.PI * 0.25;
    bellRoof.position.set(pavX, 7.2, pavZ);
    bellRoof.castShadow = true;

    const bellBody = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.95, 1.45, 2.1, 14)),
      goldBellMat,
    );
    bellBody.position.set(pavX, 4.1, pavZ);
    bellBody.castShadow = true;
    g.add(bellRoof, bellBody);

    // 竹林积木装饰
    const bambooMat = this.makeStdMat({ color: '#16a34a', roughness: 0.45 });
    const bambooGeo = this.trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 4.8, 8));
    for (const [bx, bz] of [
      [38, -14],
      [40, -16],
      [42, 18],
      [68, 18],
      [70, 16],
    ]) {
      const bm = new THREE.Mesh(bambooGeo, bambooMat);
      bm.position.set(bx, 2.4, bz);
      bm.castShadow = true;
      g.add(bm);
      this.circleColliders.push({ x: bx, z: bz, r: 0.48 });
    }
  }

  private buildNoodleMarket(): void {
    const g = new THREE.Group();
    this.root.add(g);

    const woodMat = this.makeStdMat({
      map: getLegoPatternTexture('wood_plank', 2, 2),
      roughness: 0.65,
    });
    const awningOrange = this.makeStdMat({ color: '#fb923c', roughness: 0.45 });
    const awningRed = this.makeStdMat({ color: '#ef4444', roughness: 0.45 });
    const neonSign = this.makeStdMat({
      color: '#fde047',
      emissive: '#f59e0b',
      emissiveIntensity: 0.7,
    });

    // 面馆夜市摊位（陈列在面馆街两侧，给 (-48, 54) -> (0, 22) 护送车留出畅通道路）
    const stalls: { x: number; z: number; rotY: number; orange: boolean }[] = [
      { x: -64, z: 40, rotY: 0, orange: true },
      { x: -64, z: 64, rotY: 0, orange: false },
      { x: -24, z: 66, rotY: Math.PI * 0.5, orange: true },
      { x: -16, z: 42, rotY: -Math.PI * 0.5, orange: false },
    ];

    for (const s of stalls) {
      const stall = new THREE.Group();
      stall.position.set(s.x, 0, s.z);
      stall.rotation.y = s.rotY;

      const counter = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(5.2, 1.3, 2.8)), woodMat);
      counter.position.y = 0.65;
      counter.castShadow = true;
      counter.receiveShadow = true;

      const awning = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(5.6, 0.35, 3.4)),
        s.orange ? awningOrange : awningRed,
      );
      awning.position.y = 3.2;
      awning.castShadow = true;

      const sign = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.6, 0.7, 0.25)), neonSign);
      sign.position.set(0, 3.85, 1.2);

      const postGeo = this.trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 3.2, 8));
      for (const px of [-2.3, 2.3]) {
        const p = new THREE.Mesh(postGeo, woodMat);
        p.position.set(px, 1.6, 1.2);
        stall.add(p);
      }

      stall.add(counter, awning, sign);
      g.add(stall);

      // 简化碰撞圈/盒
      if (s.rotY === 0) {
        this.boxColliders.push({
          minX: s.x - 2.7,
          maxX: s.x + 2.7,
          minZ: s.z - 1.5,
          maxZ: s.z + 1.5,
        });
      } else {
        this.boxColliders.push({
          minX: s.x - 1.5,
          maxX: s.x + 1.5,
          minZ: s.z - 2.7,
          maxZ: s.z + 2.7,
        });
      }
    }
  }

  private buildNinjagoHarbor(): void {
    const g = new THREE.Group();
    this.root.add(g);

    // 碧水波纹海湾（位于东南角外围区 x: 32..79, z: 36..79 作为水景底面，上面架设齐边无重叠木栈道）
    this.waterTex = getLegoPatternTexture('water_stud', 8, 8);
    const waterMat = this.makeStdMat({
      map: this.waterTex,
      color: '#38bdf8',
      roughness: 0.2,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    this.waterMesh = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(46, 44)), waterMat);
    this.waterMesh.rotation.x = -Math.PI * 0.5;
    this.waterMesh.position.set(55, 0.06, 56);
    this.waterMesh.receiveShadow = true;
    g.add(this.waterMesh);

    // 宽阔的木栈道连通岸边与 fac_beacon (48, 54) 码头平台（严格齐边拼接，顶面 y=0.145）
    const dockMat = this.makeStdMat({
      map: getLegoPatternTexture('wood_plank', 5, 5),
      roughness: 0.62,
    });
    const dockPlatform = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(22, 0.08, 22)), dockMat);
    dockPlatform.position.set(48, 0.105, 54);
    dockPlatform.receiveShadow = true;
    g.add(dockPlatform);

    const bridgeWest = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(17, 0.08, 10)), dockMat);
    bridgeWest.position.set(28.5, 0.105, 54);
    bridgeWest.receiveShadow = true;
    g.add(bridgeWest);

    const bridgeNorth = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(12, 0.08, 19)), dockMat);
    bridgeNorth.position.set(48, 0.105, 33.5);
    bridgeNorth.receiveShadow = true;
    g.add(bridgeNorth);

    // 港湾集装箱与木货箱（避开通道与灯塔圈）
    const crateBlue = this.makeStdMat({ color: '#1d4ed8', roughness: 0.5 });
    const crateYellow = this.makeStdMat({ color: '#eab308', roughness: 0.5 });
    this.addBoxProp(g, 3.6, 2.4, 2.4, 20, 1.2, 40, crateBlue, true);
    this.addBoxProp(g, 2.2, 1.8, 2.2, 22, 0.9, 68, crateYellow, true);
    this.addBoxProp(g, 3.2, 2.2, 2.2, 66, 1.1, 36, crateBlue, true);

    // 码头木桩
    const pierPostMat = this.makeStdMat({ color: '#78350f', roughness: 0.75 });
    const postGeo = this.trackGeo(new THREE.CylinderGeometry(0.32, 0.36, 1.8, 8));
    for (const [px, pz] of [
      [37.5, 43.5],
      [58.5, 43.5],
      [37.5, 64.5],
      [58.5, 64.5],
    ]) {
      const post = new THREE.Mesh(postGeo, pierPostMat);
      post.position.set(px, 0.9, pz);
      post.castShadow = true;
      g.add(post);
      this.circleColliders.push({ x: px, z: pz, r: 0.45 });
    }
  }

  // ============================================================
  // WorldQuery 接口实现
  // ============================================================

  resolveMovement(x: number, z: number, radius: number): { x: number; z: number } {
    let rx = x;
    let rz = z;

    // 1. AABB 墙体推挤
    for (let i = 0; i < this.boxColliders.length; i++) {
      const b = this.boxColliders[i];
      const closestX = Math.max(b.minX, Math.min(rx, b.maxX));
      const closestZ = Math.max(b.minZ, Math.min(rz, b.maxZ));
      const dx = rx - closestX;
      const dz = rz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const overlap = radius - dist;
          rx += (dx / dist) * overlap;
          rz += (dz / dist) * overlap;
        } else {
          // 中心在矩形内时沿最近边推出
          const dl = Math.abs(rx - b.minX);
          const dr = Math.abs(b.maxX - rx);
          const dt = Math.abs(rz - b.minZ);
          const db = Math.abs(b.maxZ - rz);
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) rx = b.minX - radius;
          else if (m === dr) rx = b.maxX + radius;
          else if (m === dt) rz = b.minZ - radius;
          else rz = b.maxZ + radius;
        }
      }
    }

    // 2. 圆形柱体推挤
    for (let i = 0; i < this.circleColliders.length; i++) {
      const c = this.circleColliders[i];
      const dx = rx - c.x;
      const dz = rz - c.z;
      const minDist = radius + c.r;
      const distSq = dx * dx + dz * dz;
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq) || 0.001;
        const push = minDist - dist;
        rx += (dx / dist) * push;
        rz += (dz / dist) * push;
      }
    }

    return this.clampToArena(rx, rz, radius + 1.0);
  }

  getZoneAt(x: number, z: number): ZoneInfo {
    // 中心道场广场优先匹配
    for (let i = 0; i < ZONES.length; i++) {
      const zone = ZONES[i];
      if (x >= zone.minX && x <= zone.maxX && z >= zone.minZ && z <= zone.maxZ) {
        return zone;
      }
    }
    return ZONES[0];
  }

  isInsideDojo(x: number, z: number): boolean {
    return Math.abs(x) <= 11.4 && Math.abs(z) <= 11.4;
  }

  clampToArena(x: number, z: number, margin = 1.2): { x: number; z: number } {
    const limit = WORLD_HALF_SIZE - margin;
    return {
      x: Math.max(-limit, Math.min(limit, x)),
      z: Math.max(-limit, Math.min(limit, z)),
    };
  }

  // ============================================================
  // 质量设置、逐帧更新与清理
  // ============================================================

  setQuality(quality: 'high' | 'low'): void {
    const isHigh = quality === 'high';
    const targetRes = isHigh ? 2048 : 1024;
    if (this.sunLight.shadow.mapSize.width !== targetRes) {
      this.sunLight.shadow.mapSize.set(targetRes, targetRes);
      this.sunLight.shadow.map?.dispose();
      this.sunLight.shadow.map = null;
    }
    this.scene.fog = isHigh
      ? new THREE.FogExp2('#fef3c7', 0.002)
      : new THREE.FogExp2('#fef3c7', 0.001);
  }

  update(dt: number, playerX: number, playerZ: number): void {
    this.elapsed += dt;

    // 1. 平行光阴影区平滑追踪玩家（保持高锐度乐高阴影）
    this.sunLight.position.set(playerX + 34, 48, playerZ + 28);
    this.sunLight.target.position.set(playerX, 0, playerZ);
    this.sunLight.target.updateMatrixWorld();

    // 2. 走入道场内部时平滑半透/隐藏屋顶
    const inside = this.isInsideDojo(playerX, playerZ);
    const targetOpacity = inside ? 0.14 : 1.0;
    this.dojoRoofOpacity += (targetOpacity - this.dojoRoofOpacity) * Math.min(1, dt * 8);
    for (const m of this.dojoRoofMats) {
      m.opacity = this.dojoRoofOpacity;
    }
    this.dojoRoofGroup.visible = this.dojoRoofOpacity > 0.08;
    // 玩家在室内时关闭屋顶阴影以免内部过暗
    for (const mesh of this.roofCasters) mesh.castShadow = !inside;

    // 3. 樱花摇曳与花瓣微落
    for (let i = 0; i < this.sakuraCanopies.length; i++) {
      this.sakuraCanopies[i].rotation.z = Math.sin(this.elapsed * 1.4 + i) * 0.035;
    }
    for (const p of this.sakuraPetals) {
      const t = (this.elapsed * 0.35 + p.phase) % 1;
      p.mesh.position.set(
        p.baseX + Math.sin(this.elapsed * 2 + p.phase) * 1.4,
        3.5 - t * 3.3,
        p.baseZ + Math.cos(this.elapsed * 1.6 + p.phase) * 1.4,
      );
      p.mesh.rotation.y += dt * 1.8;
    }

    // 4. 灯笼微晃
    for (let i = 0; i < this.frontLanternCount; i++) {
      const offset = Math.sin(this.elapsed * 2.5 + i) * 0.06;
      for (const { mesh, heights } of this.lanternParts) {
        for (let j = 0; j < heights.length; j++) {
          mesh.instanceMatrix.array[(i * heights.length + j) * 16 + 13] = heights[j] + offset;
        }
      }
    }
    for (const { mesh } of this.lanternParts) mesh.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.distantLanterns.length; i++) {
      this.distantLanterns[i].position.y = 3.85 + Math.sin(this.elapsed * 2.5 + i + this.frontLanternCount) * 0.06;
    }

    // 5. 港湾碧水波纹滚动
    if (this.waterTex) {
      this.waterTex.offset.x = (this.elapsed * 0.04) % 1;
      this.waterTex.offset.y = Math.sin(this.elapsed * 0.6) * 0.04;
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
    this.sunLight.shadow.map?.dispose();
    this.scene.remove(this.root);
  }
}
