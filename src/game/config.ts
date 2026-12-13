import type {
  BossConfig,
  CinematicSlotId,
  CinematicSlotMeta,
  CustomDifficultyConfig,
  DifficultyId,
  EnemyKind,
  FacilityConfig,
  GameSettings,
  MetaSaveData,
  MetaTalentConfig,
  ModConfig,
  ModId,
  NinjaConfig,
  NinjaId,
  SkillConfig,
  SkillId,
  SupportConfig,
  SupportId,
  SynergyConfig,
  SynergyId,
  UpgradeTalentId,
  ZoneInfo,
} from './types';

// ============================================================
// 世界尺寸与基础常数
// ============================================================

/** 地图总边长（-80 ~ +80） */
export const WORLD_SIZE = 160;
export const WORLD_HALF_SIZE = WORLD_SIZE / 2;

/** 视野缩放倍率范围常量（基准镜距 27m） */
export const MIN_CAMERA_ZOOM = 0.55;
export const MAX_CAMERA_ZOOM = 2.0;
export const DEFAULT_CAMERA_ZOOM = 1.0;

/** 技能最大栏位与召唤栏位限制 */
export const MAX_SKILL_SLOTS = 4;
export const SKILL_MAX_LEVEL = 5;

/** 10分钟Boss模式总时长（秒） */
export const BOSS_MODE_DURATION_SEC = 600;

/** 连击衰减时间（秒） */
export const COMBO_DECAY_SEC = 4.0;

/** 本地存档 Key */
export const SAVE_STORAGE_KEY = 'lego_ninjago_spinjitzu_surge_save_v1';

// ============================================================
// 5 位乐高忍者配置
// ============================================================

export const NINJAS: Record<NinjaId, NinjaConfig> = {
  kai: {
    id: 'kai',
    name: '凯 (Kai)',
    title: '烈焰火之忍者',
    element: 'fire',
    initialSkill: 'flame_slash',
    color: '#e63946',
    accentColor: '#ffb703',
    visorColor: '#1d1e22',
    weaponType: 'katana',
    baseHp: 120,
    baseSpeed: 7.4,
    baseDamage: 1.05,
    passiveName: '赤焰斗志',
    passiveDesc: '暴击率 +8%，火焰与连携爆伤提高 15%。',
    spinjitzuName: '烈焰旋风斩',
    spinjitzuDesc: '化作赤红火柱高速旋转，高频率切割并点燃周围全部敌人。',
  },
  jay: {
    id: 'jay',
    name: '杰 (Jay)',
    title: '疾电雷之忍者',
    element: 'lightning',
    initialSkill: 'thunder_shuriken',
    color: '#2563eb',
    accentColor: '#fde047',
    visorColor: '#0f172a',
    weaponType: 'nunchaku',
    baseHp: 105,
    baseSpeed: 8.1,
    baseDamage: 1.0,
    passiveName: '疾电身法',
    passiveDesc: '基础移速 +10%，瞬步冷却缩短 15%。',
    spinjitzuName: '雷霆暴走旋风',
    spinjitzuDesc: '释放高移速蓝电旋风，碰撞敌人触发连锁落雷与感电麻痹。',
  },
  zane: {
    id: 'zane',
    name: '赞 (Zane)',
    title: '极寒冰之忍者',
    element: 'ice',
    initialSkill: 'frost_shuriken',
    color: '#f1f5f9',
    accentColor: '#38bdf8',
    visorColor: '#0ea5e9',
    weaponType: 'shuriken',
    baseHp: 110,
    baseSpeed: 7.3,
    baseDamage: 1.0,
    passiveName: '钛合金核心',
    passiveDesc: '自带 35 点冰晶护盾，受冰冻敌人承受伤害提升 12%。',
    spinjitzuName: '极寒冰晶旋风',
    spinjitzuDesc: '掀起凛冬暴雪旋涡，大幅减速敌群并引发寒冰碎裂溅射。',
  },
  cole: {
    id: 'cole',
    name: '寇 (Cole)',
    title: '磐石土之忍者',
    element: 'earth',
    initialSkill: 'earth_hammer',
    color: '#27272a',
    accentColor: '#f59e0b',
    visorColor: '#f97316',
    weaponType: 'scythe',
    baseHp: 150,
    baseSpeed: 6.9,
    baseDamage: 1.12,
    passiveName: '大地体魄',
    passiveDesc: '初始生命 +30，重击击退效果与近战范围 +15%。',
    spinjitzuName: '碎岩震荡旋风',
    spinjitzuDesc: '厚重黑金土石旋涡，强力震飞敌群并间歇爆发范围地震波。',
  },
  lloyd: {
    id: 'lloyd',
    name: '劳埃德 (Lloyd)',
    title: '传奇绿色能量忍者',
    element: 'energy',
    initialSkill: 'green_orb',
    color: '#16a34a',
    accentColor: '#facc15',
    visorColor: '#14532d',
    weaponType: 'dao',
    baseHp: 125,
    baseSpeed: 7.6,
    baseDamage: 1.1,
    passiveName: '终极之子',
    passiveDesc: '全伤害 +10%，经验宝石吸取收益 +15%。',
    spinjitzuName: '黄金神龙旋风',
    spinjitzuDesc: '绿金能量龙卷环绕全身，高频轰击周围敌人并加速充能。',
  },
};

