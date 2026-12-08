// ============================================================
// Tab 战术地图弹窗（Canvas 绘制 6 大街区、5 处设施、Boss 警戒与玩家朝向）
// ============================================================

import { BOSSES, FACILITIES, WORLD_HALF_SIZE, WORLD_SIZE, ZONES } from '../game/config';
import type { HudSnapshot } from '../game/types';

export interface TacticalMapCallbacks {
  onClose: () => void;
  onUiClick: () => void;
}

export class TacticalMapModal {
  private readonly backdrop: HTMLDivElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly legendEl: HTMLDivElement;
  private readonly callbacks: TacticalMapCallbacks;
  private visible = false;

  constructor(parent: HTMLElement, callbacks: TacticalMapCallbacks) {
    this.callbacks = callbacks;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'modal-backdrop hidden';
    this.backdrop.innerHTML = `
      <div class="lego-panel modal-box" style="width:min(880px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">🗺 旋风古镇与港湾 · 战术全图</h2>
          <button type="button" class="btn-lego" data-map-close>返回战斗 [Tab]</button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="tactical-map-layout">
            <canvas class="tactical-canvas" width="520" height="520"></canvas>
            <div data-map-legend style="display:flex;flex-direction:column;gap:8px;font-size:12px;"></div>
          </div>
        </div>
      </div>
    `;
    parent.appendChild(this.backdrop);

    const canvas = this.backdrop.querySelector<HTMLCanvasElement>('.tactical-canvas');
    if (!canvas) throw new Error('战术地图 Canvas 初始化失败');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('战术地图 2D 上下文获取失败');
    const legendEl = this.backdrop.querySelector<HTMLDivElement>('[data-map-legend]');
    if (!legendEl) throw new Error('战术地图图例容器缺失');

    this.canvas = canvas;
    this.ctx = ctx;
    this.legendEl = legendEl;

    this.backdrop.querySelector('[data-map-close]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.callbacks.onClose();
    });
  }

  public setVisible(visible: boolean): void {
    this.visible = visible;
    this.backdrop.classList.toggle('hidden', !visible);
  }

  public render(snapshot: HudSnapshot): void {
    if (!this.visible) return;
    this.drawCanvas(snapshot);
    this.renderLegend(snapshot);
  }

  public dispose(): void {
    this.backdrop.remove();
  }

  private worldToCanvas(wx: number, wz: number, size: number): { x: number; y: number } {
    const pad = 18;
    const inner = size - pad * 2;
    return {
      x: pad + ((wx + WORLD_HALF_SIZE) / WORLD_SIZE) * inner,
      y: pad + ((wz + WORLD_HALF_SIZE) / WORLD_SIZE) * inner,
    };
  }

  private drawCanvas(snapshot: HudSnapshot): void {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const pad = 18;
    const inner = w - pad * 2;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);

    // 1. 绘制 6 大街区区块（先外围后中心道场）
    const orderedZones = [...ZONES].sort((a, b) =>
      a.id === 'dojo_plaza' ? 1 : b.id === 'dojo_plaza' ? -1 : 0
    );

    for (const z of orderedZones) {
      const p1 = this.worldToCanvas(z.minX, z.minZ, w);
      const p2 = this.worldToCanvas(z.maxX, z.maxZ, w);
      const rw = p2.x - p1.x;
      const rh = p2.y - p1.y;

      ctx.fillStyle = z.groundColor;
      ctx.fillRect(p1.x, p1.y, rw, rh);

      ctx.strokeStyle = `${z.themeColor}88`;
      ctx.lineWidth = z.id === 'dojo_plaza' ? 2.5 : 1.5;
      ctx.strokeRect(p1.x, p1.y, rw, rh);

      // 街区标签
      ctx.fillStyle = z.themeColor;
      ctx.font = 'bold 12px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(z.name, p1.x + rw / 2, p1.y + (z.id === 'dojo_plaza' ? 20 : 18));
    }

    // 2. 绘制乐高网格辅助线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let g = -60; g <= 60; g += 20) {
      const p = this.worldToCanvas(g, g, w);
      ctx.beginPath();
      ctx.moveTo(p.x, pad);
      ctx.lineTo(p.x, pad + inner);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pad, p.y);
      ctx.lineTo(pad + inner, p.y);
      ctx.stroke();
    }

    // 中心道场建筑标识
    const center = this.worldToCanvas(0, 0, w);
    ctx.fillStyle = 'rgba(220, 38, 38, 0.38)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.fillRect(center.x - 24, center.y - 20, 48, 40);
    ctx.strokeRect(center.x - 24, center.y - 20, 48, 40);
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('修道院', center.x, center.y + 4);

    // 3. 绘制 5 处设施事件状态图标
    for (const fac of snapshot.facilities) {
      const cfg = FACILITIES.find((c) => c.id === fac.id);
      const color = cfg?.color ?? '#fbbf24';
      const fx = fac.type === 'escort_cart' && fac.cartX !== undefined ? fac.cartX : fac.x;
      const fz = fac.type === 'escort_cart' && fac.cartZ !== undefined ? fac.cartZ : fac.z;
      const pos = this.worldToCanvas(fx, fz, w);

      // 外圈范围指示
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 13, 0, Math.PI * 2);
      if (fac.state === 'completed') {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
        ctx.strokeStyle = '#34d399';
      } else if (fac.state === 'active') {
        ctx.fillStyle = `${color}44`;
        ctx.strokeStyle = '#fde047';
      } else {
        ctx.fillStyle = `${color}28`;
        ctx.strokeStyle = color;
      }
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // 图标文字
      ctx.fillStyle = fac.state === 'completed' ? '#6ee7b7' : '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fac.state === 'completed' ? '✓' : fac.state === 'active' ? '⚡' : 'E', pos.x, pos.y + 4);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '10px sans-serif';
      ctx.fillText(fac.name, pos.x, pos.y + 24);
    }

    // 4. 若当前有 Boss，绘制显眼 Boss 红色警戒标记（中心附近或当前区提示）
    if (snapshot.boss) {
      const bPos = this.worldToCanvas(0, -14, w);
      ctx.save();
      ctx.beginPath();
      ctx.arc(bPos.x, bPos.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
      ctx.fill();
      ctx.strokeStyle = '#fecaca';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BOSS', bPos.x, bPos.y - 16);
      ctx.restore();
    }

    // 5. 绘制玩家当前位置与朝向箭头
    const pPos = this.worldToCanvas(snapshot.player.x, snapshot.player.z, w);
    ctx.save();
    ctx.translate(pPos.x, pPos.y);
    // facing 约定：atan2(vx, vz) 或场景旋转角，这里按 (sin(f), cos(f)) 或通用指向箭头
    ctx.rotate(-snapshot.player.facing);
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.lineTo(8, -8);
    ctx.lineTo(0, -4);
    ctx.lineTo(-8, -8);
    ctx.closePath();
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // 方向标注（北/南/西/东）
    ctx.fillStyle = 'rgba(226, 232, 240, 0.7)';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('北 · 樱花灯笼巷', w / 2, 13);
    ctx.fillText('南 · 面馆街 / 旧港湾', w / 2, h - 5);
  }

  private renderLegend(snapshot: HudSnapshot): void {
    const bossNote = snapshot.boss
      ? `
        <div class="build-block" style="border-color:rgba(239,68,68,0.65);background:rgba(127,29,29,0.28);">
          <div style="font-weight:900;color:#fca5a5;">⚠ 活跃 Boss：${snapshot.boss.name}</div>
          <div style="font-size:11px;color:#fecaca;margin-top:2px;">
            剩余血量 ${Math.ceil(snapshot.boss.hp).toLocaleString()} / ${Math.ceil(snapshot.boss.maxHp).toLocaleString()}
          </div>
        </div>
      `
      : snapshot.mode === 'boss_10m'
      ? `
        <div class="build-block">
          <div style="font-weight:800;color:#fde68a;">Boss 登场时间轴</div>
          <div style="font-size:11px;color:var(--text-dim);margin-top:4px;line-height:1.5;">
            03:00 ${BOSSES.boss_samukai.name}<br/>
            06:00 ${BOSSES.boss_pythor.name}<br/>
            10:00 ${BOSSES.boss_garmadon.name}
          </div>
        </div>
      `
      : '';

    this.legendEl.innerHTML = `
      <div class="build-block">
        <div class="build-block-title">当前所在街区</div>
        <div style="font-weight:900;color:${snapshot.zone.themeColor};">${snapshot.zone.name}</div>
        <div style="font-size:11px;color:var(--text-dim);margin-top:2px;">${snapshot.zone.description}</div>
        <div style="font-size:11px;color:#fde047;margin-top:4px;">
          图例：🟡 忍者位置与朝向 · 🟢 已完成 · ⚡ 进行中 · ⭕ 未激活
        </div>
      </div>

      ${bossNote}

      <div class="build-block">
        <div class="build-block-title">5 处 E 键机关任务状态</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${snapshot.facilities
            .map((f) => {
              const cfg = FACILITIES.find((c) => c.id === f.id);
              const statusLabel =
                f.state === 'completed'
                  ? '<span style="color:#34d399;font-weight:800;">已完成</span>'
                  : f.state === 'active'
                  ? `<span style="color:#fde047;font-weight:800;">进行中 ${Math.round(
                      (f.progress / Math.max(1, f.target)) * 100
                    )}%</span>`
                  : '<span style="color:#cbd5e1;">待探索 (按 E)</span>';
              return `
                <div style="padding:6px 8px;border-radius:8px;background:rgba(30,41,59,0.65);border-left:3px solid ${
                  cfg?.color ?? '#fbbf24'
                };">
                  <div style="display:flex;justify-content:space-between;font-weight:800;">
                    <span>${f.name}</span>
                    ${statusLabel}
                  </div>
                  <div style="font-size:10px;color:var(--text-dim);margin-top:2px;">${f.zoneName} · ${
                cfg?.rewardDesc ?? ''
              }</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }
}
