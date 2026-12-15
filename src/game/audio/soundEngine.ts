// ============================================================
// Web Audio API 程序化音效与动态战斗配乐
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

export type BgmTrackId = 'normal' | 'boss_samukai' | 'boss_pythor' | 'boss_garmadon';
export type BgmIntensity = 1 | 2 | 3;

// public/ 由 Vite 挂载到站点基址，兼容部署在子目录的构建。
const PUBLIC_AUDIO_SLOTS: Record<BgmTrackId, string> = {
  normal: 'audio/bgm_normal.mp3',
  boss_samukai: 'audio/bgm_boss_samukai.mp3',
  boss_pythor: 'audio/bgm_boss_pythor.mp3',
  boss_garmadon: 'audio/bgm_boss_garmadon.mp3',
};
// 先将文件放入 public/audio/，再按文件名填入如 { 'bgm_normal.mp3': true }。
// 删除文件时同步移除对应项；未明确启用的槽位绝不创建 Audio 或发送探测请求。
const AVAILABLE_AUDIO_FILES: Partial<Record<string, boolean>> = {};

const FADE_SECONDS = 0.72;
// 以十六分音符为一步。6/8 用等值四分音符速度记谱，分组为 6 + 6 步。
const SCORE_CLOCK = {
  normal:        { beats: 4, bpm: [154, 154, 154] },
  boss_samukai:  { beats: 3, bpm: [108, 120, 132] },
  boss_pythor:   { beats: 3, bpm: [126, 138, 150] },
  boss_garmadon: { beats: 4, bpm: [88, 96, 108] },
} as const;

// 原创乐句：每行一小节，[起始步, MIDI 音高, 时值步数]，留白让鼓和伴奏回答。
type Phrase = readonly (readonly [number, number, number][])[];
const ROCK_HOOK: Phrase = [
  [[0, 71, 3], [3, 71, 1], [4, 74, 3], [8, 76, 5], [14, 74, 2]],
  [[0, 72, 5], [6, 71, 2], [8, 67, 4], [12, 64, 3]],
  [[0, 67, 2], [2, 69, 2], [4, 71, 5], [10, 74, 2], [12, 71, 3]],
  [[0, 69, 6], [8, 66, 2], [10, 69, 2], [12, 74, 3]],
  [[0, 76, 4], [4, 74, 2], [6, 71, 4], [12, 67, 3]],
  [[0, 69, 2], [2, 71, 2], [4, 72, 6], [10, 76, 4]],
  [[0, 74, 5], [6, 72, 2], [8, 71, 3], [12, 69, 3]],
  [[0, 66, 3], [4, 69, 3], [8, 74, 5], [14, 78, 2]],
];
const LAMENT: Phrase = [
  [[0, 69, 8], [8, 70, 2], [10, 69, 2]],
  [[0, 65, 6], [6, 62, 5]],
  [[0, 64, 4], [4, 65, 2], [6, 67, 4], [10, 70, 2]],
  [[0, 69, 6], [6, 64, 4], [10, 61, 2]],
  [[0, 62, 4], [4, 69, 2], [6, 74, 6]],
  [[0, 72, 4], [4, 70, 2], [6, 69, 5]],
  [[0, 67, 6], [6, 65, 3], [10, 64, 2]],
  [[0, 61, 8], [8, 64, 2], [10, 67, 2]],
];
const WALTZ: Phrase = [
  [[0, 72, 5], [6, 73, 1], [7, 72, 1], [8, 67, 3]],
  [[2, 66, 2], [4, 67, 5], [10, 71, 2]],
  [[0, 70, 3], [4, 73, 3], [8, 76, 3]],
  [[0, 75, 7], [8, 74, 1], [9, 75, 1], [10, 74, 2]],
  [[0, 68, 5], [6, 67, 2], [8, 66, 3]],
  [[2, 65, 2], [4, 68, 3], [8, 71, 3]],
  [[0, 74, 4], [4, 75, 2], [6, 74, 2], [8, 73, 3]],
  [[0, 71, 6], [8, 65, 1], [9, 66, 1], [10, 67, 1]],
];
const FANFARE: Phrase = [
  [[0, 48, 3], [4, 55, 6], [10, 60, 2], [12, 63, 4]],
  [[0, 62, 9], [10, 58, 2], [12, 55, 4]],
  [[0, 56, 3], [4, 60, 6], [10, 63, 2], [12, 68, 4]],
  [[0, 67, 10], [12, 62, 3]],
  [[0, 60, 3], [4, 67, 6], [10, 72, 2], [12, 70, 4]],
  [[0, 68, 6], [6, 65, 2], [8, 60, 7]],
  [[0, 58, 4], [4, 62, 4], [8, 65, 6]],
  [[0, 67, 6], [6, 62, 2], [8, 59, 5], [14, 55, 2]],
];

