// ============================================================
// 本地存档管理器（Studs 局外天赋、双模式战绩、系统设置持久化）
// ============================================================

import {
  DEFAULT_CUSTOM_DIFFICULTY,
  DEFAULT_SAVE_DATA,
  DEFAULT_SETTINGS,
  MAX_CAMERA_ZOOM,
  META_TALENTS,
  MIN_CAMERA_ZOOM,
  SAVE_STORAGE_KEY,
  getTalentUpgradeCost,
} from './config';
import type {
  CustomDifficultyConfig,
  GameMode,
  GameSettings,
  MetaSaveData,
  ModeRecord,
  RunSummary,
  UpgradeTalentId,
} from './types';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function cloneDefaultSave(): MetaSaveData {
  return {
    studs: DEFAULT_SAVE_DATA.studs,
    talents: { ...DEFAULT_SAVE_DATA.talents },
    settings: { ...DEFAULT_SETTINGS },
    customDifficulty: { ...DEFAULT_CUSTOM_DIFFICULTY },
    records: {
      boss_10m: { ...DEFAULT_SAVE_DATA.records.boss_10m },
      endless: { ...DEFAULT_SAVE_DATA.records.endless },
    },
  };
}

export class StorageManager {
  private readonly storageKey: string;

  constructor(storageKey: string = SAVE_STORAGE_KEY) {
    this.storageKey = storageKey;
  }

  /** 读取并校验本地存档，缺失字段自动用默认值补全 */
  public load(): MetaSaveData {
    const base = cloneDefaultSave();
    if (typeof window === 'undefined' || !window.localStorage) {
      return base;
    }

    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw) return base;
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;

      const obj = parsed as Record<string, unknown>;

      if (typeof obj.studs === 'number' && Number.isFinite(obj.studs) && obj.studs >= 0) {
        base.studs = Math.floor(obj.studs);
      }

      if (obj.talents && typeof obj.talents === 'object') {
        const t = obj.talents as Record<string, unknown>;
        (Object.keys(base.talents) as UpgradeTalentId[]).forEach((id) => {
          const val = t[id];
          if (typeof val === 'number' && Number.isFinite(val)) {
            base.talents[id] = clamp(Math.floor(val), 0, META_TALENTS[id].maxLevel);
          }
        });
      }

      if (obj.settings && typeof obj.settings === 'object') {
        const s = obj.settings as Record<string, unknown>;
        base.settings = this.sanitizeSettings(s);
      }

      if (obj.customDifficulty && typeof obj.customDifficulty === 'object') {
        const c = obj.customDifficulty as Record<string, unknown>;
        base.customDifficulty = this.sanitizeCustomDifficulty(c);
      }

      if (obj.records && typeof obj.records === 'object') {
        const r = obj.records as Record<string, unknown>;
        (['boss_10m', 'endless'] as GameMode[]).forEach((mode) => {
          const mr = r[mode];
          if (mr && typeof mr === 'object') {
            base.records[mode] = this.sanitizeRecord(mr as Record<string, unknown>);
          }
        });
      }

