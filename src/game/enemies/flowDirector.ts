// ============================================================
// 温和心流导演 AI（延迟动态调怪潮 + 升级12s爽窗 + 高压疲劳防退坑）
// ============================================================

export interface FlowDirectorOutput {
  spawnRateFactor: number;
  enemySpeedFactor: number;
  isFatigueBreather: boolean;
  currentDps: number;
  peakDps: number;
}

/**
 * 温和心流导演：
 * - 采样近 5 秒实时 DPS 与 10 秒受击压力，仅在 0.8x~1.35x 软区间平滑调节出怪速率，
 *   绝不无限抬高单怪血量，确保天胡流派依然爽快秒怪。
 * - 每次升级/连携/取得援护后锁定 12 秒“延迟追赶爽窗”，让玩家先爽一波再缓慢跟进。
 * - 若 10 秒内连续受击 ≥ 3 次或残血（≤35%），自动触发 8 秒减压喘息窗口。
 */
export class FlowDirector {
  private enabled = true;

  // 按 0.5s 一桶的 5 秒伤害滑动窗口（10 桶）
  private readonly bucketSizeSec = 0.5;
  private readonly bucketCount = 10;
  private buckets: number[] = new Array<number>(10).fill(0);
  private bucketIdx = 0;
  private bucketTimer = 0;

  private hitTimestamps: number[] = [];
  private elapsedSec = 0;
  private graceTimer = 0;
  private fatigueBreatherTimer = 0;
  private fatigueCooldown = 0;

  private currentSpawnFactor = 1.0;
  private currentSpeedFactor = 1.0;
  private currentDps = 0;
  private peakDps = 0;
  private recentKills = 0;
  private killWindowTimer = 0;

  public reset(enabled: boolean): void {
    this.enabled = enabled;
    this.buckets.fill(0);
    this.bucketIdx = 0;
    this.bucketTimer = 0;
    this.hitTimestamps = [];
    this.elapsedSec = 0;
    this.graceTimer = 10;
    this.fatigueBreatherTimer = 0;
    this.fatigueCooldown = 0;
    this.currentSpawnFactor = 1.0;
    this.currentSpeedFactor = 1.0;
    this.currentDps = 0;
    this.peakDps = 0;
    this.recentKills = 0;
    this.killWindowTimer = 0;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public recordDamage(amount: number): void {
    if (amount <= 0) return;
    this.buckets[this.bucketIdx] += amount;
  }

  public recordKill(): void {
    this.recentKills += 1;
  }

  public recordPlayerHit(hpRatio: number): void {
    this.hitTimestamps.push(this.elapsedSec);
    // 只保留近 10 秒受击记录
    const cutoff = this.elapsedSec - 10;
    while (this.hitTimestamps.length > 0 && this.hitTimestamps[0] < cutoff) {
      this.hitTimestamps.shift();
    }

    if (
      this.enabled &&
      this.fatigueCooldown <= 0 &&
      (this.hitTimestamps.length >= 3 || hpRatio <= 0.35)
    ) {
      this.fatigueBreatherTimer = 8.0;
      this.fatigueCooldown = 24.0;
    }
  }

  /** 每次升级、获得援护或觉醒连携后锁定 12 秒“爽窗”，防止怪物立刻跟涨抹平正反馈 */
  public notifyPowerSpike(durationSec = 12): void {
    this.graceTimer = Math.max(this.graceTimer, durationSec);
  }

  public update(dt: number, playerHpRatio: number): FlowDirectorOutput {
    this.elapsedSec += dt;

    // 滑动更新 5 秒 DPS 桶
    this.bucketTimer += dt;
    while (this.bucketTimer >= this.bucketSizeSec) {
      this.bucketTimer -= this.bucketSizeSec;
      this.bucketIdx = (this.bucketIdx + 1) % this.bucketCount;
      this.buckets[this.bucketIdx] = 0;
    }

    let sum5s = 0;
    for (let i = 0; i < this.bucketCount; i++) {
      sum5s += this.buckets[i];
    }
    this.currentDps = sum5s / (this.bucketSizeSec * this.bucketCount);
    if (this.currentDps > this.peakDps) {
      this.peakDps = this.currentDps;
    }

    // 每 5 秒衰减近况击杀计数
    this.killWindowTimer += dt;
    if (this.killWindowTimer >= 5.0) {
      this.killWindowTimer -= 5.0;
      this.recentKills = Math.floor(this.recentKills * 0.35);
    }

    if (this.graceTimer > 0) {
      this.graceTimer = Math.max(0, this.graceTimer - dt);
    }
    if (this.fatigueBreatherTimer > 0) {
      this.fatigueBreatherTimer = Math.max(0, this.fatigueBreatherTimer - dt);
    }
    if (this.fatigueCooldown > 0) {
      this.fatigueCooldown = Math.max(0, this.fatigueCooldown - dt);
    }

    if (!this.enabled) {
      this.currentSpawnFactor = 1.0;
      this.currentSpeedFactor = 1.0;
      return {
        spawnRateFactor: 1.0,
        enemySpeedFactor: 1.0,
        isFatigueBreather: false,
        currentDps: Math.round(this.currentDps),
        peakDps: Math.round(this.peakDps),
      };
    }

    let targetSpawn = 1.0;
    let targetSpeed = 1.0;
    const isFatigueBreather = this.fatigueBreatherTimer > 0;

    if (isFatigueBreather) {
      targetSpawn = 0.8;
      targetSpeed = 0.86;
    } else {
      // 随时间温和提升预期基准 DPS，衡量当前是“割草轻松期”还是“吃力期”
      const expectedDps = 48 + this.elapsedSec * 1.15;
      const dpsRatio = this.currentDps / Math.max(30, expectedDps);

      if (dpsRatio > 1.25 || this.recentKills >= 14) {
        // 爽局割草：适当增加怪量喂饱玩家（0.8~1.35x 软上限）
        targetSpawn = Math.min(1.35, 1.0 + (dpsRatio - 1.15) * 0.28);
        targetSpeed = 1.04;
      } else if (dpsRatio < 0.72 && playerHpRatio < 0.75) {
        // 稍吃力时轻微缓压
        targetSpawn = Math.max(0.8, 1.0 - (0.78 - dpsRatio) * 0.32);
        targetSpeed = 0.94;
      }

      // 升级 12 秒“延迟追赶爽窗”内绝不压迫提速/加密
      if (this.graceTimer > 0) {
        targetSpawn = Math.min(targetSpawn, 1.0);
        targetSpeed = Math.min(targetSpeed, 1.0);
      }
    }

    const lerp = Math.min(1, dt * 1.8);
    this.currentSpawnFactor += (targetSpawn - this.currentSpawnFactor) * lerp;
    this.currentSpeedFactor += (targetSpeed - this.currentSpeedFactor) * lerp;

    return {
      spawnRateFactor: Number(this.currentSpawnFactor.toFixed(3)),
      enemySpeedFactor: Number(this.currentSpeedFactor.toFixed(3)),
      isFatigueBreather,
      currentDps: Math.round(this.currentDps),
      peakDps: Math.round(this.peakDps),
    };
  }

  public getPeakDps(): number {
    return Math.round(this.peakDps);
  }
}
