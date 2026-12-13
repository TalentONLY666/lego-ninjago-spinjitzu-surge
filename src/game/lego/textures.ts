import * as THREE from 'three';
import type { EnemyKind, NinjaId } from '../types';
import { NINJAS } from '../config';

// 纹理缓存池，避免重复创建 CanvasTexture 造成内存泄漏
const textureCache = new Map<string, THREE.CanvasTexture>();

function getOrCreateTexture(
  key: string,
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  options?: {
    repeatX?: number;
    repeatY?: number;
    nearest?: boolean;
    srgb?: boolean;
  },
): THREE.CanvasTexture {
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    draw(ctx, width, height);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = options?.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  if (options?.repeatX || options?.repeatY) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(options.repeatX ?? 1, options.repeatY ?? 1);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  if (options?.nearest) {
    tex.magFilter = THREE.NearestFilter;
  } else {
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
  }
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/** 清理全部缓存纹理 */
export function disposeLegoTextures(): void {
  for (const tex of textureCache.values()) {
    tex.dispose();
  }
  textureCache.clear();
}

/** 绘制圆角矩形路径 */
function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * 乐高忍者头部表情 + 忍罩露眼窗纹理
 * 适配圆柱侧面（正面在 UV x=0.5 附近）
 */
export function getNinjaFaceTexture(ninjaId: NinjaId): THREE.CanvasTexture {
  const cfg = NINJAS[ninjaId];
  return getOrCreateTexture(`ninja_face_${ninjaId}`, 256, 128, (ctx, w, h) => {
    // 忍罩底色
    ctx.fillStyle = cfg.color;
    ctx.fillRect(0, 0, w, h);

    // 忍罩布料缝线/明暗渐变条
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, 0, w, 16);
    ctx.fillRect(0, h - 14, w, 14);

    // 额头护带 / 徽章
    ctx.fillStyle = cfg.accentColor;
    ctx.fillRect(0, 22, w, 14);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 34, w, 3);

    // 脸部露出窗口（乐高经典黄色皮肤 #ffd43b，居中 x=w/2）
    const winW = 104;
    const winH = 44;
    const winX = (w - winW) / 2;
    const winY = 44;
    ctx.fillStyle = '#18181b';
    roundRectPath(ctx, winX - 3, winY - 3, winW + 6, winH + 6, 14);
    ctx.fill();

    ctx.fillStyle = '#ffd43b';
    roundRectPath(ctx, winX, winY, winW, winH, 12);
    ctx.fill();

    // 面罩交叠斜纹阴影
    ctx.fillStyle = cfg.color;
    ctx.beginPath();
    ctx.moveTo(winX - 4, winY + winH - 12);
    ctx.lineTo(winX + winW * 0.5, winY + winH + 5);
    ctx.lineTo(winX + winW + 4, winY + winH - 12);
    ctx.lineTo(winX + winW + 4, winY + winH + 10);
    ctx.lineTo(winX - 4, winY + winH + 10);
    ctx.closePath();
    ctx.fill();

    // 乐高 Q 版锐利眉毛与高光豆眼
    const leftEyeX = w / 2 - 22;
    const rightEyeX = w / 2 + 22;
    const eyeY = winY + 22;

    if (ninjaId === 'zane') {
      // 赞：机器人钛合金发光蓝眼
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.arc(leftEyeX, eyeY, 8.5, 0, Math.PI * 2);
      ctx.arc(rightEyeX, eyeY, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(leftEyeX - 2, eyeY - 2, 3.2, 0, Math.PI * 2);
      ctx.arc(rightEyeX - 2, eyeY - 2, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(leftEyeX, eyeY, 7.5, 0, Math.PI * 2);
      ctx.arc(rightEyeX, eyeY, 7.5, 0, Math.PI * 2);
      ctx.fill();

      // 眼神高光点
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(leftEyeX - 2.3, eyeY - 2.5, 2.7, 0, Math.PI * 2);
      ctx.arc(rightEyeX - 2.3, eyeY - 2.5, 2.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // 自信/坚毅的忍者眉毛
    ctx.strokeStyle = ninjaId === 'kai' ? '#451a03' : ninjaId === 'lloyd' ? '#a16207' : '#111827';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(leftEyeX - 11, eyeY - 12);
    ctx.lineTo(leftEyeX + 8, eyeY - 8);
    ctx.moveTo(rightEyeX + 11, eyeY - 12);
    ctx.lineTo(rightEyeX - 8, eyeY - 8);
    ctx.stroke();

    // 额头小徽标
    ctx.fillStyle = cfg.visorColor;
    ctx.beginPath();
    ctx.arc(w / 2, 29, 5, 0, Math.PI * 2);
    ctx.fill();
  });
}

/**
 * 乐高忍者躯干道袍印花纹理
 */
export function getNinjaTorsoTexture(ninjaId: NinjaId): THREE.CanvasTexture {
  const cfg = NINJAS[ninjaId];
  return getOrCreateTexture(`ninja_torso_${ninjaId}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = cfg.color;
    ctx.fillRect(0, 0, w, h);

    // 领口交襟 (V字道袍)
    ctx.fillStyle = cfg.visorColor;
    ctx.beginPath();
    ctx.moveTo(w * 0.25, 0);
    ctx.lineTo(w * 0.52, h * 0.58);
    ctx.lineTo(w * 0.75, 0);
    ctx.lineTo(w * 0.62, 0);
    ctx.lineTo(w * 0.5, h * 0.36);
    ctx.lineTo(w * 0.38, 0);
    ctx.closePath();
    ctx.fill();

    // 亮色滚边
    ctx.strokeStyle = cfg.accentColor;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w * 0.3, 0);
    ctx.lineTo(w * 0.54, h * 0.58);
    ctx.moveTo(w * 0.7, 0);
    ctx.lineTo(w * 0.46, h * 0.58);
    ctx.stroke();

    // 腰带与金属扣
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, h * 0.72, w, h * 0.16);
    ctx.fillStyle = cfg.accentColor;
    roundRectPath(ctx, w * 0.4, h * 0.7, w * 0.2, h * 0.2, 8);
    ctx.fill();

    // 胸口元素徽记圆盾
    ctx.fillStyle = cfg.accentColor;
    ctx.beginPath();
    ctx.arc(w * 0.68, h * 0.38, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = cfg.visorColor;
    ctx.beginPath();
    ctx.arc(w * 0.68, h * 0.38, 12, 0, Math.PI * 2);
    ctx.fill();
  });
}

/**
 * 怪物与 Boss 脸部纹理工厂
 */
export function getEnemyFaceTexture(kind: EnemyKind): THREE.CanvasTexture {
  return getOrCreateTexture(`enemy_face_${kind}`, 256, 128, (ctx, w, h) => {
    const cx = w / 2;
    const cy = h / 2;

    if (kind === 'skeleton' || kind === 'bone_archer' || kind === 'treasure_goblin') {
      const isGoblin = kind === 'treasure_goblin';
      ctx.fillStyle = isGoblin ? '#fef08a' : kind === 'bone_archer' ? '#cbd5e1' : '#f1f5f9';
      ctx.fillRect(0, 0, w, h);
      // 眼眶
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(cx - 24, cy - 8, 13, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 8, 13, 0, Math.PI * 2);
      ctx.fill();
      // 瞳孔（盗宝骷髅闪烁亮金瞳）
      ctx.fillStyle = isGoblin ? '#f59e0b' : kind === 'bone_archer' ? '#38bdf8' : '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 24, cy - 8, isGoblin ? 6 : 4.5, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 8, isGoblin ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fill();
      // 鼻孔与骷髅牙齿
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(cx, cy + 2);
      ctx.lineTo(cx - 6, cy + 14);
      ctx.lineTo(cx + 6, cy + 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(cx - 30, cy + 24, 60, 14);
      ctx.fillStyle = '#f8fafc';
      for (let i = -24; i <= 20; i += 12) {
        ctx.fillRect(cx + i, cy + 25, 8, 12);
      }
      return;
    }

    if (kind === 'serpentine' || kind === 'boss_pythor') {
      const isPythor = kind === 'boss_pythor';
      ctx.fillStyle = isPythor ? '#7c3aed' : '#4d7c0f';
      ctx.fillRect(0, 0, w, h);
      // 鳞片斑纹
      ctx.fillStyle = isPythor ? '#5b21b6' : '#365314';
      for (let x = 0; x < w; x += 28) {
        ctx.beginPath();
        ctx.arc(x, 18, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      // 毒蛇竖瞳黄眼/红眼
      ctx.fillStyle = isPythor ? '#f43f5e' : '#facc15';
      ctx.beginPath();
      ctx.ellipse(cx - 24, cy - 6, 13, 9, -0.25, 0, Math.PI * 2);
      ctx.ellipse(cx + 24, cy - 6, 13, 9, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#09090b';
      ctx.fillRect(cx - 26, cy - 14, 4, 16);
      ctx.fillRect(cx + 22, cy - 14, 4, 16);
      // 尖牙大嘴
      ctx.fillStyle = '#18181b';
      roundRectPath(ctx, cx - 32, cy + 16, 64, 18, 6);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 16);
      ctx.lineTo(cx - 18, cy + 30);
      ctx.lineTo(cx - 12, cy + 16);
      ctx.moveTo(cx + 12, cy + 16);
      ctx.lineTo(cx + 18, cy + 30);
      ctx.lineTo(cx + 24, cy + 16);
      ctx.fill();
      return;
    }

    if (kind === 'stone_charger') {
      ctx.fillStyle = '#27272a';
      ctx.fillRect(0, 0, w, h);
      // 岩石裂缝 + 炽热岩浆眼
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 48, 12);
      ctx.lineTo(cx - 18, 42);
      ctx.moveTo(cx + 48, 16);
      ctx.lineTo(cx + 20, 44);
      ctx.stroke();

      ctx.fillStyle = '#fb923c';
      ctx.fillRect(cx - 34, cy - 10, 22, 11);
      ctx.fillRect(cx + 12, cy - 10, 22, 11);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(cx - 28, cy - 7, 10, 5);
      ctx.fillRect(cx + 18, cy - 7, 10, 5);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(cx - 26, cy + 20, 52, 8);
      return;
    }

    if (kind === 'blood_totem' || kind === 'fang_altar' || kind === 'shadow_pillar') {
      ctx.fillStyle = kind === 'fang_altar' ? '#3b0764' : '#18181b';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = kind === 'fang_altar' ? '#a3e635' : kind === 'shadow_pillar' ? '#a855f7' : '#ef4444';
      ctx.fillRect(cx - 28, cy - 22, 56, 12);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(cx - 12, cy - 18, 24, 5);
      return;
    }

    if (kind === 'boss_samukai') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
      // 视频风格厚重暗红战盔护额 + 猩红面罩
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(0, 0, w, 30);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - 46, cy + 12, 92, 34);
      // 炽亮猩红双目
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(cx - 24, cy - 7, 15, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 7, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff3b3b';
      ctx.beginPath();
      ctx.arc(cx - 24, cy - 7, 8, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 7, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fecaca';
      ctx.beginPath();
      ctx.arc(cx - 24, cy - 7, 3.5, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 7, 3.5, 0, Math.PI * 2);
      ctx.fill();
      // 金属獠牙方口
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 24, cy + 17, 9, 15);
      ctx.fillRect(cx - 5, cy + 17, 10, 15);
      ctx.fillRect(cx + 15, cy + 17, 9, 15);
      return;
    }

    // shadow_elite & boss_garmadon
    const isGarmadon = kind === 'boss_garmadon';
    ctx.fillStyle = '#141418';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = isGarmadon ? '#a855f7' : '#7c3aed';
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;

    // 暗影邪恶红/紫发光双目
    ctx.fillStyle = isGarmadon ? '#ef4444' : '#c084fc';
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy - 16);
    ctx.lineTo(cx - 10, cy - 4);
    ctx.lineTo(cx - 34, cy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 38, cy - 16);
    ctx.lineTo(cx + 10, cy - 4);
    ctx.lineTo(cx + 34, cy + 4);
    ctx.closePath();
    ctx.fill();

    // 狞笑白牙
    ctx.fillStyle = '#f8fafc';
    roundRectPath(ctx, cx - 28, cy + 18, 56, 15, 5);
    ctx.fill();
    ctx.fillStyle = '#18181b';
    for (let x = cx - 18; x <= cx + 18; x += 12) {
      ctx.fillRect(x, cy + 18, 2.5, 15);
    }
  });
}

/** 一块光面拼板的中性印色。实例提供底色，边缘的暗缝和高光随整块砖缩放。 */
export function getSmoothTileTexture(): THREE.CanvasTexture {
  return getOrCreateTexture('smooth_tile', 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#777777';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#bcbcbc';
    roundRectPath(ctx, 1.5, 1.5, w - 3, h - 3, 5);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    roundRectPath(ctx, 2, 2, w - 5, h - 5, 4);
    ctx.fill();
    ctx.fillStyle = '#f3f3f3';
    roundRectPath(ctx, 3.5, 3.5, w - 7, h - 7, 3);
    ctx.fill();
  });
}

/** 路牌上的樱花、北向箭头和神坛晶石，避免依赖本机字体。 */
export function getAltarSignTexture(): THREE.CanvasTexture {
  return getOrCreateTexture('altar_sign', 512, 192, (ctx, w, h) => {
    ctx.fillStyle = '#192b3d';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffc45a';
    ctx.lineWidth = 7;
    roundRectPath(ctx, 10, 10, w - 20, h - 20, 20);
    ctx.stroke();
    ctx.save();
    ctx.translate(105, 96);
    ctx.fillStyle = '#ffaabb';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(0, -33, 19, 29, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(Math.PI * 2 / 5);
    }
    ctx.restore();
    ctx.fillStyle = '#ffce61';
    ctx.beginPath();
    ctx.arc(105, 96, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(196, 96);
    ctx.lineTo(256, 40);
    ctx.lineTo(316, 96);
    ctx.moveTo(256, 48);
    ctx.lineTo(256, 154);
    ctx.lineWidth = 20;
    ctx.stroke();
    ctx.translate(405, 96);
    for (const side of [-1, 1]) {
      ctx.fillStyle = side < 0 ? '#fff9d9' : '#62dfec';
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(side * 44, 0);
      ctx.lineTo(0, 64);
      ctx.fill();
    }
  });
}

/** 远处街区沿用带圆钉的底板。 */
export function getLegoStudGroundTexture(
  key: string,
  baseHex: string,
  accentHex: string,
  repeatX = 12,
  repeatY = 12,
): THREE.CanvasTexture {
  return getOrCreateTexture(
    `ground_stud_${key}_${repeatX}_${repeatY}`,
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, w, h);

      const cols = 4;
      const cell = w / cols;

      // 砖块接缝与微弱斜角高光
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 3;
      for (let gx = 0; gx < cols; gx++) {
        for (let gy = 0; gy < cols; gy++) {
          const px = gx * cell;
          const py = gy * cell;
          if ((gx + gy) % 2 === 0) {
            ctx.fillStyle = accentHex;
            ctx.globalAlpha = 0.08;
            ctx.fillRect(px + 2, py + 2, cell - 4, cell - 4);
            ctx.globalAlpha = 1;
          }
          ctx.strokeRect(px, py, cell, cell);

          // 乐高圆钉阴影与高光
          const cx = px + cell * 0.5;
          const cy = py + cell * 0.5;
          const r = cell * 0.27;

          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.beginPath();
          ctx.arc(cx + 2, cy + 3, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = baseHex;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx - 1, cy - 1, r * 0.85, Math.PI * 0.9, Math.PI * 1.9);
          ctx.stroke();
        }
      }
    },
    { repeatX, repeatY },
  );
}

/**
 * 中式红瓦/木板/海浪等建筑装饰程序化贴图
 */
export function getLegoPatternTexture(
  kind: 'roof_red' | 'roof_jade' | 'wood_plank' | 'water_stud' | 'brick_wall',
  repeatX = 4,
  repeatY = 4,
): THREE.CanvasTexture {
  return getOrCreateTexture(
    `pattern_${kind}_${repeatX}_${repeatY}`,
    256,
    256,
    (ctx, w, h) => {
      if (kind === 'roof_red' || kind === 'roof_jade') {
        const main = kind === 'roof_red' ? '#b91c1c' : '#047857';
        const dark = kind === 'roof_red' ? '#7f1d1d' : '#064e3b';
        const light = kind === 'roof_red' ? '#ef4444' : '#10b981';
        ctx.fillStyle = main;
        ctx.fillRect(0, 0, w, h);
        const rows = 8;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          ctx.fillStyle = dark;
          ctx.fillRect(0, r * rh + rh - 5, w, 5);
          for (let x = 0; x < w; x += 32) {
            ctx.fillStyle = light;
            ctx.globalAlpha = 0.25;
            ctx.beginPath();
            ctx.arc(x + 16, r * rh + 12, 10, 0, Math.PI);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }
        return;
      }

      if (kind === 'wood_plank') {
        ctx.fillStyle = '#92400e';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 32) {
          ctx.fillStyle = y % 64 === 0 ? '#78350f' : '#a16207';
          ctx.fillRect(0, y + 2, w, 28);
          // 圆钉
          for (let x = 32; x < w; x += 64) {
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
            ctx.beginPath();
            ctx.arc(x, y + 16, 6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        return;
      }

      if (kind === 'water_stud') {
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 64) {
          for (let x = 0; x < w; x += 64) {
            ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
            ctx.beginPath();
            ctx.arc(x + 32, y + 32, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(224, 242, 254, 0.35)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x + 32, y + 32, 24, 0, Math.PI * 1.2);
            ctx.stroke();
          }
        }
        return;
      }

      // brick_wall
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(0, 0, w, h);
      const bh = 32;
      const bw = 64;
      ctx.strokeStyle = 'rgba(0,0,0,0.32)';
      ctx.lineWidth = 3;
      for (let row = 0; row < h / bh; row++) {
        const offset = (row % 2) * (bw / 2);
        for (let col = -1; col < w / bw + 1; col++) {
          ctx.strokeRect(col * bw + offset, row * bh, bw, bh);
        }
      }
    },
    { repeatX, repeatY },
  );
}
