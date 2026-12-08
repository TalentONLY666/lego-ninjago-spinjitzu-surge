// ============================================================
// 操作与机制教学手册弹窗（4 个标签页，主菜单与暂停界面均可随时打开）
// ============================================================

import {
  BOSSES,
  FACILITIES,
  SKILL_LIST,
  SKILLS,
  SUPPORT_LIST,
  SYNERGY_LIST,
} from '../game/config';

export interface ManualCallbacks {
  onClose?: () => void;
  onUiClick: () => void;
}

const MANUAL_TABS = [
  '① 键鼠与触屏操作',
  '② 8大忍术与6条连携',
  '③ E键设施与第5格援护',
  '④ 双模式与Boss攻略',
] as const;

export class ManualModal {
  private readonly backdrop: HTMLDivElement;
  private readonly tabsEl: HTMLDivElement;
  private readonly contentEl: HTMLDivElement;
  private readonly callbacks: ManualCallbacks;
  private activeTab = 0;

  constructor(parent: HTMLElement, callbacks: ManualCallbacks) {
    this.callbacks = callbacks;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'modal-backdrop hidden';
    this.backdrop.style.zIndex = '55';
    this.backdrop.innerHTML = `
      <div class="lego-panel modal-box" style="width:min(920px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">📖 幻影忍者战术教学手册</h2>
          <button type="button" class="btn-lego" data-manual-close>关闭手册</button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="manual-tabs" data-manual-tabs></div>
          <div data-manual-content></div>
        </div>
      </div>
    `;
    parent.appendChild(this.backdrop);

    const tabsEl = this.backdrop.querySelector<HTMLDivElement>('[data-manual-tabs]');
    const contentEl = this.backdrop.querySelector<HTMLDivElement>('[data-manual-content]');
    if (!tabsEl || !contentEl) throw new Error('教学手册容器缺失');
    this.tabsEl = tabsEl;
    this.contentEl = contentEl;

    this.backdrop.querySelector('[data-manual-close]')?.addEventListener('click', () => {
      this.callbacks.onUiClick();
      this.close();
    });

    this.renderTabs();
    this.renderContent();
  }

  public open(tabIndex = 0): void {
    this.activeTab = Math.max(0, Math.min(MANUAL_TABS.length - 1, tabIndex));
    this.renderTabs();
    this.renderContent();
    this.backdrop.classList.remove('hidden');
  }

  public close(): void {
    this.backdrop.classList.add('hidden');
    this.callbacks.onClose?.();
  }

  public isOpen(): boolean {
    return !this.backdrop.classList.contains('hidden');
  }

  public dispose(): void {
    this.backdrop.remove();
  }

