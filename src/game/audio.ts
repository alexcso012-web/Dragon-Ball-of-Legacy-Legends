// Original Web Audio API chiptune BGM & SFX engine — zero external/copyrighted audio!

type Note = [number, number]; // [midiNote (0 = rest), durationBeats]

interface TrackDef {
  bpm: number;
  wave: OscillatorType;
  bassWave: OscillatorType;
  melody: Note[];
  bass: Note[];
}

function midiToFreq(midi: number): number {
  if (midi <= 0) return 0;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 100% original GBA-inspired melodies
const TRACKS: Record<string, TrackDef> = {
  title: {
    bpm: 118,
    wave: 'triangle',
    bassWave: 'square',
    melody: [
      [62, 1], [66, 0.5], [69, 0.5], [74, 1.5], [73, 0.5],
      [71, 1], [69, 1], [66, 2],
      [64, 1], [67, 0.5], [71, 0.5], [76, 1.5], [74, 0.5],
      [73, 1.5], [69, 0.5], [69, 2],
      [74, 1], [73, 0.5], [71, 0.5], [69, 1], [66, 1],
      [67, 1], [69, 1], [71, 1], [73, 1],
      [74, 2.5], [71, 0.5], [69, 1], [69, 2], [0, 2],
    ],
    bass: [
      [38, 2], [38, 2], [47, 2], [42, 2],
      [40, 2], [43, 2], [45, 2], [45, 2],
      [38, 2], [42, 2], [43, 2], [45, 2],
      [38, 2], [43, 2], [38, 4],
    ],
  },
  village: {
    bpm: 102,
    wave: 'triangle',
    bassWave: 'triangle',
    melody: [
      [67, 1], [71, 0.5], [74, 0.5], [76, 1], [74, 1],
      [72, 1.5], [71, 0.5], [69, 2],
      [67, 1], [69, 0.5], [71, 0.5], [74, 1], [72, 1],
      [71, 2], [0, 2],
      [76, 1], [74, 1], [72, 1], [71, 1],
      [69, 1.5], [67, 0.5], [66, 2],
      [67, 3], [0, 1],
    ],
    bass: [
      [43, 2], [43, 2], [48, 2], [45, 2],
      [43, 2], [47, 2], [43, 4],
      [48, 2], [43, 2], [45, 2], [42, 2], [43, 4],
    ],
  },
  forest: {
    bpm: 108,
    wave: 'square',
    bassWave: 'triangle',
    melody: [
      [64, 1], [67, 0.5], [71, 0.5], [72, 1], [71, 0.5], [67, 0.5],
      [69, 1.5], [66, 0.5], [64, 2],
      [62, 1], [66, 0.5], [69, 0.5], [71, 1], [69, 1],
      [67, 1.5], [64, 0.5], [64, 2],
    ],
    bass: [
      [40, 2], [43, 2], [45, 2], [40, 2],
      [38, 2], [42, 2], [43, 2], [40, 2],
    ],
  },
  city: {
    bpm: 122,
    wave: 'triangle',
    bassWave: 'square',
    melody: [
      [72, 0.5], [74, 0.5], [76, 1], [79, 1], [76, 1],
      [74, 1], [72, 0.5], [71, 0.5], [72, 2],
      [69, 0.5], [72, 0.5], [76, 1], [77, 1], [76, 1],
      [74, 2], [0, 2],
    ],
    bass: [
      [48, 1], [52, 1], [48, 1], [52, 1],
      [43, 1], [47, 1], [48, 2],
      [45, 1], [48, 1], [41, 1], [45, 1],
      [43, 2], [43, 2],
    ],
  },
  tournament: {
    bpm: 138,
    wave: 'square',
    bassWave: 'sawtooth',
    melody: [
      [64, 0.5], [64, 0.5], [67, 0.5], [69, 0.5], [71, 1], [69, 0.5], [67, 0.5],
      [64, 1], [62, 1], [64, 2],
      [67, 0.5], [67, 0.5], [71, 0.5], [74, 0.5], [76, 1], [74, 1],
      [71, 1], [69, 1], [71, 2],
    ],
    bass: [
      [40, 0.5], [40, 0.5], [43, 1], [45, 1], [40, 1],
      [38, 1], [40, 1], [40, 2],
      [43, 0.5], [43, 0.5], [47, 1], [48, 1], [45, 1],
      [43, 2], [47, 2],
    ],
  },
  boss: {
    bpm: 152,
    wave: 'sawtooth',
    bassWave: 'square',
    melody: [
      [57, 0.5], [60, 0.5], [64, 0.5], [63, 0.5], [64, 0.5], [69, 0.5], [68, 1],
      [65, 0.5], [64, 0.5], [60, 0.5], [59, 0.5], [57, 1.5], [0, 0.5],
      [57, 0.5], [62, 0.5], [65, 0.5], [64, 0.5], [69, 0.5], [71, 0.5], [72, 1],
      [71, 0.5], [69, 0.5], [68, 0.5], [64, 0.5], [69, 2],
    ],
    bass: [
      [33, 0.5], [33, 0.5], [33, 0.5], [33, 0.5], [35, 0.5], [35, 0.5], [32, 1],
      [29, 0.5], [29, 0.5], [31, 0.5], [31, 0.5], [33, 2],
      [33, 0.5], [33, 0.5], [38, 0.5], [38, 0.5], [36, 1], [36, 1],
      [32, 1], [32, 1], [33, 2],
    ],
  },
  ikari: {
    bpm: 162,
    wave: 'sawtooth',
    bassWave: 'sawtooth',
    melody: [
      [52, 0.5], [55, 0.5], [59, 0.5], [64, 0.5], [67, 0.5], [66, 0.5], [64, 1],
      [60, 0.5], [62, 0.5], [64, 0.5], [67, 0.5], [71, 1.5], [69, 0.5],
      [72, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [64, 1], [59, 1],
      [62, 0.5], [64, 0.5], [66, 0.5], [67, 0.5], [76, 2],
    ],
    bass: [
      [28, 0.5], [28, 0.5], [28, 0.5], [31, 0.5], [33, 1], [28, 1],
      [36, 0.5], [36, 0.5], [38, 0.5], [38, 0.5], [40, 2],
      [33, 0.5], [33, 0.5], [35, 0.5], [35, 0.5], [36, 1], [31, 1],
      [30, 1], [32, 1], [28, 2],
    ],
  },
  rebirth: {
    bpm: 78,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [
      [69, 1.5], [72, 0.5], [76, 2],
      [74, 1], [72, 1], [71, 2],
      [69, 1.5], [71, 0.5], [72, 1], [74, 1],
      [76, 3], [0, 1],
      [79, 1.5], [76, 0.5], [74, 2],
      [72, 1], [71, 1], [69, 2],
      [67, 1.5], [69, 0.5], [71, 2],
      [69, 4],
    ],
    bass: [
      [45, 4], [43, 4], [41, 4], [40, 4],
      [48, 4], [45, 4], [43, 4], [45, 4],
    ],
  },
};

class GameAudio {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private currentTrack: string | null = null;
  private loopTimer: number | null = null;
  private musicVol = 0.42;
  private sfxVol = 0.68;
  private muted = false;
  private stepIdx = 0;
  private bassIdx = 0;
  private melodyTimer = 0;
  private bassTimer = 0;
  private lastTick = 0;
  private unlocked = false;

  unlock() {
    if (this.unlocked && this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.applyVolumes();
      this.unlocked = true;
      if (this.currentTrack && this.loopTimer === null) {
        this.startLoop();
      }
    } catch {
      // ignore audio failures on restricted contexts
    }
  }

  setSettings(musicVol: number, sfxVol: number, muted: boolean) {
    this.musicVol = musicVol;
    this.sfxVol = sfxVol;
    this.muted = muted;
    this.applyVolumes();
  }

  private applyVolumes() {
    if (!this.ctx || !this.musicGain || !this.sfxGain) return;
    const m = this.muted ? 0 : this.musicVol * 0.24;
    const s = this.muted ? 0 : this.sfxVol * 0.35;
    this.musicGain.gain.setTargetAtTime(m, this.ctx.currentTime, 0.04);
    this.sfxGain.gain.setTargetAtTime(s, this.ctx.currentTime, 0.02);
  }

  playMusic(trackId: string) {
    if (this.currentTrack === trackId) return;
    this.currentTrack = TRACKS[trackId] ? trackId : 'village';
    this.stepIdx = 0;
    this.bassIdx = 0;
    this.melodyTimer = 0;
    this.bassTimer = 0;
    if (this.ctx && this.loopTimer === null) {
      this.startLoop();
    }
  }

  stopMusic() {
    this.currentTrack = null;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  pauseMusic(paused: boolean) {
    if (!this.ctx || !this.musicGain) return;
    const target = paused || this.muted ? 0 : this.musicVol * 0.24;
    this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.06);
  }

  private startLoop() {
    if (this.loopTimer !== null) return;
    this.lastTick = performance.now();
    this.loopTimer = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - this.lastTick) / 1000);
      this.lastTick = now;
      if (!this.ctx || !this.musicGain || !this.currentTrack || this.muted || this.ctx.state !== 'running') return;
      const track = TRACKS[this.currentTrack];
      if (!track) return;
      const beatDur = 60 / track.bpm;

      this.melodyTimer -= dt;
      if (this.melodyTimer <= 0) {
        const [midi, beats] = track.melody[this.stepIdx % track.melody.length];
        this.stepIdx += 1;
        this.melodyTimer = beats * beatDur;
        if (midi > 0) {
          this.scheduleNote(this.musicGain, midiToFreq(midi), beats * beatDur * 0.88, track.wave, 0.35);
        }
      }

      this.bassTimer -= dt;
      if (this.bassTimer <= 0) {
        const [midi, beats] = track.bass[this.bassIdx % track.bass.length];
        this.bassIdx += 1;
        this.bassTimer = beats * beatDur;
        if (midi > 0) {
          this.scheduleNote(this.musicGain, midiToFreq(midi), beats * beatDur * 0.8, track.bassWave, 0.26);
        }
      }
    }, 30);
  }

  private scheduleNote(
    dest: GainNode,
    freq: number,
    dur: number,
    type: OscillatorType,
    peak: number,
    endFreq?: number
  ) {
    if (!this.ctx || freq <= 0) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.03, dur));
    osc.connect(g);
    g.connect(dest);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private playNoise(dur: number, peak: number) {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(peak, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    noise.connect(g);
    g.connect(this.sfxGain);
    noise.start();
  }

  sfx(kind: string) {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const jitter = 0.92 + Math.random() * 0.16;
    switch (kind) {
      case 'swing':
        this.scheduleNote(this.sfxGain, 260 * jitter, 0.08, 'triangle', 0.25, 95);
        this.playNoise(0.06, 0.14);
        break;
      case 'hit':
        this.scheduleNote(this.sfxGain, 190 * jitter, 0.1, 'square', 0.35, 58);
        this.playNoise(0.08, 0.25);
        break;
      case 'heavy_hit':
        this.scheduleNote(this.sfxGain, 140 * jitter, 0.16, 'sawtooth', 0.45, 38);
        this.playNoise(0.14, 0.36);
        break;
      case 'ki_blast':
        this.scheduleNote(this.sfxGain, 680 * jitter, 0.14, 'square', 0.28, 220);
        break;
      case 'charge':
        this.scheduleNote(this.sfxGain, 180, 0.2, 'sawtooth', 0.18, 320);
        break;
      case 'dodge':
        this.scheduleNote(this.sfxGain, 420 * jitter, 0.12, 'triangle', 0.22, 160);
        this.playNoise(0.09, 0.18);
        break;
      case 'block':
        this.scheduleNote(this.sfxGain, 520 * jitter, 0.09, 'square', 0.26, 360);
        break;
      case 'counter':
        this.scheduleNote(this.sfxGain, 660, 0.09, 'triangle', 0.38, 1040);
        this.scheduleNote(this.sfxGain, 990, 0.16, 'square', 0.24, 1320);
        break;
      case 'dragon_pulse':
        this.scheduleNote(this.sfxGain, 220, 0.42, 'sawtooth', 0.42, 680);
        this.scheduleNote(this.sfxGain, 440, 0.55, 'triangle', 0.34, 165);
        this.playNoise(0.32, 0.32);
        break;
      case 'tempest_blast':
        this.scheduleNote(this.sfxGain, 180, 0.72, 'sawtooth', 0.48, 820);
        this.scheduleNote(this.sfxGain, 110, 0.8, 'square', 0.36, 55);
        this.playNoise(0.55, 0.42);
        break;
      case 'transform':
        this.scheduleNote(this.sfxGain, 110, 0.65, 'sawtooth', 0.42, 520);
        this.scheduleNote(this.sfxGain, 165, 0.72, 'square', 0.34, 740);
        this.playNoise(0.5, 0.4);
        break;
      case 'explosion':
        this.scheduleNote(this.sfxGain, 120, 0.36, 'sawtooth', 0.42, 32);
        this.playNoise(0.38, 0.44);
        break;
      case 'hurt':
        this.scheduleNote(this.sfxGain, 200 * jitter, 0.14, 'sawtooth', 0.34, 72);
        break;
      case 'pickup':
        this.scheduleNote(this.sfxGain, 587, 0.09, 'triangle', 0.3);
        setTimeout(() => this.sfxGain && this.scheduleNote(this.sfxGain, 880, 0.14, 'triangle', 0.28), 65);
        break;
      case 'levelup':
        [523, 659, 784, 1046].forEach((f, i) => {
          setTimeout(() => this.sfxGain && this.scheduleNote(this.sfxGain, f, 0.18, 'triangle', 0.34), i * 80);
        });
        break;
      case 'save':
        [659, 880, 1174].forEach((f, i) => {
          setTimeout(() => this.sfxGain && this.scheduleNote(this.sfxGain, f, 0.14, 'triangle', 0.24), i * 65);
        });
        break;
      case 'dialogue':
        this.scheduleNote(this.sfxGain, 410 * jitter, 0.045, 'square', 0.08);
        break;
      case 'ko':
        [392, 311, 246, 196].forEach((f, i) => {
          setTimeout(() => this.sfxGain && this.scheduleNote(this.sfxGain, f, 0.2, 'sawtooth', 0.28), i * 110);
        });
        break;
      case 'menu':
        this.scheduleNote(this.sfxGain, 520, 0.055, 'triangle', 0.2);
        break;
    }
  }
}

export const gameAudio = new GameAudio();
