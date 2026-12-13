// ============================================================
// Web Audio API 程序化乐高音效与东方五声音阶 BGM 引擎
// ============================================================

import type { GameSettings } from '../types';

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

/** 东方五声音阶频率表（C 大调五声：宫C 商D 角E 徵G 羽A） */
const PENTATONIC_SCALE = {
  C3: 130.81,
  G3: 196.0,
  A3: 220.0,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  G4: 392.0,
  A4: 440.0,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  G5: 783.99,
  A5: 880.0,
  C6: 1046.5,
} as const;

/** 32 步东方五声音阶古风战斗主旋律（0 表示休止） */
const BGM_MELODY: readonly number[] = [
  PENTATONIC_SCALE.E5,
  0,
  PENTATONIC_SCALE.G5,
  PENTATONIC_SCALE.E5,
  PENTATONIC_SCALE.D5,
  PENTATONIC_SCALE.C5,
  PENTATONIC_SCALE.D5,
  0,
  PENTATONIC_SCALE.A4,
  PENTATONIC_SCALE.C5,
  PENTATONIC_SCALE.D5,
  PENTATONIC_SCALE.E5,
  PENTATONIC_SCALE.G5,
  0,
  PENTATONIC_SCALE.E5,
  PENTATONIC_SCALE.D5,

  PENTATONIC_SCALE.C5,
  PENTATONIC_SCALE.D5,
  PENTATONIC_SCALE.E5,
  PENTATONIC_SCALE.G5,
  PENTATONIC_SCALE.A5,
  0,
  PENTATONIC_SCALE.G5,
  PENTATONIC_SCALE.E5,
  PENTATONIC_SCALE.D5,
  PENTATONIC_SCALE.E5,
  PENTATONIC_SCALE.C5,
  PENTATONIC_SCALE.A4,
  PENTATONIC_SCALE.G4,
  0,
  PENTATONIC_SCALE.A4,
  PENTATONIC_SCALE.C5,
];