  private renderTabs(): void {
    this.tabsEl.innerHTML = MANUAL_TABS.map(
      (label, idx) => `
        <button
          type="button"
          class="manual-tab-btn ${idx === this.activeTab ? 'is-active' : ''}"
          data-tab-idx="${idx}"
        >
          ${label}
        </button>
      `
    ).join('');

    this.tabsEl.querySelectorAll<HTMLElement>('[data-tab-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.tabIdx);
        if (!Number.isNaN(idx) && idx !== this.activeTab) {
          this.callbacks.onUiClick();
          this.activeTab = idx;
          this.renderTabs();
          this.renderContent();
        }
      });
    });
  }

  private renderContent(): void {
    switch (this.activeTab) {
      case 0:
        this.contentEl.innerHTML = this.buildControlsHtml();
        break;
      case 1:
        this.contentEl.innerHTML = this.buildSkillsSynergiesHtml();
        break;
      case 2:
        this.contentEl.innerHTML = this.buildFacilitiesSupportHtml();
        break;
      case 3:
        this.contentEl.innerHTML = this.buildModesBossesHtml();
        break;
      default:
        break;
    }
  }

  private buildControlsHtml(): string {
    return `
      <div class="manual-grid">
        <div class="manual-card">
          <div style="font-weight:900;color:#fde68a;margin-bottom:6px;">⌨ 桌面端键鼠操控</div>
          <div><b>W / A / S / D</b> 或 <b>方向键</b>：八向移动（走位躲避与聚怪）</div>
          <div><b>Space</b> 或 <b>Shift</b>：忍者瞬步闪避（短时间无敌穿过敌群）</div>
          <div><b>Q 键</b>：能量蓄满后激活「幻影旋转术」，高速旋转清场</div>
          <div><b>E 键</b>：靠近地图发光设施圆环时，激活机关任务</div>
          <div><b>Tab 键</b>：随时切换「旋风古镇与港湾」战术全图</div>
          <div><b>Esc / P 键</b>：暂停战斗，查看完整构筑与连携伤害统计</div>
          <div><b>1 / 2 / 3</b> 与 <b>R 键</b>：升级选卡快捷选择，R 键消耗次数重抽</div>
          <div><b>鼠标滚轮 / + / - / 0</b>：自由缩放视野远近（55% ~ 200%，按 0 复位）</div>
          <div><b>右上实时小地图</b>：查看街区、敌人红点与设施位置，点击可放大战术全图</div>
        </div>
        <div class="manual-card">
          <div style="font-weight:900;color:#38bdf8;margin-bottom:6px;">📱 移动端触屏操控</div>
          <div><b>左下角虚拟摇杆</b>：高灵敏度多指触控方向，支持边走位边放技能</div>
          <div><b>双指捏合缩放</b>：在屏幕上双指张合可直接拉近或拉远战场视野</div>
          <div><b>右下角「旋」大按键</b>：能量蓄满发光时点击释放幻影旋转术</div>
          <div><b>右下角「⚡ 瞬步」</b>：触发闪避翻滚脱离包围圈</div>
          <div><b>右下角「E 互动」</b>：靠近街区机关时高亮提示，点击立刻启动</div>
          <div><b>右上辅助键「图 / 停」</b>：一键打开战术全图或暂停统计界面</div>
          <div style="margin-top:6px;color:#fde047;">提示：可在「系统设置」中手动开启/关闭虚拟摇杆，或保持「自动检测」。</div>
        </div>
      </div>
    `;
  }

  private buildSkillsSynergiesHtml(): string {
    const skillsHtml = SKILL_LIST.map(
      (s) => `
        <div class="manual-card" style="border-left:3px solid ${s.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${s.color};">${s.iconLabel} · ${s.name}</span>
            <span style="font-size:11px;color:var(--text-dim);">${s.tag}</span>
          </div>
          <div style="margin-top:4px;">${s.description}</div>
          <div style="margin-top:5px;color:#fde047;font-size:11px;">
            ★ Lv.5 黄金终阶 · ${s.lv5Name}：${s.lv5Description}
          </div>
        </div>
      `
    ).join('');

    const synHtml = SYNERGY_LIST.map((syn) => {
      const s1 = SKILLS[syn.skillsHint[0]];
      const s2 = SKILLS[syn.skillsHint[1]];
      return `
        <div class="manual-card" style="border-left:3px solid ${syn.color};">
          <div style="font-weight:900;color:${syn.color};">⚡ ${syn.name}</div>
          <div style="font-size:11px;color:#fde68a;margin:3px 0;">
            推荐组合：<b>${s1.name}</b> + <b>${s2.name}</b>
          </div>
          <div>${syn.description}</div>
        </div>
      `;
    }).join('');

    return `
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">6 条双元素即时连携（同时持有对应双元素忍术即自动触发）</div>
      <div class="manual-grid" style="margin-bottom:14px;">${synHtml}</div>
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">8 种自动元素忍术（最多装备 4 个，升至 Lv.5 觉醒黄金终阶）</div>
      <div class="manual-grid">${skillsHtml}</div>
    `;
  }

  private buildFacilitiesSupportHtml(): string {
    const facHtml = FACILITIES.map(
      (f) => `
        <div class="manual-card" style="border-left:3px solid ${f.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${f.color};">${f.name}</span>
            <span style="font-size:11px;color:#fde68a;">${f.zoneName}</span>
          </div>
          <div style="margin-top:4px;">${f.rewardDesc}</div>
        </div>
      `
    ).join('');

    const supHtml = SUPPORT_LIST.map(
      (sup) => `
        <div class="manual-card" style="border-left:3px solid ${sup.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${sup.color};">${sup.name}</span>
            <span style="font-size:11px;color:var(--text-dim);">冷却 ${sup.cooldown}s · 持续 ${sup.duration}s</span>
          </div>
          <div style="margin-top:4px;">${sup.description}</div>
        </div>
      `
    ).join('');

    return `
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">5 处街区 E 键设施事件（右下角箭头实时指路）</div>
      <div class="manual-grid" style="margin-bottom:14px;">${facHtml}</div>
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">第 5 格强力召唤援护（完成设施后三选一获取）</div>
      <div class="manual-grid">${supHtml}</div>
    `;
  }

  private buildModesBossesHtml(): string {
    const bossCards = Object.values(BOSSES)
      .map((b) => {
        const min = Math.floor(b.spawnTimeSec / 60);
        const sec = String(b.spawnTimeSec % 60).padStart(2, '0');
        return `
          <div class="manual-card" style="border-left:3px solid ${b.accentColor};">
            <div style="display:flex;justify-content:space-between;font-weight:900;">
              <span style="color:${b.accentColor};">${b.name} · ${b.title}</span>
              <span style="color:#fde047;">${min}:${sec} 降临</span>
            </div>
            <div style="margin-top:5px;">技能威胁：${b.skillsDesc}</div>
            <div style="margin-top:4px;color:#94a3b8;">基础生命 ${b.baseHp.toLocaleString()} · 移动速度 ${b.speed}</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="manual-grid" style="margin-bottom:14px;">
        <div class="manual-card" style="border-left:3px solid #fbbf24;">
          <div style="font-weight:900;color:#fbbf24;margin-bottom:4px;">⚔ 10 分钟多 Boss 决战</div>
          <div>3:00 迎战萨穆凯、6:00 迎战蛇怪派梭、10:00 迎来最终暗影四臂加满都！击败加满都即可通关并收获丰厚 Studs。</div>
        </div>
        <div class="manual-card" style="border-left:3px solid #38bdf8;">
          <div style="font-weight:900;color:#38bdf8;margin-bottom:4px;">∞ 独立无尽刷怪</div>
          <div>无时间上限，敌潮随时间呈波次暴涨并定期刷新精英与 Boss 变体，尽情凑齐黄金终阶与多条元素连携冲击极限高分！</div>
        </div>
      </div>
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">三大反派 Boss 档案与应对建议（注意地面红线与红圈预警，善用 Space 瞬步）</div>
      <div class="manual-grid">${bossCards}</div>
    `;
  }
}
