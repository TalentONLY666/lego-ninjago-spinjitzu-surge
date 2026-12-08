import * as THREE from 'three';
import type { WorldQuery, ZoneInfo } from '../types';
import { WORLD_HALF_SIZE, WORLD_SIZE, ZONES } from '../config';
import { getLegoPatternTexture, getLegoStudGroundTexture } from '../lego/textures';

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

  // 动画引用
  private readonly dojoRoofGroup = new THREE.Group();
  private readonly dojoRoofMats: THREE.MeshStandardMaterial[] = [];
  private dojoRoofOpacity = 1.0;

  private readonly sakuraCanopies: THREE.Object3D[] = [];
  private readonly lanterns: THREE.Object3D[] = [];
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
    if (collide) {
      this.boxColliders.push({
        minX: x - w * 0.5,
        maxX: x + w * 0.5,
        minZ: z - d * 0.5,
        maxZ: z + d * 0.5,
      });
    }
    return mesh;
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

    // 抬升地板台基（底面 0.055 高于道路 0.045，顶面 0.135，无 Z-fighting）
    const floorMat = this.makeStdMat({
      map: getLegoPatternTexture('wood_plank', 6, 6),
      roughness: 0.6,
    });
    const floor = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(22, 0.08, 22)), floorMat);
    floor.position.set(0, 0.095, 0);
    floor.receiveShadow = true;
    dojoGroup.add(floor);

    // 中心黄金旋风地面徽记
    const crestMat = this.makeStdMat({
      color: '#f59e0b',
      emissive: '#d97706',
      emissiveIntensity: 0.22,
      roughness: 0.3,
      metalness: 0.6,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const crestRing = new THREE.Mesh(
      this.trackGeo(new THREE.RingGeometry(2.6, 3.2, 24)),
      crestMat,
    );
    crestRing.rotation.x = -Math.PI * 0.5;
    crestRing.position.set(0, 0.142, 0);
    dojoGroup.add(crestRing);

    // 四角朱红立柱 + L型角墙（四面留出 10m 宽超大门洞，玩家自由进出不卡门）
    const pillarMat = this.makeStdMat({ color: '#dc2626', roughness: 0.35 });
    const wallMat = this.makeStdMat({
      map: getLegoPatternTexture('brick_wall', 2, 2),
      roughness: 0.55,
    });
    const pillarGeo = this.trackGeo(new THREE.CylinderGeometry(0.55, 0.62, 5.2, 12));
    const baseStoneMat = this.makeStdMat({ color: '#d6d3d1', roughness: 0.6 });

    const corners: [number, number][] = [
      [-10.2, -10.2],
      [10.2, -10.2],
      [-10.2, 10.2],
      [10.2, 10.2],
    ];

    for (const [cx, cz] of corners) {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(cx, 2.6, cz);
      p.castShadow = true;
      p.receiveShadow = true;
      const plinth = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(1.5, 0.45, 1.5)),
        baseStoneMat,
      );
      plinth.position.set(cx, 0.22, cz);
      dojoGroup.add(p, plinth);
      this.circleColliders.push({ x: cx, z: cz, r: 0.85 });

      // L 型短角墙（离开门洞范围：仅占角落 4m）
      const sx = Math.sign(cx);
      const sz = Math.sign(cz);
      this.addBoxProp(dojoGroup, 4.2, 3.8, 0.9, cx - sx * 2.1, 1.9, cz, wallMat, true);
      this.addBoxProp(dojoGroup, 0.9, 3.8, 4.2, cx, 1.9, cz - sz * 2.1, wallMat, true);
    }

    // 广场外围 4 根装饰石灯柱（不阻挡视野和通道）
    const stoneMat = this.makeStdMat({ color: '#a8a29e', roughness: 0.65 });
    const lampGlowMat = this.makeStdMat({
      color: '#fef08a',
      emissive: '#facc15',
      emissiveIntensity: 0.7,
    });
    for (const [lx, lz] of [
      [-17, -17],
      [17, -17],
      [-17, 17],
      [17, 17],
    ]) {
      const post = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.9, 2.4, 0.9)),
        stoneMat,
      );
      post.position.set(lx, 1.2, lz);
      post.castShadow = true;
      const lamp = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(1.1, 0.75, 1.1)),
        lampGlowMat,
      );
      lamp.position.set(lx, 2.75, lz);
      dojoGroup.add(post, lamp);
      this.circleColliders.push({ x: lx, z: lz, r: 0.75 });
    }

    // 道场红瓦金顶中式飞檐大屋顶（走入室内自动平滑半透/隐藏）
    const roofTileMat = this.makeStdMat({
      map: getLegoPatternTexture('roof_red', 6, 4),
      roughness: 0.45,
      transparent: true,
      opacity: 1,
    });
    const goldTrimMat = this.makeStdMat({
      color: '#fbbf24',
      roughness: 0.25,
      metalness: 0.7,
      transparent: true,
      opacity: 1,
    });
    this.dojoRoofMats.push(roofTileMat, goldTrimMat);

    const lowerRoof = new THREE.Mesh(
      this.trackGeo(new THREE.ConeGeometry(17.5, 3.2, 4)),
      roofTileMat,
    );
    lowerRoof.rotation.y = Math.PI * 0.25;
    lowerRoof.position.y = 6.7;
    lowerRoof.castShadow = true;

    const upperRoof = new THREE.Mesh(
      this.trackGeo(new THREE.ConeGeometry(10.8, 3.0, 4)),
      roofTileMat,
    );
    upperRoof.rotation.y = Math.PI * 0.25;
    upperRoof.position.y = 9.2;
    upperRoof.castShadow = true;

    const ridgeGold = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.45, 0.85, 1.6, 8)),
      goldTrimMat,
    );
    ridgeGold.position.y = 11.1;

    this.dojoRoofGroup.add(lowerRoof, upperRoof, ridgeGold);
    dojoGroup.add(this.dojoRoofGroup);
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

    for (const [lx, lz] of lanternPositions) {
      const pole = new THREE.Mesh(poleGeo, redPostMat);
      pole.position.set(lx, 1.8, lz);
      pole.castShadow = true;
      const bulb = new THREE.Mesh(bulbGeo, lanternGlow);
      bulb.position.set(lx, 3.85, lz);
      g.add(pole, bulb);
      this.lanterns.push(bulb);
      this.circleColliders.push({ x: lx, z: lz, r: 0.45 });
    }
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
    this.dojoRoofGroup.children.forEach((c) => {
      c.castShadow = !inside;
    });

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
    for (let i = 0; i < this.lanterns.length; i++) {
      this.lanterns[i].position.y = 3.85 + Math.sin(this.elapsed * 2.5 + i) * 0.06;
    }

    // 5. 港湾碧水波纹滚动
    if (this.waterTex) {
      this.waterTex.offset.x = (this.elapsed * 0.04) % 1;
      this.waterTex.offset.y = Math.sin(this.elapsed * 0.6) * 0.04;
    }
  }

  dispose(): void {
    this.geosToDispose.forEach((g) => g.dispose());
    this.matsToDispose.forEach((m) => m.dispose());
    this.geosToDispose.length = 0;
    this.matsToDispose.length = 0;
    this.sunLight.shadow.map?.dispose();
    this.scene.remove(this.root);
  }
}