      return base;
    } catch {
      return base;
    }
  }

  /** 持久化存档到 localStorage */
  public save(data: MetaSaveData): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch {
      // 忽略无痕模式或存储空间满异常
    }
  }

  /** 升级指定 Studs 天赋，返回更新后的存档并自动持久化 */
  public upgradeTalent(data: MetaSaveData, id: UpgradeTalentId): MetaSaveData {
    const cfg = META_TALENTS[id];
    const currentLv = data.talents[id] ?? 0;
    if (currentLv >= cfg.maxLevel) return data;

    const cost = getTalentUpgradeCost(id, currentLv);
    if (data.studs < cost) return data;

    const next: MetaSaveData = {
      ...data,
      studs: data.studs - cost,
      talents: {
        ...data.talents,
        [id]: currentLv + 1,
      },
    };
    this.save(next);
    return next;
  }

  /** 一键退还全部天赋消耗的 Studs 并重置天赋等级 */
  public refundAllTalents(data: MetaSaveData): MetaSaveData {
    let refunded = 0;
    const resetTalents: Record<UpgradeTalentId, number> = {
      hp: 0,
      attack: 0,
      magnet: 0,
      speed: 0,
      revive: 0,
    };

    (Object.keys(META_TALENTS) as UpgradeTalentId[]).forEach((id) => {
      const lv = clamp(data.talents[id] ?? 0, 0, META_TALENTS[id].maxLevel);
      for (let i = 0; i < lv; i++) {
        refunded += getTalentUpgradeCost(id, i);
      }
    });

    if (refunded === 0) return data;

    const next: MetaSaveData = {
      ...data,
      studs: data.studs + refunded,
      talents: resetTalents,
    };
    this.save(next);
    return next;
  }

  /** 结算本局战绩与 Studs 收益 */
  public recordRun(data: MetaSaveData, summary: RunSummary): MetaSaveData {
    const prev = data.records[summary.mode] ?? {
      bestTimeSec: 0,
      bestKills: 0,
      bestCombo: 0,
      clearedCount: 0,
    };

    const nextRecord: ModeRecord = {
      bestTimeSec: Math.max(prev.bestTimeSec, Math.floor(summary.elapsedSec)),
      bestKills: Math.max(prev.bestKills, summary.kills),
      bestCombo: Math.max(prev.bestCombo, summary.maxCombo),
      clearedCount: prev.clearedCount + (summary.victory ? 1 : 0),
    };

    const next: MetaSaveData = {
      ...data,
      studs: data.studs + Math.max(0, Math.floor(summary.studsEarned)),
      records: {
        ...data.records,
        [summary.mode]: nextRecord,
      },
    };
    this.save(next);
    return next;
  }

  /** 更新并保存系统设置 */
  public updateSettings(data: MetaSaveData, partial: Partial<GameSettings>): MetaSaveData {
    const quality = partial.quality ?? data.settings.quality ?? DEFAULT_SETTINGS.quality;
    const merged: GameSettings = {
      ...data.settings,
      ...partial,
      quality,
      bloomEnabled: partial.bloomEnabled ??
        (quality === data.settings.quality ? data.settings.bloomEnabled : undefined) ??
        (quality === 'high'),
      sfxVolume: clamp(partial.sfxVolume ?? data.settings.sfxVolume, 0, 1),
      bgmVolume: clamp(partial.bgmVolume ?? data.settings.bgmVolume, 0, 1),
      cameraDistance: clamp(
        partial.cameraDistance ?? data.settings.cameraDistance,
        MIN_CAMERA_ZOOM,
        MAX_CAMERA_ZOOM,
      ),
      flowDirectorEnabled:
        partial.flowDirectorEnabled ?? data.settings.flowDirectorEnabled ?? true,
      cinematicsEnabled:
        partial.cinematicsEnabled ?? data.settings.cinematicsEnabled ?? true,
    };
    const next: MetaSaveData = {
      ...data,
      settings: merged,
    };
    this.save(next);
    return next;
  }

  /** 更新并保存自定义难度滑块配置 */
  public updateCustomDifficulty(
    data: MetaSaveData,
    partial: Partial<CustomDifficultyConfig>,
  ): MetaSaveData {
    const prev = data.customDifficulty ?? DEFAULT_CUSTOM_DIFFICULTY;
    const merged: CustomDifficultyConfig = {
      enemyHpMult: Number(clamp(partial.enemyHpMult ?? prev.enemyHpMult, 0.5, 3.0).toFixed(2)),
      enemyDamageMult: Number(
        clamp(partial.enemyDamageMult ?? prev.enemyDamageMult, 0.5, 3.0).toFixed(2),
      ),
      enemySpeedMult: Number(
        clamp(partial.enemySpeedMult ?? prev.enemySpeedMult, 0.7, 1.8).toFixed(2),
      ),
      spawnRateMult: Number(
        clamp(partial.spawnRateMult ?? prev.spawnRateMult, 0.5, 2.5).toFixed(2),
      ),
    };
    const next: MetaSaveData = {
      ...data,
      customDifficulty: merged,
    };
    this.save(next);
    return next;
  }

  /** 恢复默认自定义难度配置 */
  public resetCustomDifficulty(data: MetaSaveData): MetaSaveData {
    const next: MetaSaveData = {
      ...data,
      customDifficulty: { ...DEFAULT_CUSTOM_DIFFICULTY },
    };
    this.save(next);
    return next;
  }

  private sanitizeSettings(raw: Record<string, unknown>): GameSettings {
    const def = DEFAULT_SETTINGS;
    const quality = raw.quality === 'low' || raw.quality === 'high' ? raw.quality : def.quality;
    const sfxVolume =
      typeof raw.sfxVolume === 'number' && Number.isFinite(raw.sfxVolume)
        ? clamp(raw.sfxVolume, 0, 1)
        : def.sfxVolume;
    const bgmVolume =
      typeof raw.bgmVolume === 'number' && Number.isFinite(raw.bgmVolume)
        ? clamp(raw.bgmVolume, 0, 1)
        : def.bgmVolume;
    const cameraDistance =
      typeof raw.cameraDistance === 'number' && Number.isFinite(raw.cameraDistance)
        ? clamp(raw.cameraDistance, MIN_CAMERA_ZOOM, MAX_CAMERA_ZOOM)
        : def.cameraDistance;

    return {
      sfxVolume,
      bgmVolume,
      showDamageNumbers:
        typeof raw.showDamageNumbers === 'boolean' ? raw.showDamageNumbers : def.showDamageNumbers,
      screenShake: typeof raw.screenShake === 'boolean' ? raw.screenShake : def.screenShake,
      cameraDistance,
      quality,
      bloomEnabled: typeof raw.bloomEnabled === 'boolean' ? raw.bloomEnabled : quality === 'high',
      showTouchControls:
        raw.showTouchControls === 'auto' ||
        raw.showTouchControls === 'on' ||
        raw.showTouchControls === 'off'
          ? raw.showTouchControls
          : def.showTouchControls,
      flowDirectorEnabled:
        typeof raw.flowDirectorEnabled === 'boolean'
          ? raw.flowDirectorEnabled
          : def.flowDirectorEnabled,
      cinematicsEnabled:
        typeof raw.cinematicsEnabled === 'boolean'
          ? raw.cinematicsEnabled
          : def.cinematicsEnabled,
    };
  }

  private sanitizeCustomDifficulty(raw: Record<string, unknown>): CustomDifficultyConfig {
    const def = DEFAULT_CUSTOM_DIFFICULTY;
    const num = (v: unknown, min: number, max: number, fallback: number): number =>
      typeof v === 'number' && Number.isFinite(v) ? Number(clamp(v, min, max).toFixed(2)) : fallback;
    return {
      enemyHpMult: num(raw.enemyHpMult, 0.5, 3.0, def.enemyHpMult),
      enemyDamageMult: num(raw.enemyDamageMult, 0.5, 3.0, def.enemyDamageMult),
      enemySpeedMult: num(raw.enemySpeedMult, 0.7, 1.8, def.enemySpeedMult),
      spawnRateMult: num(raw.spawnRateMult, 0.5, 2.5, def.spawnRateMult),
    };
  }

  private sanitizeRecord(raw: Record<string, unknown>): ModeRecord {
    const num = (v: unknown): number =>
      typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
    return {
      bestTimeSec: num(raw.bestTimeSec),
      bestKills: num(raw.bestKills),
      bestCombo: num(raw.bestCombo),
      clearedCount: num(raw.clearedCount),
    };
  }
}