export const NINJA_LIST: NinjaConfig[] = [
  NINJAS.kai,
  NINJAS.jay,
  NINJAS.zane,
  NINJAS.cole,
  NINJAS.lloyd,
];

// ============================================================
// 8 种元素技能配置（含 Lv.5 黄金终阶）
// ============================================================

export const SKILLS: Record<SkillId, SkillConfig> = {
  flame_slash: {
    id: 'flame_slash',
    name: '烈焰斩',
    element: 'fire',
    color: '#ff5722',
    iconLabel: '炎',
    description: '向前方扇形挥出炙热火刃，命中敌人附带持续灼烧。',
    lv5Name: '阳炎双极斩 [黄金终阶]',
    lv5Description: '360° 双重黄金烈焰剑气横扫全周，灼烧伤害翻倍并触发火焰冲击波。',
    baseCooldown: 1.15,
    baseDamage: 26,
    range: 4.4,
    projectileCount: 1,
    tag: '近战扇形 · 灼烧',
  },
  thunder_shuriken: {
    id: 'thunder_shuriken',
    name: '雷电手里剑',
    element: 'lightning',
    color: '#3b82f6',
    iconLabel: '雷',
    description: '朝最近敌人投掷高速雷电飞镖，附带感电并在敌群间弹射。',
    lv5Name: '天雷连锁阵 [黄金终阶]',
    lv5Description: '齐射多枚穿透黄金雷镖，每次命中额外劈落连锁天雷。',
    baseCooldown: 0.95,
    baseDamage: 20,
    range: 13.5,
    projectileCount: 2,
    tag: '远程弹射 · 感电',
  },
  frost_shuriken: {
    id: 'frost_shuriken',
    name: '寒冰飞镖',
    element: 'ice',
    color: '#38bdf8',
    iconLabel: '冰',
    description: '发射散射寒冰星镖，命中降低敌人移速并触发寒霜标记。',
    lv5Name: '绝对零度星环 [黄金终阶]',
    lv5Description: '发射扇形黄金冰晶齐射，附带强力冰冻迟缓与碎冰范围溅射。',
    baseCooldown: 1.05,
    baseDamage: 19,
    range: 12.5,
    projectileCount: 3,
    tag: '散射控制 · 冰霜',
  },
  earth_hammer: {
    id: 'earth_hammer',
    name: '大地重锤',
    element: 'earth',
    color: '#d97706',
    iconLabel: '岩',
    description: '朝周围重砸引发范围地震波，击退敌群并造成高额钝击。',
    lv5Name: '崩山地震波 [黄金终阶]',
    lv5Description: '连续两段黄金震地冲击，范围扩大 45% 并震晕周围杂兵。',
    baseCooldown: 1.75,
    baseDamage: 36,
    range: 4.8,
    projectileCount: 1,
    tag: '范围重击 · 击退',
  },
  green_orb: {
    id: 'green_orb',
    name: '绿能灵球',
    element: 'energy',
    color: '#22c55e',
    iconLabel: '能',
    description: '生成环绕自身的绿能光球，自动穿透撞击附近敌群。',
    lv5Name: '神龙圣域卫星 [黄金终阶]',
    lv5Description: '5 颗高速旋转黄金能量灵球护体，接触即爆裂并发射追踪光矢。',
    baseCooldown: 1.4,
    baseDamage: 22,
    range: 5.5,
    projectileCount: 2,
    tag: '环绕护体 · 穿透',
  },
  cyclone_chain: {
    id: 'cyclone_chain',
    name: '旋风锁链',
    element: 'wind',
    color: '#10b981',
    iconLabel: '风',
    description: '挥舞高速疾风链刃清扫周围敌人，轻微牵引外围敌群。',
    lv5Name: '疾风龙卷涡流 [黄金终阶]',
    lv5Description: '形成超大范围黄金飓风刃环，将敌人向中心拉扯并高频切割。',
    baseCooldown: 1.35,
    baseDamage: 21,
    range: 5.4,
    projectileCount: 1,
    tag: '旋风聚怪 · 切割',
  },
  water_shield: {
    id: 'water_shield',
    name: '水流护盾',
    element: 'water',
    color: '#06b6d4',
    iconLabel: '水',
    description: '定期凝聚护盾值，护盾激活或刷新时爆发潮汐水波击退敌人。',
    lv5Name: '沧海潮汐壁垒 [黄金终阶]',
    lv5Description: '护盾上限与恢复翻倍，每次脉冲激起巨型黄金海浪震飞敌群。',
    baseCooldown: 3.0,
    baseDamage: 24,
    range: 5.0,
    projectileCount: 1,
    tag: '护盾回复 · 击退',
  },
  gold_kunai: {
    id: 'gold_kunai',
    name: '黄金苦无',
    element: 'gold',
    color: '#fbbf24',
    iconLabel: '金',
    description: '自动锁定高威胁目标射出高速苦无，拥有额外暴击倍率。',
    lv5Name: '大师神兵雨 [黄金终阶]',
    lv5Description: '高频连发 5 枚黄金苦无，暴击率 +25% 并穿透首位敌人。',
    baseCooldown: 0.72,
    baseDamage: 20,
    range: 14.5,
    projectileCount: 2,
    tag: '自动锁敌 · 高暴',
  },
};