// 谐波幅值从基频起算；合唱强调元音共振峰，管风琴用八度与泛音音栓。
const TIMBRES = {
  guitar: { harmonics: [1, .45, .32, .2, .16, .12], attack: .004, release: .045, vibrato: 0, pan: -.28 },
  bass:   { harmonics: [1, .36, .12, .08], attack: .005, release: .04, vibrato: 0, pan: 0 },
  lead:   { harmonics: [1, .25, .42, .08, .16, .04, .08], attack: .01, release: .09, vibrato: 7, pan: .22 },
  violin: { harmonics: [1, .62, .4, .21, .26, .11, .1, .07, .04], attack: .072, release: .16, vibrato: 13, pan: -.34 },
  cello:  { harmonics: [.86, 1, .52, .36, .15, .1, .13, .09], attack: .045, release: .13, vibrato: 6, pan: -.1 },
  pizz:   { harmonics: [1, .46, .21, .06, .12], attack: .004, release: 0, vibrato: 0, pan: .38 },
  choir:  { harmonics: [.95, .34, .73, .9, .27, .08, .04, .1, .17], attack: .24, release: .38, vibrato: 9, pan: .24 },
  ghost:  { harmonics: [1, .08, .26, .13, .08], attack: .038, release: .14, vibrato: 36, pan: .46 },
  brass:  { harmonics: [.84, 1, .86, .61, .42, .32, .19, .13, .09, .05], attack: .065, release: .12, vibrato: 4, pan: .17 },
  organ:  { harmonics: [1, .72, .25, .48, .04, .16, 0, .22], attack: .02, release: .28, vibrato: 0, pan: 0 },
};
type Instrument = keyof typeof TIMBRES;

/** 一首曲子独占一条总线。文件和合成共用淡变、暂停、设置增益，均不经过音效总线。 */
class BgmPart {
  private readonly output: GainNode;
  private readonly synth: GainNode;
  private readonly buses = new Map<Instrument, { wave: PeriodicWave; input: AudioNode }>();
  private readonly nodes: AudioNode[] = [];
  private readonly voices = new Map<AudioScheduledSourceNode, () => void>();
  private media: HTMLAudioElement | null = null;
  private fileGain: GainNode | null = null;
  private fileSource: MediaElementAudioSourceNode | null = null;
  private synthUntil = Infinity;
  private step = 0;
  private nextTime: number;
  public retireAt = Infinity;

  constructor(
    private readonly ctx: AudioContext,
    dest: AudioNode,
    private readonly noise: AudioBuffer,
    private readonly track: BgmTrackId,
    public intensity: BgmIntensity,
  ) {
    this.output = ctx.createGain();
    this.output.gain.value = 0;
    this.output.connect(dest);
    this.synth = ctx.createGain();
    this.synth.connect(this.output);
    this.nextTime = ctx.currentTime + 0.02;
    const path = PUBLIC_AUDIO_SLOTS[track];
    if (AVAILABLE_AUDIO_FILES[path.slice(path.lastIndexOf('/') + 1)] === true) {
      this.openFile(import.meta.env.BASE_URL + path);
    }
  }