/** 32 步低声部五声衬底（每 4 步一换） */
const BGM_BASS: readonly number[] = [
  PENTATONIC_SCALE.C3,
  0,
  0,
  0,
  PENTATONIC_SCALE.G3,
  0,
  0,
  0,
  PENTATONIC_SCALE.A3,
  0,
  0,
  0,
  PENTATONIC_SCALE.G3,
  0,
  PENTATONIC_SCALE.A3,
  0,

  PENTATONIC_SCALE.C3,
  0,
  0,
  0,
  PENTATONIC_SCALE.A3,
  0,
  0,
  0,
  PENTATONIC_SCALE.G3,
  0,
  0,
  0,
  PENTATONIC_SCALE.C3,
  0,
  PENTATONIC_SCALE.G3,
  0,
];

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private sfxVolume = 0.7;
  private bgmVolume = 0.45;
  private paused = false;
  private bgmRunning = false;
  private bgmTimerId: number | null = null;
  private bgmStep = 0;
  private nextNoteTime = 0;

  private lowHpWarningActive = false;
  private lowHpTimerId: number | null = null;

  private lastSfxTime: Record<string, number> = {};
  private disposed = false;

  private readonly handleFirstInteraction = (): void => {
    this.ensureContext();
  };

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('pointerdown', this.handleFirstInteraction, { passive: true });
      window.addEventListener('keydown', this.handleFirstInteraction, { passive: true });
      window.addEventListener('touchstart', this.handleFirstInteraction, { passive: true });
    }
  }

  /** 应用音频设置 */
  public applySettings(settings: GameSettings): void {
    this.sfxVolume = Math.max(0, Math.min(1, settings.sfxVolume));
    this.bgmVolume = Math.max(0, Math.min(1, settings.bgmVolume));
    this.syncGains();
  }

  /** 暂停时自动降低 BGM 音量并暂停低血心跳 */
  public setPaused(paused: boolean): void {
    this.paused = paused;
    this.syncGains();
    if (paused) {
      this.stopHeartbeatTimer();
    } else if (this.lowHpWarningActive) {
      this.startHeartbeatTimer();
    }
  }

  /** 控制残血（<=30%）轻柔心跳预警音开关 */
  public setLowHpWarning(active: boolean): void {
    if (this.lowHpWarningActive === active) return;
    this.lowHpWarningActive = active;
    if (active && !this.paused && !this.disposed) {
      this.startHeartbeatTimer();
    } else {
      this.stopHeartbeatTimer();
    }
  }

  /** 启动东方五声音阶程序化 BGM */
  public startBgm(): void {
    if (this.disposed || this.bgmRunning) return;
    this.bgmRunning = true;
    const ctx = this.ensureContext();
    if (ctx) {
      this.nextNoteTime = ctx.currentTime + 0.05;
    }
    this.bgmTimerId = window.setInterval(() => this.scheduleBgmLookahead(), 50);
  }

  /** 停止 BGM */
  public stopBgm(): void {
    this.bgmRunning = false;
    if (this.bgmTimerId !== null) {
      window.clearInterval(this.bgmTimerId);
      this.bgmTimerId = null;
    }
  }

  /** 播放指定程序化音效 */
  public playSfx(sfx: string): void {
    if (this.disposed || this.sfxVolume <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const nowMs = performance.now();
    // 对高频触发的打击/拾取类音效进行轻量节流，防止同帧密集叠加刺耳
    const minInterval = this.getThrottleMs(sfx);
    if (minInterval > 0) {
      const prev = this.lastSfxTime[sfx] ?? 0;
      if (nowMs - prev < minInterval) return;
      this.lastSfxTime[sfx] = nowMs;
    }

    const t = ctx.currentTime;
    switch (sfx) {
      case 'brick_break':
        this.playBrickBreak(ctx, t);
        break;
      case 'stud_pickup':
        this.playStudPickup(ctx, t);
        break;
      case 'xp_pickup':
        this.playXpPickup(ctx, t);
        break;
      case 'hit':
        this.playHit(ctx, t, false);
        break;
      case 'crit':
        this.playHit(ctx, t, true);
        break;
      case 'synergy':
        this.playSynergy(ctx, t);
        break;
      case 'dash':
        this.playDash(ctx, t);
        break;
      case 'spinjitzu':
        this.playSpinjitzu(ctx, t);
        break;
      case 'levelup':
        this.playLevelUp(ctx, t);
        break;
      case 'upgrade_pick':
        this.playUpgradePick(ctx, t);
        break;
      case 'boss_spawn':
        this.playBossSpawn(ctx, t);
        break;
      case 'facility_start':
        this.playFacilityStart(ctx, t);
        break;
      case 'facility_done':
        this.playFacilityDone(ctx, t);
        break;
      case 'hurt':
        this.playHurt(ctx, t);
        break;
      case 'shield_hit':
        this.playShieldHit(ctx, t);
        break;
      case 'revive':
        this.playRevive(ctx, t);
        break;
      case 'second_wind':
        this.playSecondWind(ctx, t);
        break;
      case 'magnet_pickup':
        this.playMagnetPickup(ctx, t);
        break;
      case 'heal_pickup':
        this.playHealPickup(ctx, t);
        break;
      case 'frenzy_pickup':
        this.playFrenzyPickup(ctx, t);
        break;
      case 'tide_warn':
        this.playTideWarn(ctx, t);
        break;
      case 'goblin_spawn':
        this.playGoblinSpawn(ctx, t);
        break;
      case 'dodge_warn':
        this.playDodgeWarn(ctx, t);
        break;
      case 'blood_thunder':
        this.playBloodThunder(ctx, t);
        break;
      case 'perfect_dodge':
        this.playPerfectDodge(ctx, t);
        break;
      case 'totem_break':
        this.playTotemBreak(ctx, t);
        break;
      case 'boss_transform':
        this.playBossTransform(ctx, t);
        break;
      case 'samukai_leap':
        this.playSamukaiLeap(ctx, t);
        break;
      case 'samukai_charge':
        this.playSamukaiCharge(ctx, t);
        break;
      case 'samukai_slash':
        this.playSamukaiSlash(ctx, t);
        break;
      case 'pythor_stealth':
        this.playPythorStealth(ctx, t);
        break;
      case 'pythor_ambush':
        this.playPythorAmbush(ctx, t);
        break;
      case 'pythor_venom':
        this.playPythorVenom(ctx, t);
        break;
      case 'pythor_devourer':
        this.playPythorDevourer(ctx, t);
        break;
      case 'garmadon_fire':
        this.playGarmadonFire(ctx, t);
        break;
      case 'garmadon_lightning':
        this.playGarmadonLightning(ctx, t);
        break;
      case 'garmadon_ice':
        this.playGarmadonIce(ctx, t);
        break;
      case 'garmadon_earth':
        this.playGarmadonEarth(ctx, t);
        break;
      case 'garmadon_whirl':
        this.playGarmadonWhirl(ctx, t);
        break;
      case 'garmadon_nova':
        this.playGarmadonNova(ctx, t);
        break;
      case 'victory':
        this.playVictory(ctx, t);
        break;
      case 'gameover':
        this.playGameOver(ctx, t);
        break;
      case 'ui_click':
      default:
        this.playUiClick(ctx, t);
        break;
    }
  }

  /** 销毁音频资源与监听器 */
  public dispose(): void {
    this.disposed = true;
    this.lowHpWarningActive = false;
    this.stopHeartbeatTimer();
    this.stopBgm();
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerdown', this.handleFirstInteraction);
      window.removeEventListener('keydown', this.handleFirstInteraction);
      window.removeEventListener('touchstart', this.handleFirstInteraction);
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.compressor = null;
    this.sfxGain = null;
    this.bgmGain = null;
    this.noiseBuffer = null;
  }

  // ------------------------------------------------------------
  // 内部：AudioContext 初始化与增益同步
  // ------------------------------------------------------------

  private ensureContext(): AudioContext | null {
    if (this.disposed) return null;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
      if (!AudioCtor) return null;
      try {
        this.ctx = new AudioCtor();
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -16;
        this.compressor.knee.value = 18;
        this.compressor.ratio.value = 6;
        this.compressor.attack.value = 0.005;
        this.compressor.release.value = 0.12;
        this.compressor.connect(this.ctx.destination);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.sfxVolume;
        this.sfxGain.connect(this.compressor);

        this.bgmGain = this.ctx.createGain();
        this.bgmGain.gain.value = this.getEffectiveBgmVolume();
        this.bgmGain.connect(this.compressor);

        this.noiseBuffer = this.createNoiseBuffer(this.ctx);
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getEffectiveBgmVolume(): number {
    // 暂停时将 BGM 平滑降至 28% 音量，保留氛围不喧宾夺主
    const pauseFactor = this.paused ? 0.28 : 1.0;
    return this.bgmVolume * 0.42 * pauseFactor;
  }

  private syncGains(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume, t, 0.03);
    }
    if (this.bgmGain) {
      this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmVolume(), t, 0.08);
    }
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private getThrottleMs(sfx: string): number {
    switch (sfx) {
      case 'hit':
        return 42;
      case 'crit':
        return 48;
      case 'brick_break':
        return 45;
      case 'xp_pickup':
        return 38;
      case 'stud_pickup':
        return 45;
      default:
        return 0;
    }
  }

  // ------------------------------------------------------------
  // 内部：BGM 调度（130 BPM 东方五声音阶古风战曲）
  // ------------------------------------------------------------

  private scheduleBgmLookahead(): void {
    if (!this.bgmRunning || this.disposed) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !this.bgmGain) return;
    if (this.bgmVolume <= 0.005) return;

    const stepDur = 0.145; // 约 103~105 BPM 十六分/八分律动，沉稳有力
    const lookahead = 0.18;

    if (this.nextNoteTime < ctx.currentTime) {
      this.nextNoteTime = ctx.currentTime + 0.03;
    }

    while (this.nextNoteTime < ctx.currentTime + lookahead) {
      this.scheduleBgmStep(ctx, this.bgmStep, this.nextNoteTime);
      this.nextNoteTime += stepDur;
      this.bgmStep = (this.bgmStep + 1) % BGM_MELODY.length;
    }
  }

  private scheduleBgmStep(ctx: AudioContext, step: number, time: number): void {
    if (!this.bgmGain) return;

    // 1. 古风弹拨主旋律（古筝/琵琶质感）
    const melodyFreq = BGM_MELODY[step];
    if (melodyFreq > 0) {
      this.playPluckNote(ctx, this.bgmGain, melodyFreq, time, 0.24, 0.26);
    }

    // 2. 低音五声衬底
    const bassFreq = BGM_BASS[step];
    if (bassFreq > 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(bassFreq, time);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.22, time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.55);
      osc.connect(gain);
      gain.connect(this.bgmGain);
      osc.start(time);
      osc.stop(time + 0.58);
    }

    // 3. 战鼓与木鱼节拍
    const beatInBar = step % 8;
    if (beatInBar === 0) {
      // 大鼓重拍
      this.playTaikoHit(ctx, this.bgmGain, time, 0.28, 105, 42);
    } else if (beatInBar === 4) {
      // 次重拍
      this.playTaikoHit(ctx, this.bgmGain, time, 0.18, 92, 46);
    } else if (beatInBar === 2 || beatInBar === 6) {
      // 木鱼清脆叩击
      this.playWoodblock(ctx, this.bgmGain, time, beatInBar === 2 ? 780 : 940, 0.11);
    }
  }

  private playPluckNote(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    time: number,
    duration: number,
    volume: number
  ): void {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.5, time);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.4, time + duration);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.25;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration + 0.02);
    osc2.stop(time + duration + 0.02);
  }

  private playTaikoHit(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    volume: number,
    startFreq: number,
    endFreq: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(endFreq, time + 0.14);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.24);
  }

  private playWoodblock(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    freq: number,
    volume: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.85, time + 0.045);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.07);
  }

  // ------------------------------------------------------------
  // 内部：程序化乐高 & 战斗音效合成
  // ------------------------------------------------------------

  private playBrickBreak(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 乐高塑料积木散架清脆三连撞击
    const pitches = [1180, 1520, 860];
    for (let i = 0; i < pitches.length; i++) {
      const offset = i * 0.028;
      const jitter = 0.92 + Math.random() * 0.16;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(pitches[i] * jitter, t + offset);
      osc.frequency.exponentialRampToValueAtTime(pitches[i] * 0.55 * jitter, t + offset + 0.045);

      gain.gain.setValueAtTime(0.11, t + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.055);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t + offset);
      osc.stop(t + offset + 0.06);
    }
    this.playNoiseBurst(ctx, t, 0.07, 2200, 0.12);
  }

  private playStudPickup(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const jitter = 0.98 + Math.random() * 0.05;
    this.playTone(ctx, this.sfxGain, 'sine', 1318.5 * jitter, 1318.5 * jitter, t, 0.065, 0.16);
    this.playTone(ctx, this.sfxGain, 'triangle', 1760 * jitter, 1975.5 * jitter, t + 0.04, 0.11, 0.14);
  }

  private playXpPickup(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const jitter = 0.95 + Math.random() * 0.12;
    this.playTone(ctx, this.sfxGain, 'sine', 784 * jitter, 1174 * jitter, t, 0.07, 0.11);
  }

  private playHit(ctx: AudioContext, t: number, isCrit: boolean): void {
    if (!this.sfxGain) return;
    const jitter = 0.93 + Math.random() * 0.14;
    if (isCrit) {
      this.playTone(ctx, this.sfxGain, 'sawtooth', 620 * jitter, 1180 * jitter, t, 0.09, 0.16);
      this.playTone(ctx, this.sfxGain, 'triangle', 260 * jitter, 95, t, 0.08, 0.18);
    } else {
      this.playTone(ctx, this.sfxGain, 'triangle', 240 * jitter, 85, t, 0.065, 0.14);
    }
  }

  private playSynergy(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const chord = [PENTATONIC_SCALE.C5, PENTATONIC_SCALE.E5, PENTATONIC_SCALE.G5, PENTATONIC_SCALE.C6];
    chord.forEach((freq, idx) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'triangle', freq, freq * 1.03, t + idx * 0.03, 0.24, 0.15);
    });
    this.playNoiseBurst(ctx, t, 0.18, 1200, 0.16);
  }

  private playDash(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseSweep(ctx, t, 0.16, 1800, 380, 0.22);
    this.playTone(ctx, this.sfxGain, 'sine', 420, 180, t, 0.12, 0.12);
  }

  private playSpinjitzu(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseSweep(ctx, t, 0.42, 420, 2200, 0.24);
    const notes = [PENTATONIC_SCALE.C5, PENTATONIC_SCALE.D5, PENTATONIC_SCALE.G5, PENTATONIC_SCALE.C6];
    notes.forEach((f, idx) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'sawtooth', f, f * 1.06, t + idx * 0.05, 0.2, 0.11);
    });
  }

  private playLevelUp(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const notes = [
      PENTATONIC_SCALE.C5,
      PENTATONIC_SCALE.D5,
      PENTATONIC_SCALE.E5,
      PENTATONIC_SCALE.G5,
      PENTATONIC_SCALE.A5,
      PENTATONIC_SCALE.C6,
    ];
    notes.forEach((f, idx) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'triangle', f, f, t + idx * 0.055, 0.22, 0.16);
    });
  }

  private playUpgradePick(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTone(ctx, this.sfxGain, 'triangle', PENTATONIC_SCALE.E5, PENTATONIC_SCALE.E5, t, 0.08, 0.18);
    this.playTone(ctx, this.sfxGain, 'triangle', PENTATONIC_SCALE.A5, PENTATONIC_SCALE.C6, t + 0.055, 0.15, 0.18);
  }

  private playBossSpawn(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTaikoHit(ctx, this.sfxGain, t, 0.45, 130, 38);
    this.playTaikoHit(ctx, this.sfxGain, t + 0.22, 0.48, 120, 36);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 146.83, 138.59, t + 0.1, 0.65, 0.18);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 220, 207.65, t + 0.1, 0.65, 0.14);
  }

  private playFacilityStart(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTone(ctx, this.sfxGain, 'sine', PENTATONIC_SCALE.D5, PENTATONIC_SCALE.G5, t, 0.2, 0.18);
    this.playTone(ctx, this.sfxGain, 'triangle', PENTATONIC_SCALE.A5, PENTATONIC_SCALE.A5, t + 0.08, 0.22, 0.15);
  }

  private playFacilityDone(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 古钟金鸣
    const harmonics = [523.25, 783.99, 1046.5, 1567.98];
    harmonics.forEach((f, idx) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'sine', f, f, t, 0.7 - idx * 0.1, 0.14 / (idx + 1));
    });
  }

  private playHurt(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTone(ctx, this.sfxGain, 'sawtooth', 180, 52, t, 0.18, 0.28);
    this.playTone(ctx, this.sfxGain, 'triangle', 95, 42, t, 0.2, 0.26);
    this.playNoiseBurst(ctx, t, 0.11, 520, 0.2);
  }

  private playShieldHit(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTone(ctx, this.sfxGain, 'sine', 640, 920, t, 0.09, 0.16);
    this.playTone(ctx, this.sfxGain, 'triangle', 420, 310, t + 0.02, 0.1, 0.12);
  }

  private startHeartbeatTimer(): void {
    if (this.lowHpTimerId !== null || this.disposed) return;
    const pulse = (): void => {
      if (this.disposed || this.paused || !this.lowHpWarningActive || this.sfxVolume <= 0.005) {
        return;
      }
      const ctx = this.ctx;
      if (!ctx || !this.sfxGain || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      // 柔和双拍低频心跳（咚-咚）
      this.playTone(ctx, this.sfxGain, 'sine', 62, 42, t, 0.13, 0.13);
      this.playTone(ctx, this.sfxGain, 'sine', 56, 38, t + 0.18, 0.15, 0.095);
    };
    pulse();
    this.lowHpTimerId = window.setInterval(pulse, 920);
  }

  private stopHeartbeatTimer(): void {
    if (this.lowHpTimerId !== null) {
      window.clearInterval(this.lowHpTimerId);
      this.lowHpTimerId = null;
    }
  }

  private playRevive(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const notes = [PENTATONIC_SCALE.C4, PENTATONIC_SCALE.G4, PENTATONIC_SCALE.C5, PENTATONIC_SCALE.E5, PENTATONIC_SCALE.G5];
    notes.forEach((f, i) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'sine', f, f * 1.02, t + i * 0.07, 0.4, 0.16);
    });
  }

  private playSecondWind(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTaikoHit(ctx, this.sfxGain, t, 0.5, 110, 34);
    const notes = [PENTATONIC_SCALE.C4, PENTATONIC_SCALE.E4, PENTATONIC_SCALE.G4, PENTATONIC_SCALE.C5, PENTATONIC_SCALE.G5];
    notes.forEach((f, i) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'triangle', f, f * 1.03, t + i * 0.05, 0.45, 0.18);
    });
  }

  private playMagnetPickup(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTone(ctx, this.sfxGain, 'sine', 280, 1120, t, 0.28, 0.2);
    this.playTone(ctx, this.sfxGain, 'triangle', 420, 1480, t + 0.05, 0.25, 0.16);
  }

  private playHealPickup(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTone(ctx, this.sfxGain, 'sine', PENTATONIC_SCALE.G4, PENTATONIC_SCALE.C5, t, 0.2, 0.18);
    this.playTone(ctx, this.sfxGain, 'sine', PENTATONIC_SCALE.E5, PENTATONIC_SCALE.G5, t + 0.08, 0.28, 0.16);
  }

  private playFrenzyPickup(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const notes = [PENTATONIC_SCALE.E5, PENTATONIC_SCALE.G5, PENTATONIC_SCALE.A5, PENTATONIC_SCALE.C6];
    notes.forEach((f, i) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'sawtooth', f, f * 1.05, t + i * 0.045, 0.14, 0.12);
    });
  }

  private playTideWarn(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTaikoHit(ctx, this.sfxGain, t, 0.42, 105, 36);
    this.playTaikoHit(ctx, this.sfxGain, t + 0.24, 0.44, 98, 34);
  }

  private playGoblinSpawn(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const freqs = [1180, 1480, 1760];
    freqs.forEach((f, i) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'sine', f, f * 1.08, t + i * 0.065, 0.11, 0.15);
    });
  }

  private playDodgeWarn(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 急促双拍高音预警：提醒玩家准备 Space 闪避
    this.playTone(ctx, this.sfxGain, 'square', 880, 1320, t, 0.11, 0.14);
    this.playTone(ctx, this.sfxGain, 'square', 980, 1520, t + 0.16, 0.12, 0.16);
    this.playTone(ctx, this.sfxGain, 'triangle', 1320, 1760, t + 0.32, 0.16, 0.18);
  }

  private playBloodThunder(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 雷暴砸地震撼：深沉低音撞击 + 高频电弧撕裂噪声
    this.playTaikoHit(ctx, this.sfxGain, t, 0.55, 130, 32);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 260, 48, t, 0.36, 0.24);
    this.playNoiseSweep(ctx, t, 0.42, 3200, 380, 0.28);
  }

  private playPerfectDodge(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 清脆极限闪避正向反馈
    this.playTone(ctx, this.sfxGain, 'sine', 920, 1480, t, 0.14, 0.2);
    this.playTone(ctx, this.sfxGain, 'triangle', 1480, 1980, t + 0.06, 0.2, 0.22);
  }

  private playTotemBreak(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 晶体碎裂 + 破防号角
    this.playNoiseBurst(ctx, t, 0.2, 2200, 0.26);
    this.playTone(ctx, this.sfxGain, 'triangle', 523.25, 783.99, t + 0.04, 0.22, 0.22);
    this.playTone(ctx, this.sfxGain, 'sine', 1046.5, 1318.5, t + 0.14, 0.26, 0.18);
  }

  private playBossTransform(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 时停聚能低频抽吸 + 觉醒震鸣和弦
    this.playTone(ctx, this.sfxGain, 'sawtooth', 95, 420, t, 0.65, 0.18);
    this.playNoiseSweep(ctx, t + 0.15, 0.5, 420, 2600, 0.2);
    this.playTaikoHit(ctx, this.sfxGain, t + 0.68, 0.55, 140, 34);
    this.playTone(ctx, this.sfxGain, 'triangle', 440, 220, t + 0.7, 0.45, 0.22);
  }

  private playSamukaiLeap(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseSweep(ctx, t, 0.32, 320, 1900, 0.22);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 180, 620, t, 0.28, 0.16);
  }

  private playSamukaiCharge(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseSweep(ctx, t, 0.28, 1200, 420, 0.24);
    this.playTone(ctx, this.sfxGain, 'square', 340, 150, t, 0.24, 0.14);
  }

  private playSamukaiSlash(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseBurst(ctx, t, 0.16, 2800, 0.25);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 520, 160, t, 0.18, 0.17);
  }

  private playPythorStealth(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 光学隐身相位淡出 + 蛇嘶声
    this.playNoiseSweep(ctx, t, 0.35, 3600, 900, 0.22);
    this.playTone(ctx, this.sfxGain, 'sine', 960, 420, t, 0.32, 0.12);
  }

  private playPythorAmbush(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 破隐毒牙扑咬尖啸
    this.playTone(ctx, this.sfxGain, 'sawtooth', 880, 260, t, 0.22, 0.2);
    this.playNoiseBurst(ctx, t + 0.03, 0.18, 1800, 0.24);
  }

  private playPythorVenom(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 酸液喷溅气泡感
    this.playNoiseSweep(ctx, t, 0.24, 900, 2600, 0.2);
    this.playTone(ctx, this.sfxGain, 'triangle', 460, 740, t + 0.04, 0.14, 0.14);
  }

  private playPythorDevourer(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 大吞噬者全屏毒蚀震波低吼
    this.playTaikoHit(ctx, this.sfxGain, t, 0.6, 110, 28);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 240, 58, t, 0.48, 0.24);
    this.playNoiseSweep(ctx, t, 0.45, 2200, 240, 0.26);
  }

  private playGarmadonFire(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseSweep(ctx, t, 0.38, 320, 1450, 0.28);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 220, 110, t, 0.26, 0.18);
  }

  private playGarmadonLightning(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseBurst(ctx, t, 0.18, 3400, 0.28);
    this.playTone(ctx, this.sfxGain, 'square', 1320, 420, t, 0.16, 0.18);
    this.playTone(ctx, this.sfxGain, 'square', 980, 260, t + 0.08, 0.16, 0.15);
  }

  private playGarmadonIce(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    [1380, 1720, 2080].forEach((f, idx) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'sine', f, f * 0.9, t + idx * 0.035, 0.16, 0.14);
    });
  }

  private playGarmadonEarth(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTaikoHit(ctx, this.sfxGain, t, 0.55, 118, 30);
    this.playNoiseBurst(ctx, t + 0.05, 0.28, 360, 0.3);
  }

  private playGarmadonWhirl(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playNoiseSweep(ctx, t, 0.5, 280, 1200, 0.24);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 160, 280, t, 0.42, 0.16);
  }

  private playGarmadonNova(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    this.playTaikoHit(ctx, this.sfxGain, t, 0.72, 145, 26);
    this.playTone(ctx, this.sfxGain, 'sawtooth', 320, 42, t, 0.55, 0.26);
    this.playNoiseSweep(ctx, t + 0.04, 0.52, 2800, 180, 0.28);
  }

  private playVictory(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const melody = [
      PENTATONIC_SCALE.C5,
      PENTATONIC_SCALE.E5,
      PENTATONIC_SCALE.G5,
      PENTATONIC_SCALE.A5,
      PENTATONIC_SCALE.G5,
      PENTATONIC_SCALE.C6,
    ];
    melody.forEach((f, i) => {
      if (!this.sfxGain) return;
      const dur = i === melody.length - 1 ? 0.55 : 0.16;
      this.playTone(ctx, this.sfxGain, 'triangle', f, f, t + i * 0.11, dur, 0.2);
    });
  }

  private playGameOver(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    const notes = [PENTATONIC_SCALE.E4, PENTATONIC_SCALE.D4, PENTATONIC_SCALE.C4, PENTATONIC_SCALE.A3];
    notes.forEach((f, i) => {
      if (!this.sfxGain) return;
      this.playTone(ctx, this.sfxGain, 'triangle', f, f * 0.97, t + i * 0.16, 0.35, 0.18);
    });
  }

  private playUiClick(ctx: AudioContext, t: number): void {
    if (!this.sfxGain) return;
    // 乐高小积木拼合清脆嗒声
    this.playTone(ctx, this.sfxGain, 'triangle', 760, 1140, t, 0.04, 0.12);
  }

  private playTone(
    ctx: AudioContext,
    dest: AudioNode,
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    startTime: number,
    duration: number,
    volume: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
    }

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private playNoiseBurst(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    centerFreq: number,
    volume: number
  ): void {
    if (!this.noiseBuffer || !this.sfxGain) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq, startTime);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(startTime);
    src.stop(startTime + duration + 0.01);
  }

  private playNoiseSweep(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    startFreq: number,
    endFreq: number,
    volume: number
  ): void {
    if (!this.noiseBuffer || !this.sfxGain) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(startFreq, startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), startTime + duration);
    filter.Q.value = 2.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(startTime);
    src.stop(startTime + duration + 0.02);
  }
}