export const SKILL_LIST: SkillConfig[] = Object.values(SKILLS);

// ============================================================
// 6 条即时元素连携配置
// ============================================================

export const SYNERGIES: Record<SynergyId, SynergyConfig> = {
  overload_blast: {
    id: 'overload_blast',
    name: '过载爆炎',
    elements: ['fire', 'lightning'],
    skillsHint: ['flame_slash', 'thunder_shuriken'],
    color: '#ff6b35',
    description: '火元素与雷元素在敌人身上交汇时，立刻引爆高能范围爆炎！',
    cooldown: 0.65,
    baseDamage: 56,
    radius: 4.5,
  },
  superconduct_storm: {
    id: 'superconduct_storm',
    name: '超导霜雷',
    elements: ['ice', 'lightning'],
    skillsHint: ['frost_shuriken', 'thunder_shuriken'],
    color: '#60a5fa',
    description: '冰霜与雷电共振释放超导雷暴，重创范围敌群并附加深度麻痹。',
    cooldown: 0.75,
    baseDamage: 50,
    radius: 5.0,
  },
  quake_pull: {
    id: 'quake_pull',
    name: '聚怪震地',
    elements: ['earth', 'wind'],
    skillsHint: ['earth_hammer', 'cyclone_chain'],
    color: '#eab308',
    description: '疾风将周围敌人拖拽聚拢，随即引发沉重碎岩震爆。',
    cooldown: 0.9,
    baseDamage: 62,
    radius: 5.4,
  },
  melt_steam: {
    id: 'melt_steam',
    name: '融化蒸汽波',
    elements: ['fire', 'ice'],
    skillsHint: ['flame_slash', 'frost_shuriken'],
    color: '#fb7185',
    description: '极寒与烈焰交锋瞬间触发 1.8 倍融化爆击并扩散灼热蒸汽环。',
    cooldown: 0.7,
    baseDamage: 60,
    radius: 4.6,
  },
  golden_barrage: {
    id: 'golden_barrage',
    name: '黄金齐射',
    elements: ['gold', 'energy'],
    skillsHint: ['gold_kunai', 'green_orb'],
    color: '#fde047',
    description: '黄金苦无与绿能灵球共鸣，爆发一轮自动追踪的神龙黄金弹幕。',
    cooldown: 0.85,
    baseDamage: 54,
    radius: 6.0,
  },
  tide_counter: {
    id: 'tide_counter',
    name: '蓄浪反击',
    elements: ['water', 'lightning'],
    skillsHint: ['water_shield', 'thunder_shuriken'],
    color: '#22d3ee',
    description: '水流护盾吸收电涌能量，受击或刷新时释放感电海啸震荡波。',
    cooldown: 0.8,
    baseDamage: 58,
    radius: 5.5,
  },
};

export const SYNERGY_LIST: SynergyConfig[] = Object.values(SYNERGIES);

// ============================================================
// 8 种秘卷改装配置
// ============================================================