  // 缓冲期间先奏合成版。只有真实 playing 才交棒，卡顿或解码失败则交还合成器。
  private openFile(url: string): void {
    try {
      const audio = new Audio();
      this.media = audio;
      audio.loop = true;
      this.fileGain = this.ctx.createGain();
      this.fileGain.gain.value = 0;
      this.fileGain.connect(this.output);
      this.fileSource = this.ctx.createMediaElementSource(audio);
      this.fileSource.connect(this.fileGain);
      audio.onplaying = () => this.blendFile(true);
      audio.onwaiting = () => this.blendFile(false);
      audio.onerror = () => this.closeFile();
      audio.src = url;
      void audio.play().catch(() => this.closeFile());
    } catch {
      this.closeFile();
    }
  }

  private blendFile(playing: boolean): void {
    if (!this.fileGain) return;
    const now = this.ctx.currentTime;
    const restart = !playing && now >= this.synthUntil;
    this.synthUntil = playing ? now + 0.4 : Infinity;
    if (restart) {
      // 文件播放稳定后不再空跑合成。若中断，立刻从本小节强拍接回，避免等到下个长音。
      this.step -= this.step % (4 * SCORE_CLOCK[this.track].beats);
      this.nextTime = now + 0.005;
      this.schedule(now, false);
    }
    this.synth.gain.setTargetAtTime(playing ? 0 : 1, now, 0.055);
    this.fileGain.gain.setTargetAtTime(playing ? 1 : 0, now, 0.055);
  }