export const MODS: Record<ModId, ModConfig> = {
  twin_echo: {
    id: 'twin_echo',
    name: '双生回响卷轴',
    color: '#a855f7',
    description: '所有武器技能冷却缩减 12%，每层额外提高触发频率。',
    maxStacks: 3,
  },
  magnet_amp: {
    id: 'magnet_amp',
    name: '聚宝磁力核心',
    color: '#38bdf8',
    description: '拾取经验块与 Studs 颗粒的磁吸半径扩大 40%。',
    maxStacks: 3,
  },
  wind_step: {
    id: 'wind_step',
    name: '神行疾风步',
    color: '#34d399',
    description: '移动速度 +10%，瞬步（Shift/Space）冷却缩减 20%。',
    maxStacks: 3,
  },
  crit_art: {
    id: 'crit_art',
    name: '黄金秘传剑意',
    color: '#facc15',
    description: '暴击率 +10%，暴击伤害额外 +20%。',
    maxStacks: 3,
  },
  elem_overload: {
    id: 'elem_overload',
    name: '元素共鸣核心',
    color: '#f97316',
    description: '全元素伤害 +12%，且元素连携爆发伤害提升 25%。',
    maxStacks: 3,
  },
  shield_regen: {
    id: 'shield_regen',
    name: '磐石护盾法阵',
    color: '#06b6d4',
    description: '护盾上限 +25，每秒自动恢复 2.5 点护盾。',
    maxStacks: 3,
  },
  spin_extend: {
    id: 'spin_extend',
    name: '旋风永动秘诀',
    color: '#ec4899',
    description: '旋风术持续时间 +1.2 秒，且击杀充能效率 +20%。',
    maxStacks: 3,
  },
  reroll_blessing: {
    id: 'reroll_blessing',
    name: '吴大师的赐福',
    color: '#eab308',
    description: '立刻获得 +2 次升级重随次数，并回复 35% 最大生命值。',
    maxStacks: 3,
  },
};

export const MOD_LIST: ModConfig[] = Object.values(MODS);

// ============================================================
// 5 种第 5 格强力召唤援护配置
// ============================================================

export const SUPPORTS: Record<SupportId, SupportConfig> = {
  gold_titan: {
    id: 'gold_titan',
    name: '黄金机械泰坦',
    subtitle: '第5格重装机甲援护',
    color: '#f59e0b',
    description: '定期空降黄金机甲踏地震荡，造成巨额范围伤害并吸引杂兵仇恨。',
    cooldown: 11,
    duration: 5.5,
  },
  element_dragon: {
    id: 'element_dragon',
    name: '四元素神龙',
    subtitle: '第5格空中巡航龙息',
    color: '#22c55e',
    description: '神龙绕场盘旋喷吐元素吐息，对沿途大群敌人施加多重元素状态。',
    cooldown: 9.5,
    duration: 5.0,
  },
  bounty_barrage: {
    id: 'bounty_barrage',
    name: '命运赏金号炮击',
    subtitle: '第5格浮空战舰轰炸',
    color: '#ef4444',
    description: '呼叫空艇覆盖轰炸玩家周围密集区域，留下高伤火焰弹坑。',
    cooldown: 10,
    duration: 3.5,
  },
  spinjitzu_turret: {
    id: 'spinjitzu_turret',
    name: '乐高旋转炮台',
    subtitle: '第5格自动火力矩阵',
    color: '#3b82f6',
    description: '在身侧部署积木旋转炮台，360° 高射速发射元素连射光弹。',
    cooldown: 8.5,
    duration: 6.0,
  },
  wu_lantern: {
    id: 'wu_lantern',
    name: '吴大师圣光灯笼',
    subtitle: '第5格守护与净化结界',
    color: '#fde047',
    description: '持续治疗与充能旋风术，并释放金色圣光脉冲震退周围敌群。',
    cooldown: 10,
    duration: 5.0,
  },
};

export const SUPPORT_LIST: SupportConfig[] = Object.values(SUPPORTS);

// ============================================================
// 6 个命名街区（无缝覆盖 -80..80，中心道场优先）
// ============================================================

export const ZONES: ZoneInfo[] = [
  {
    id: 'dojo_plaza',
    name: '旋风道场广场',
    subtitle: '安全起点 · 吴大师修道院',
    themeColor: '#f59e0b',
    groundColor: '#3f3b36',
    minX: -24,
    maxX: 24,
    minZ: -24,
    maxZ: 24,
    dangerLevel: 1,
    description: '红墙金瓦的忍者修行中心，可在此稳住阵脚并向四周街区推进。',
  },
  {
    id: 'sakura_alley',
    name: '樱花灯笼巷',
    subtitle: '北部街区 · 元素神坛所在',
    themeColor: '#f472b6',
    groundColor: '#312b38',
    minX: -80,
    maxX: 80,
    minZ: -80,
    maxZ: -24,
    dangerLevel: 2,
    description: '飘落樱瓣与赤红灯笼交织的古街，正北广场矗立着元素神坛。',
  },
  {
    id: 'forge_quarter',
    name: '凯氏铁匠坊',
    subtitle: '西部街区 · 炽热熔炉所在',
    themeColor: '#ef4444',
    groundColor: '#382926',
    minX: -80,
    maxX: -24,
    minZ: -24,
    maxZ: 24,
    dangerLevel: 3,
    description: '火花四溅的锻造工坊区，被腐化的铁匠熔炉等待忍者净化。',
  },
  {
    id: 'bell_courtyard',
    name: '翡翠钟楼台',
    subtitle: '东部街区 · 古钟守卫所在',
    themeColor: '#10b981',
    groundColor: '#253530',
    minX: 24,
    maxX: 80,
    minZ: -24,
    maxZ: 24,
    dangerLevel: 3,
    description: '青瓦碧树环绕的古刹高台，敲响翡翠古钟可召唤全队强力祝福。',
  },
  {
    id: 'noodle_market',
    name: '陈大师面馆街',
    subtitle: '西南街区 · 补给镖车起点',
    themeColor: '#fb923c',
    groundColor: '#3a3026',
    minX: -80,
    maxX: 0,
    minZ: 24,
    maxZ: 80,
    dangerLevel: 2,
    description: '热气腾腾的霓虹夜市，需要护送陈大师补给车安全返回道场南门。',
  },
  {
    id: 'ninjago_harbor',
    name: '幻影旧港湾',
    subtitle: '东南街区 · 港湾灯塔所在',
    themeColor: '#38bdf8',
    groundColor: '#22313f',
    minX: 0,
    maxX: 80,
    minZ: 24,
    maxZ: 80,
    dangerLevel: 4,
    description: '海风呼啸的木栈道旧港，点亮灯塔能指引命运赏金号展开火力支援。',
  },
];