  private closeFile(fallback = true): void {
    const audio = this.media;
    if (!audio) return;
    this.media = null;
    if (fallback) this.blendFile(false);
    this.fileSource?.disconnect();
    this.fileGain?.disconnect();
    this.fileSource = null;
    this.fileGain = null;
    audio.onplaying = audio.onwaiting = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  public fade(active: boolean): void {
    const now = this.ctx.currentTime;
    this.retireAt = active ? Infinity : now + FADE_SECONDS;
    // 快速 A → B → A 时从当前增益反向淡变，不重启乐句或复制播放器。
    const gain = this.output.gain;
    const level = gain.value;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(level, now);
    gain.linearRampToValueAtTime(active ? 1 : 0, now + FADE_SECONDS);
  }

  public dispose(): void {
    // 先切断总线，再取消包括 lookahead 在内的所有声源；过场不能等淡出。
    this.output.disconnect();
    this.closeFile(false);
    for (const [source, cleanup] of this.voices) {
      source.stop();
      cleanup();
    }
    for (const node of this.nodes) node.disconnect();
    this.buses.clear();
    this.nodes.length = 0;
    this.synth.disconnect();
  }

  public schedule(now: number, muted: boolean): void {
    const clock = SCORE_CLOCK[this.track];
    const d = 15 / clock.bpm[this.intensity - 1];
    const barSteps = 4 * clock.beats;
    if (this.nextTime < now) this.nextTime = now + 0.015;
    while (this.nextTime < Math.min(now + 0.18, this.retireAt)) {
      if (!muted && this.nextTime < this.synthUntil) {
        const bar = Math.floor(this.step / barSteps);
        const step = this.step % barSteps;
        const t = this.nextTime;
        switch (this.track) {
          case 'normal': this.rock(bar, step, t, d); break;
          case 'boss_samukai': this.requiem(bar, step, t, d); break;
          case 'boss_pythor': this.darkWaltz(bar, step, t, d); break;
          case 'boss_garmadon': this.march(bar, step, t, d); break;
        }
      }
      this.step = (this.step + 1) % (16 * barSteps);
      this.nextTime += d;
    }
  }

  // 每种乐器只建一次音色和声像总线。强力和弦的根音和五度先混合，再一同过载。
  private instrument(name: Instrument): { wave: PeriodicWave; input: AudioNode } {
    const cached = this.buses.get(name);
    if (cached) return cached;
    const { harmonics, pan } = TIMBRES[name];
    const wave = this.ctx.createPeriodicWave(
      new Float32Array(harmonics.length + 1),
      new Float32Array([0, ...harmonics]),
    );
    const stereo = this.ctx.createStereoPanner();
    stereo.pan.value = pan;
    stereo.connect(this.synth);
    this.nodes.push(stereo);
    let input: AudioNode = stereo;
    if (name === 'guitar') {
      const amp = this.ctx.createWaveShaper();
      const drive = this.track === 'normal' ? 6 : 17;
      amp.curve = Float32Array.from({ length: 1025 }, (_, i) => 0.21 * Math.tanh(drive * (i / 512 - 1)));
      amp.oversample = '2x';
      const cab = this.ctx.createBiquadFilter();
      cab.type = 'lowpass';
      cab.frequency.value = this.track === 'normal' ? 3400 : 4800;
      amp.connect(cab).connect(stereo);
      this.nodes.push(amp, cab);
      input = amp;
    }
    const instrument = { wave, input };
    this.buses.set(name, instrument);
    return instrument;
  }

  private voice(
    source: AudioScheduledSourceNode, dest: AudioNode, t: number, length: number,
    volume: number, attack: number, release = 0, filter?: BiquadFilterNode,
  ): void {
    const env = this.ctx.createGain();
    const end = t + length;
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(volume, t + Math.min(attack, length * 0.5));
    if (release > 0) env.gain.linearRampToValueAtTime(volume * 0.74, end);
    env.gain.exponentialRampToValueAtTime(0.0001, end + release);
    if (filter) source.connect(filter).connect(env);
    else source.connect(env);
    env.connect(dest);
    const cleanup = (): void => {
      source.onended = null;
      source.disconnect();
      filter?.disconnect();
      env.disconnect();
      this.voices.delete(source);
    };
    this.voices.set(source, cleanup);
    source.onended = cleanup;
    source.start(t);
    source.stop(end + release + 0.005);
  }

  private note(name: Instrument, key: number, t: number, length: number, volume: number, cents = 0): void {
    const { wave, input } = this.instrument(name);
    const { attack, release, vibrato } = TIMBRES[name];
    const osc = this.ctx.createOscillator();
    osc.setPeriodicWave(wave);
    const hz = 440 * 2 ** ((key - 69) / 12);
    osc.frequency.value = hz;
    osc.detune.value = cents;
    if (vibrato && length > 0.18) {
      const speed = name === 'ghost' ? 7.2 : 5.3;
      const curve = Float32Array.from({ length: Math.ceil(80 * length) }, (_, i) =>
        cents + vibrato * Math.sin(i * speed * Math.PI / 40) * Math.min(1, i / 14));
      osc.detune.setValueCurveAtTime(curve, t, length);
    }
    let filter: BiquadFilterNode | undefined;
    if (name === 'brass') {
      filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(hz * 1.6, t);
      filter.frequency.exponentialRampToValueAtTime(hz * 9, t + length * 0.7);
    }
    // 圆舞曲铜管随滤波器一起渐强，行进曲号角则要有清晰起音。
    const onset = name === 'brass' && this.track === 'boss_pythor' ? length * 0.5 : attack;
    this.voice(osc, input, t, length, volume, onset, release, filter);
  }

  private hiss(t: number, hz: number, length: number, volume: number): void {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = hz >= 5000 ? 'highpass' : 'bandpass';
    filter.frequency.value = hz;
    this.voice(src, this.synth, t, length, volume, 0.003, 0, filter);
  }

  private drum(t: number, hz: number, length: number, volume: number): void {
    const skin = this.ctx.createOscillator();
    skin.frequency.setValueAtTime(hz * 2.7, t);
    skin.frequency.exponentialRampToValueAtTime(hz, t + 0.05);
    this.voice(skin, this.synth, t, length, volume, 0.004);
    this.hiss(t, hz * 16, 0.09, volume * 0.55);
  }

  // Em 流行朋克，前八小节切分闷音，后八小节打开和弦让高音副歌接管。
  private rock(bar: number, s: number, t: number, d: number): void {
    const chorus = bar >= 8;
    const i = bar % 8;
    const root = [40, 36, 43, 38][i % 4];
    const riff = chorus ? [0, 3, 6, 10, 12, 14] : [0, 2, 3, 6, 8, 10, 11, 14];
    if (riff.includes(s)) {
      const open = s === 0 || s === 6 || (chorus && s === 12);
      const len = d * (open ? (chorus ? 2.8 : 1.85) : 0.78);
      const key = root + (s === 14 && i % 2 === 1 ? 2 : 0);
      this.note('guitar', key, t, len, open ? .26 : .17);
      this.note('guitar', key + 7, t + .006, len, .19, 4);
      if (open) this.note('guitar', key + 12, t + .012, len, .11, -5);
    }
    if (s % 2 === 0) {
      const walk = [0, 0, 7, 0, 12, 0, 7, i % 2 ? 2 : 7];
      this.note('bass', root - 12 + walk[s / 2], t, d * 1.75, .28);
      this.hiss(t, 7600, s === 14 ? .23 : .065, s % 4 ? .085 : .13);
    }
    if ([0, 6, 8, 11].includes(s) || (chorus && s === 2)) this.drum(t, 49, .32, .56);
    if (s === 4 || s === 12 || (i % 4 === 3 && s >= 13)) {
      this.drum(t, 172, .16, .26);
      this.hiss(t, 2300, .26, .43);
    }
    if (s === 0 && i % 4 === 0) this.hiss(t, 5200, .84, .24);
    for (const [start, key, beats] of ROCK_HOOK[i]) {
      if (s !== start || (!chorus && i % 2 === 0 && s >= 8)) continue;
      this.note('lead', key - (chorus ? 0 : 12), t, beats * d * .9, chorus ? .17 : .12);
      if (chorus && beats >= 4) this.note('lead', key - 12, t, beats * d * .92, .085, -7);
    }
  }

  // D 小调 6/8：低弦与合唱长呼吸，P2 改为每半小节应答，P3 三步一呼。
  private requiem(bar: number, s: number, t: number, d: number): void {
    const i = bar % 8;
    const root = [38, 34, 36, 33, 38, 34, 31, 33][i];
    const third = i === 0 || i === 4 || i === 6 ? 3 : 4;
    const p = this.intensity;
    const pulse = p === 1 ? 12 : p === 2 ? 6 : 3;
    if (s % pulse === 0) {
      for (const interval of [12, 12 + third, 19]) {
        this.note('choir', root + interval, t, d * pulse * .84, .082 + .012 * p, interval === 12 ? -6 : 5);
      }
      if (p === 3) this.note('choir', root + 24, t, 2.4 * d, .075);
    }
    if (s % 6 === 0) this.note('cello', root + (s ? 7 : 0), t, 5.7 * d, .22);
    if (s % 2 === 0) {
      const arp = [0, 7, 12 + third, 12, 7, 12 + third];
      this.note('pizz', root + 12 + arp[s / 2], t, 2 * d, s % 6 ? .15 : .2);
    }
    for (const [start, key, beats] of LAMENT[i]) {
      if (s !== start) continue;
      this.note('violin', key, t, beats * d, .23, -4);
      if (bar >= 8 || p >= 2) this.note('violin', key - 12, t + .014, beats * d, .125, 6);
    }
    if (p >= 2 && (p === 3 || s % 2 === 0)) {
      const run = [0, 7, 12, 12 + third, 12, 7];
      this.note('violin', root + 24 + run[(p === 3 ? s : s / 2) % 6], t, (p === 3 ? 1 : 2) * d, .105);
    }
    if (s === 0 || s === 6 || (p >= 2 && (s === 4 || s === 10)) || (p === 3 && s % 3 === 2)) {
      this.drum(t, s % 6 ? 91 : 55, .56, s % 6 ? .27 : .49);
    }
    if (p === 3 && s % 3 === 0) this.hiss(t, 1250, .33, .26);
  }

  // 半音下行的 3/4 暗黑圆舞曲：第二拍拖后，第三拍抢前，强拍低弦、弱拍错调双音。
  private darkWaltz(bar: number, s: number, t: number, d: number): void {
    const i = bar % 8;
    const root = [36, 35, 34, 33, 32, 29, 30, 31][i];
    const p = this.intensity;
    const sway = t + (s === 4 ? .45 * d : s === 8 ? -.22 * d : 0);
    if (s === 0) {
      this.note('cello', root, t, 11.8 * d, .35, -9);
      this.note('cello', root + 12, t, 8 * d, .12, 9);
      this.drum(t, 57, .65, .39);
    }
    if (s === 4 || s === 8) {
      this.note('violin', root + 15, sway, 2 * d, .16, -11 * p);
      this.note('violin', root + (s === 4 ? 19 : 18), sway, 2 * d, .14, 13 * p);
      this.hiss(sway, 4900, .19, .16);
    }
    for (const [start, key, beats] of WALTZ[i]) {
      if (s !== start) continue;
      this.note('ghost', key, sway, beats * d, .18);
      if (p >= 2) this.note('ghost', key - (s === 0 ? 11 : 12), sway, beats * d, .095, -17 * p);
      if (p === 3 || (i % 4 === 3 && s >= 8)) this.note('guitar', key + 12, sway, d * .9, .065, 24);
    }
    if (s === 4 && (i % 2 || p >= 2)) this.note('brass', root + 7, sway, 7 * d, .24, -13);
    if (p >= 2 && s % 2 === 1) {
      this.note('pizz', root + [12, 13, 19, 18, 13, 12][(s - 1) / 2], t, d * 1.45, .18);
      this.drum(t, s % 3 ? 122 : 77, .19, .24);
    }
    if (p === 3 && (s % 2 === 0 || s >= 9)) {
      this.hiss(t, s % 4 ? 1950 : 6400, .16, .31);
      this.drum(t, 45, .28, .3);
    }
    if (bar >= 8 && s === 10) this.note('ghost', root + 37, t, 1.8 * d, .12, 19);
  }

  // C 小调 4/4 行进曲：持续管风琴音栓、附点铜管动机和弦乐齐奏。
  private march(bar: number, s: number, t: number, d: number): void {
    const i = bar % 8;
    const root = [36, 34, 32, 31, 36, 29, 34, 31][i];
    const third = i === 0 || i === 4 || i === 5 ? 3 : 4;
    const p = this.intensity;
    if (s === 0) {
      for (const interval of [0, 7, 12, 12 + third]) {
        this.note('organ', root + interval, t, 15.5 * d, interval ? .105 : .21);
      }
      if (bar >= 8) this.note('organ', root + 24, t, 15 * d, .095);
      if (i % 2 === 0) this.hiss(t, 5350, .95, .28);
    }
    for (const [start, key, beats] of FANFARE[i]) {
      if (s !== start) continue;
      this.note('brass', key, t, beats * d * .88, .24);
      this.note('violin', key, t + .012, beats * d, .17, -6);
      this.note('cello', key - 12, t, beats * d, .16);
      if (p >= 2) this.note('brass', key + 12, t, beats * d * .82, .13, 6);
    }
    if (p >= 2 && (p === 3 || s % 2 === 0)) {
      const ostinato = [0, 7, 12, 7, 12 + third, 12, 7, 12];
      this.note('violin', root + 12 + ostinato[(p === 3 ? s : s / 2) % 8], t, d * (p === 3 ? .8 : 1.45), .15);
    }
    if (s % 4 === 0 || s === 7 || s === 14 || (p >= 2 && s % 4 === 2)) {
      this.drum(t, s % 8 ? 82 : 55, .78, s % 4 ? .26 : .55);
    }
    if (p === 3 && (s % 4 === 0 || s === 11 || s === 15)) {
      this.drum(t, 37, 1.1, .44);
      this.hiss(t, 460, .57, .32);
    }
  }
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private bgmCompressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private sfxVolume = 0.7;
  private bgmVolume = 0.45;
  private paused = false;
  private bgmTrack: BgmTrackId = 'normal';
  private bgmIntensity: BgmIntensity = 1;
  private readonly parts = new Map<BgmTrackId, BgmPart>();
  private bgmTimerId: number | null = null;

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

  /** 只选曲，不隐式开播；同曲换阶段保留当前小节和已发声的长音。 */
  public setBgmTrack(track: BgmTrackId, intensity: BgmIntensity = 1): void {
    if (this.disposed) return;
    if (track === this.bgmTrack) {
      if (this.bgmIntensity === intensity) return;
      this.bgmIntensity = intensity;
      const part = this.parts.get(track);
      if (part) part.intensity = intensity;
      return;
    }
    this.parts.get(this.bgmTrack)?.fade(false);
    this.bgmTrack = track;
    this.bgmIntensity = intensity;
    if (this.bgmTimerId !== null) this.activateTrack();
  }

  public startBgm(): void {
    if (this.disposed || this.bgmTimerId !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    // BGM 单独压缩，硬停时可连同压缩器内部的预读缓存一起切掉，不截断 SFX。
    this.bgmCompressor = this.createCompressor(ctx);
    this.bgmGain = ctx.createGain();
    this.bgmGain.gain.value = this.getEffectiveBgmVolume();
    this.bgmGain.connect(this.bgmCompressor);
    this.activateTrack();
    this.bgmTimerId = window.setInterval(() => this.scheduleBgmLookahead(), 40);
  }

  public stopBgm(): void {
    if (this.bgmTimerId !== null) {
      window.clearInterval(this.bgmTimerId);
      this.bgmTimerId = null;
    }
    this.bgmCompressor?.disconnect();
    this.bgmGain?.disconnect();
    this.bgmCompressor = null;
    this.bgmGain = null;
    for (const part of this.parts.values()) part.dispose();
    this.parts.clear();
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
        this.compressor = this.createCompressor(this.ctx);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.sfxVolume;
        this.sfxGain.connect(this.compressor);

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

  private createCompressor(ctx: AudioContext): DynamicsCompressorNode {
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 18;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.12;
    compressor.connect(ctx.destination);
    return compressor;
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
  // 所有在淡变中的曲目共用一个定时器；以音频时钟而非页面定时器计时。
  // ------------------------------------------------------------

  private activateTrack(): void {
    if (!this.ctx || !this.bgmGain || !this.noiseBuffer) return;
    let part = this.parts.get(this.bgmTrack);
    if (!part) {
      part = new BgmPart(this.ctx, this.bgmGain, this.noiseBuffer, this.bgmTrack, this.bgmIntensity);
      this.parts.set(this.bgmTrack, part);
    }
    part.intensity = this.bgmIntensity;
    part.fade(true);
    this.scheduleBgmLookahead();
  }

  private scheduleBgmLookahead(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (const [id, part] of this.parts) {
      if (now >= part.retireAt || (this.ctx.state !== 'running' && id !== this.bgmTrack)) {
        part.dispose();
        this.parts.delete(id);
      } else if (this.ctx.state === 'running') {
        part.schedule(now, this.bgmVolume <= 0.005);
      }
    }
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