// ============================================================
// 5 处地图设施事件配置（按 E 键触发）
// ============================================================

export const FACILITIES: FacilityConfig[] = [
  {
    id: 'fac_altar',
    type: 'altar_hold',
    name: '元素神坛净化',
    zoneId: 'sakura_alley',
    zoneName: '樱花灯笼巷',
    x: 0,
    z: -54,
    radius: 7.5,
    target: 12,
    duration: 12,
    rewardDesc: '完成立刻全员回血 + 召唤援护补给卡',
    color: '#f472b6',
  },
  {
    id: 'fac_cart',
    type: 'escort_cart',
    name: '面条补给车护送',
    zoneId: 'noodle_market',
    zoneName: '陈大师面馆街',
    x: -48,
    z: 54,
    radius: 7.0,
    target: 100,
    duration: 20,
    rewardDesc: '护送抵达道场南门，爆出大量 Studs 与经验块',
    color: '#fb923c',
  },
  {
    id: 'fac_forge',
    type: 'forge_purge',
    name: '铁匠熔炉净化',
    zoneId: 'forge_quarter',
    zoneName: '凯氏铁匠坊',
    x: -54,
    z: 2,
    radius: 8.0,
    target: 1,
    duration: 30,
    rewardDesc: '击破熔炉守卫精英，永久强化武器伤害并掉落金币雨',
    color: '#ef4444',
  },
  {
    id: 'fac_bell',
    type: 'bell_guardian',
    name: '翡翠古钟充能',
    zoneId: 'bell_courtyard',
    zoneName: '翡翠钟楼台',
    x: 54,
    z: 2,
    radius: 7.5,
    target: 10,
    duration: 10,
    rewardDesc: '古钟鸣响震晕全场敌人，并解锁/升级第5格援护',
    color: '#10b981',
  },
  {
    id: 'fac_beacon',
    type: 'harbor_beacon',
    name: '旧港灯塔点火',
    zoneId: 'ninjago_harbor',
    zoneName: '幻影旧港湾',
    x: 48,
    z: 54,
    radius: 7.5,
    target: 10,
    duration: 10,
    rewardDesc: '点亮灯塔触发全屏赏金炮击清场并获得大量 Studs',
    color: '#38bdf8',
  },
];

// ============================================================
// 3 位阶段 Boss 配置（10分钟闯关节点）
// ============================================================

export const BOSSES: Record<'boss_samukai' | 'boss_pythor' | 'boss_garmadon', BossConfig> = {
  boss_samukai: {
    kind: 'boss_samukai',
    name: '萨穆凯 (Samukai)',
    title: '血雷四臂战将',
    spawnTimeSec: 180,
    baseHp: 6200,
    speed: 5.4,
    damage: 32,
    radius: 1.65,
    color: '#e2e8f0',
    accentColor: '#ef4444',
    skillsDesc: '血雷跃空砸地 · 血雷图腾减伤阵 · 全屏血雷天罚(需闪避) · 猩红雷暴狂暴',
  },
  boss_pythor: {
    kind: 'boss_pythor',
    name: '派梭 (Pythor)',
    title: '阿纳康德莱毒王',
    spawnTimeSec: 360,
    baseHp: 13500,
    speed: 5.9,
    damage: 38,
    radius: 1.7,
    color: '#7c3aed',
    accentColor: '#a3e635',
    skillsDesc: '光学隐身突袭 · 蛇族毒牙祭坛 · 白化毒王蜕变 · 大吞噬者毒蚀震波(需闪避)',
  },
  boss_garmadon: {
    kind: 'boss_garmadon',
    name: '加满都魔王 (Lord Garmadon)',
    title: '四武器暗影霸主',
    spawnTimeSec: 600,
    baseHp: 26000,
    speed: 5.6,
    damage: 46,
    radius: 2.0,
    color: '#18181b',
    accentColor: '#a855f7',
    skillsDesc: '四大黄金武器共鸣 · 四元素暗影柱 · 鬼族真身觉醒 · 暗影毁灭新星(需闪避)',
  },
};

// ============================================================
// 难度倍率系数
// ============================================================

export interface ResolvedDifficultyModifiers {
  name: string;
  enemyHpMult: number;
  enemyDamageMult: number;
  enemySpeedMult: number;
  spawnRateMult: number;
  studsMult: number;
}

export const DEFAULT_CUSTOM_DIFFICULTY: CustomDifficultyConfig = {
  enemyHpMult: 1.0,
  enemyDamageMult: 1.0,
  enemySpeedMult: 1.0,
  spawnRateMult: 1.0,
};

export const DIFFICULTY_MODIFIERS: Record<DifficultyId, ResolvedDifficultyModifiers> = {
  standard: {
    name: '标准忍者',
    enemyHpMult: 1.0,
    enemyDamageMult: 1.0,
    enemySpeedMult: 1.0,
    spawnRateMult: 1.0,
    studsMult: 1.0,
  },
  hard: {
    name: '大师炼狱',
    enemyHpMult: 1.45,
    enemyDamageMult: 1.35,
    enemySpeedMult: 1.12,
    spawnRateMult: 1.25,
    studsMult: 1.5,
  },
  custom: {
    name: '自定义',
    enemyHpMult: 1.0,
    enemyDamageMult: 1.0,
    enemySpeedMult: 1.0,
    spawnRateMult: 1.0,
    studsMult: 1.0,
  },
};

/** 解析实际生效的难度倍率（含自定义档动态计算 Studs 收益） */
export function resolveDifficultyModifiers(
  id: DifficultyId,
  custom?: CustomDifficultyConfig,
): ResolvedDifficultyModifiers {
  if (id !== 'custom') {
    return DIFFICULTY_MODIFIERS[id];
  }
  const c = custom ?? DEFAULT_CUSTOM_DIFFICULTY;
  const hp = Math.max(0.5, Math.min(3.0, c.enemyHpMult));
  const dmg = Math.max(0.5, Math.min(3.0, c.enemyDamageMult));
  const spd = Math.max(0.7, Math.min(1.8, c.enemySpeedMult));
  const rate = Math.max(0.5, Math.min(2.5, c.spawnRateMult));
  const rawStuds = hp * 0.32 + dmg * 0.3 + spd * 0.16 + rate * 0.22;
  const studsMult = Math.max(0.5, Math.min(2.5, Number(rawStuds.toFixed(2))));

  return {
    name: '自定义',
    enemyHpMult: hp,
    enemyDamageMult: dmg,
    enemySpeedMult: spd,
    spawnRateMult: rate,
    studsMult,
  };
}

// ============================================================
// 局外 Studs 永久天赋（5 项）
// ============================================================

export const META_TALENTS: Record<UpgradeTalentId, MetaTalentConfig> = {
  hp: {
    id: 'hp',
    name: '铁骨体魄',
    description: '每级永久增加所有忍者初始最大生命值。',
    maxLevel: 8,
    baseCost: 60,
    costStep: 50,
    bonusPerLevel: 15,
    unit: 'HP',
  },
  attack: {
    id: 'attack',
    name: '黄金武器锻造',
    description: '每级永久提升全技能与连携伤害倍率。',
    maxLevel: 8,
    baseCost: 80,
    costStep: 65,
    bonusPerLevel: 6,
    unit: '%',
  },
  magnet: {
    id: 'magnet',
    name: '旋风引力场',
    description: '每级永久扩大经验方块与 Studs 拾取半径。',
    maxLevel: 6,
    baseCost: 50,
    costStep: 45,
    bonusPerLevel: 0.75,
    unit: 'm',
  },
  speed: {
    id: 'speed',
    name: '忍者疾行术',
    description: '每级永久提高基础移动速度。',
    maxLevel: 6,
    baseCost: 70,
    costStep: 55,
    bonusPerLevel: 4,
    unit: '%',
  },
  revive: {
    id: 'revive',
    name: '吴大师的不屈契约',
    description: '每级提供 1 次局内免费原地复活并震退周围敌人。',
    maxLevel: 2,
    baseCost: 300,
    costStep: 450,
    bonusPerLevel: 1,
    unit: '次',
  },
};

export const META_TALENT_LIST: MetaTalentConfig[] = Object.values(META_TALENTS);

// ============================================================
// 默认设置与初始存档
// ============================================================

export const ENEMY_DISPLAY_NAMES: Record<EnemyKind, string> = {
  skeleton: '骷髅战士',
  serpentine: '蛇怪游击兵',
  stone_charger: '石甲冲锋怪',
  bone_archer: '白骨弓箭手',
  shadow_elite: '暗影精英',
  treasure_goblin: '黄金盗宝骷髅',
  blood_totem: '血雷图腾',
  fang_altar: '蛇族毒牙祭坛',
  shadow_pillar: '暗影共鸣柱',
  boss_samukai: '萨穆凯 (Samukai)',
  boss_pythor: '派梭 (Pythor)',
  boss_garmadon: '加满都魔王 (Lord Garmadon)',
};

export const DEFAULT_SETTINGS: GameSettings = {
  sfxVolume: 0.7,
  bgmVolume: 0.45,
  showDamageNumbers: true,
  screenShake: true,
  cameraDistance: 1.0,
  quality: 'high',
  bloomEnabled: true,
  showTouchControls: 'auto',
  flowDirectorEnabled: true,
  cinematicsEnabled: true,
};

// ============================================================
// 13 个过场动画槽位元配置与摄影棚默认首尾帧机位
// ============================================================

export const CINEMATIC_SLOT_ORDER: CinematicSlotId[] = [
  'intro_kai',
  'intro_jay',
  'intro_zane',
  'intro_cole',
  'intro_lloyd',
  'boss_samukai',
  'boss_pythor',
  'boss_garmadon',
  'victory_kai',
  'victory_jay',
  'victory_zane',
  'victory_cole',
  'victory_lloyd',
];

export const ZONE_STUDIO_SPOTS: Record<string, { x: number; z: number }> = {
  dojo_plaza: { x: 0, z: 14 },
  sakura_alley: { x: 0, z: -43 },
  forge_quarter: { x: -45, z: 2 },
  bell_courtyard: { x: 45, z: 2 },
  noodle_market: { x: -38, z: 50 },
  ninjago_harbor: { x: 42, z: 46 },
};

function makeNinjaIntroMeta(
  ninjaId: NinjaId,
  zoneId: string,
  yawOffset = 0,
): CinematicSlotMeta {
  const cfg = NINJAS[ninjaId];
  const spot = ZONE_STUDIO_SPOTS[zoneId] ?? ZONE_STUDIO_SPOTS.dojo_plaza;
  return {
    slotId: `intro_${ninjaId}` as CinematicSlotId,
    kind: 'intro',
    label: `${cfg.name.split(' ')[0]} · 出场`,
    badge: '英雄登场 · SPINJITZU',
    title: cfg.name,
    subtitle: `${cfg.title} · ${cfg.spinjitzuName}`,
    accentColor: cfg.accentColor,
    ninjaId,
    defaultZoneId: zoneId,
    defaultPos: { ...spot },
    fallbackFile: 'intro_default',
    startPreset: {
      yaw: 0.52 + yawOffset,
      pitch: 0.14,
      distance: 9.2,
      heightOffset: 1.05,
      lateralOffset: -0.6,
      actorFacing: 0.18,
      pose: 'spinjitzu',
    },
    endPreset: {
      yaw: -0.22 + yawOffset,
      pitch: 0.18,
      distance: 4.9,
      heightOffset: 1.15,
      lateralOffset: 0.35,
      actorFacing: 0,
      pose: 'dash',
    },
  };
}

function makeNinjaVictoryMeta(
  ninjaId: NinjaId,
  zoneId: string,
): CinematicSlotMeta {
  const cfg = NINJAS[ninjaId];
  const spot = ZONE_STUDIO_SPOTS[zoneId] ?? ZONE_STUDIO_SPOTS.dojo_plaza;
  return {
    slotId: `victory_${ninjaId}` as CinematicSlotId,
    kind: 'victory',
    label: `${cfg.name.split(' ')[0]} · 胜利`,
    badge: '决战凯旋 · VICTORY',
    title: `${cfg.name} 守护幻影忍者城！`,
    subtitle: `${cfg.title} · 旋风电涌终极胜利`,
    accentColor: '#fbbf24',
    ninjaId,
    defaultZoneId: zoneId,
    defaultPos: { ...spot },
    fallbackFile: 'victory_default',
    startPreset: {
      yaw: -0.65,
      pitch: 0.16,
      distance: 5.4,
      heightOffset: 1.1,
      lateralOffset: 0.4,
      actorFacing: 0.1,
      pose: 'victory',
    },
    endPreset: {
      yaw: 0.15,
      pitch: 0.24,
      distance: 7.4,
      heightOffset: 1.45,
      lateralOffset: 0,
      actorFacing: 0,
      pose: 'victory',
    },
  };
}

export const CINEMATIC_SLOT_META: Record<CinematicSlotId, CinematicSlotMeta> = {
  intro_kai: makeNinjaIntroMeta('kai', 'forge_quarter', 0),
  intro_jay: makeNinjaIntroMeta('jay', 'noodle_market', 0.12),
  intro_zane: makeNinjaIntroMeta('zane', 'ninjago_harbor', -0.15),
  intro_cole: makeNinjaIntroMeta('cole', 'bell_courtyard', 0.1),
  intro_lloyd: makeNinjaIntroMeta('lloyd', 'dojo_plaza', 0),

  boss_samukai: {
    slotId: 'boss_samukai',
    kind: 'boss_intro',
    label: '萨穆凯 · Boss登场',
    badge: '警告 · 阶段霸主降临',
    title: BOSSES.boss_samukai.name,
    subtitle: `${BOSSES.boss_samukai.title} · ${BOSSES.boss_samukai.skillsDesc}`,
    accentColor: '#ef4444',
    bossKind: 'boss_samukai',
    defaultZoneId: 'forge_quarter',
    defaultPos: { ...ZONE_STUDIO_SPOTS.forge_quarter },
    startPreset: {
      yaw: 0.65,
      pitch: 0.08,
      distance: 8.6,
      heightOffset: 1.25,
      lateralOffset: 0.4,
      actorFacing: 0.2,
      pose: 'boss_roar',
    },
    endPreset: {
      yaw: -0.18,
      pitch: 0.05,
      distance: 5.4,
      heightOffset: 1.6,
      lateralOffset: 0,
      actorFacing: 0,
      pose: 'boss_roar',
    },
  },
  boss_pythor: {
    slotId: 'boss_pythor',
    kind: 'boss_intro',
    label: '派梭 · Boss登场',
    badge: '警告 · 蛇怪统帅突袭',
    title: BOSSES.boss_pythor.name,
    subtitle: `${BOSSES.boss_pythor.title} · ${BOSSES.boss_pythor.skillsDesc}`,
    accentColor: '#a855f7',
    bossKind: 'boss_pythor',
    defaultZoneId: 'sakura_alley',
    defaultPos: { ...ZONE_STUDIO_SPOTS.sakura_alley },
    startPreset: {
      yaw: -0.7,
      pitch: 0.1,
      distance: 8.8,
      heightOffset: 1.35,
      lateralOffset: -0.5,
      actorFacing: -0.25,
      pose: 'boss_roar',
    },
    endPreset: {
      yaw: 0.12,
      pitch: 0.06,
      distance: 5.5,
      heightOffset: 1.65,
      lateralOffset: 0,
      actorFacing: 0,
      pose: 'boss_roar',
    },
  },
  boss_garmadon: {
    slotId: 'boss_garmadon',
    kind: 'boss_intro',
    label: '加满都 · 终极Boss',
    badge: '终极决战 · 暗影四臂降临',
    title: BOSSES.boss_garmadon.name,
    subtitle: `${BOSSES.boss_garmadon.title} · ${BOSSES.boss_garmadon.skillsDesc}`,
    accentColor: '#c084fc',
    bossKind: 'boss_garmadon',
    defaultZoneId: 'dojo_plaza',
    defaultPos: { ...ZONE_STUDIO_SPOTS.dojo_plaza },
    startPreset: {
      yaw: 0.45,
      pitch: 0.04,
      distance: 9.8,
      heightOffset: 1.45,
      lateralOffset: 0,
      actorFacing: 0.1,
      pose: 'boss_roar',
    },
    endPreset: {
      yaw: 0.02,
      pitch: 0.03,
      distance: 5.9,
      heightOffset: 1.85,
      lateralOffset: 0,
      actorFacing: 0,
      pose: 'boss_roar',
    },
  },

  victory_kai: makeNinjaVictoryMeta('kai', 'dojo_plaza'),
  victory_jay: makeNinjaVictoryMeta('jay', 'dojo_plaza'),
  victory_zane: makeNinjaVictoryMeta('zane', 'ninjago_harbor'),
  victory_cole: makeNinjaVictoryMeta('cole', 'bell_courtyard'),
  victory_lloyd: makeNinjaVictoryMeta('lloyd', 'sakura_alley'),
};

export const DEFAULT_SAVE_DATA: MetaSaveData = {
  studs: 0,
  talents: {
    hp: 0,
    attack: 0,
    magnet: 0,
    speed: 0,
    revive: 0,
  },
  settings: { ...DEFAULT_SETTINGS },
  customDifficulty: { ...DEFAULT_CUSTOM_DIFFICULTY },
  records: {
    boss_10m: {
      bestTimeSec: 0,
      bestKills: 0,
      bestCombo: 0,
      clearedCount: 0,
    },
    endless: {
      bestTimeSec: 0,
      bestKills: 0,
      bestCombo: 0,
      clearedCount: 0,
    },
  },
};

/** 计算某项局外天赋升到下一级所需的 Studs 费用 */
export function getTalentUpgradeCost(id: UpgradeTalentId, currentLevel: number): number {
  const cfg = META_TALENTS[id];
  return cfg.baseCost + currentLevel * cfg.costStep;
}
