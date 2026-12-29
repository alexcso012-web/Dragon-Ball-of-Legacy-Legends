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
  origin_night: {
    bpm: 68,
    wave: 'sine',
    bassWave: 'triangle',
    melody: [
      [64, 2], [67, 1], [71, 1], [69, 3], [0, 1],
      [64, 1.5], [67, 0.5], [72, 2], [71, 3], [0, 1],
      [69, 2], [67, 1], [64, 1], [62, 3], [0, 1],
      [64, 2], [66, 1], [67, 1], [64, 4],
    ],
    bass: [
      [40, 4], [45, 4], [48, 4], [47, 4],
      [45, 4], [43, 4], [40, 4], [40, 4],
    ],
  },
  childhood: {
    bpm: 88,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [
      [67, 1], [71, 1], [74, 1.5], [76, 0.5], [74, 2], [72, 1], [71, 1],
      [69, 2], [71, 1], [72, 1], [67, 3], [0, 1],
      [72, 1], [74, 1], [76, 1.5], [79, 0.5], [76, 2], [74, 1], [72, 1],
      [71, 2], [69, 2], [67, 4],
    ],
    bass: [
      [43, 4], [47, 4], [48, 4], [43, 4],
      [48, 4], [43, 4], [45, 4], [43, 4],
    ],
  },
  pod_tension: {
    bpm: 112,
    wave: 'sawtooth',
    bassWave: 'triangle',
    melody: [
      [52, 0.5], [0, 0.5], [55, 0.5], [0, 0.5], [59, 1], [58, 1],
      [57, 0.5], [0, 0.5], [55, 1], [52, 2],
      [52, 0.5], [55, 0.5], [59, 0.5], [64, 0.5], [63, 1.5], [62, 0.5],
      [59, 2], [0, 2],
    ],
    bass: [
      [28, 2], [28, 2], [33, 2], [31, 2],
      [28, 2], [30, 2], [31, 2], [28, 2],
    ],
  },
  aftermath: {
    bpm: 64,
    wave: 'sine',
    bassWave: 'sine',
    melody: [
      [64, 3], [0, 1], [62, 2], [60, 2],
      [59, 3], [0, 1], [57, 4],
      [60, 2], [62, 2], [64, 3], [0, 1],
      [57, 4], [0, 2],
    ],
    bass: [
      [45, 4], [43, 4], [41, 4], [40, 4],
      [45, 4], [41, 4], [45, 4],
    ],
  },
  king_kai: {
    bpm: 126,
    wave: 'triangle',
    bassWave: 'triangle',
    melody: [
      [69, 0.5], [71, 0.5], [74, 1], [76, 1], [74, 1],
      [71, 0.5], [69, 0.5], [66, 2],
      [69, 0.5], [71, 0.5], [74, 1], [78, 1], [76, 1],
      [74, 2], [0, 2],
    ],
    bass: [
      [38, 2], [43, 2], [45, 2], [38, 2],
      [38, 2], [42, 2], [45, 2], [38, 2],
    ],
  },
  space_voyage: {
    bpm: 96,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [
      [60, 1], [67, 1], [72, 1.5], [71, 0.5], [67, 2],
      [65, 1], [69, 1], [74, 2], [0, 1],
      [64, 1], [67, 1], [71, 1.5], [72, 0.5], [67, 2],
      [62, 2], [60, 2],
    ],
    bass: [
      [36, 4], [41, 4], [40, 4], [43, 4],
    ],
  },
  namek: {
    bpm: 114,
    wave: 'square',
    bassWave: 'triangle',
    melody: [
      [66, 0.5], [69, 0.5], [73, 1], [74, 1], [73, 0.5], [69, 0.5],
      [68, 1.5], [64, 0.5], [66, 2],
      [69, 0.5], [73, 0.5], [76, 1], [74, 1], [73, 1],
      [71, 2], [0, 2],
    ],
    bass: [
      [42, 2], [45, 2], [40, 2], [42, 2],
      [45, 2], [47, 2], [44, 2], [42, 2],
    ],
  },
  ginyu: {
    bpm: 146,
    wave: 'square',
    bassWave: 'sawtooth',
    melody: [
      [62, 0.5], [62, 0.5], [65, 0.5], [69, 0.5], [67, 0.5], [65, 0.5], [64, 1],
      [62, 0.5], [67, 0.5], [70, 1], [69, 1], [67, 1],
      [65, 0.5], [69, 0.5], [74, 1], [72, 1], [70, 1],
      [69, 2], [0, 2],
    ],
    bass: [
      [38, 0.5], [38, 0.5], [41, 1], [43, 1], [38, 1],
      [36, 1], [40, 1], [41, 1], [43, 1],
    ],
  },
  frieza: {
    bpm: 156,
    wave: 'sawtooth',
    bassWave: 'sawtooth',
    melody: [
      [51, 0.5], [54, 0.5], [58, 0.5], [61, 0.5], [60, 0.5], [58, 0.5], [54, 1],
      [53, 0.5], [56, 0.5], [60, 0.5], [63, 0.5], [62, 1], [58, 1],
      [54, 0.5], [58, 0.5], [63, 0.5], [66, 0.5], [65, 1], [63, 1],
      [62, 2], [0, 2],
    ],
    bass: [
      [27, 0.5], [27, 0.5], [27, 0.5], [27, 0.5], [30, 1], [31, 1],
      [29, 0.5], [29, 0.5], [32, 1], [34, 1], [27, 1],
    ],
  },
  lssj: {
    bpm: 170,
    wave: 'sawtooth',
    bassWave: 'sawtooth',
    melody: [
      [57, 0.5], [64, 0.5], [69, 0.5], [72, 0.5], [76, 1], [74, 0.5], [72, 0.5],
      [69, 0.5], [72, 0.5], [76, 0.5], [79, 0.5], [81, 1.5], [79, 0.5],
      [76, 0.5], [74, 0.5], [72, 0.5], [69, 0.5], [71, 1], [72, 1],
      [76, 2], [0, 2],
    ],
    bass: [
      [33, 0.5], [33, 0.5], [36, 0.5], [38, 0.5], [40, 1], [33, 1],
      [33, 0.5], [36, 0.5], [40, 0.5], [43, 0.5], [45, 2],
    ],
  },
  epilogue: {
    bpm: 84,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [
      [67, 1.5], [71, 0.5], [74, 2],
      [76, 1], [74, 1], [71, 2],
      [72, 1.5], [74, 0.5], [76, 2],
      [79, 3], [0, 1],
      [74, 1.5], [72, 0.5], [71, 2],
      [69, 2], [67, 2],
    ],
    bass: [
      [43, 4], [47, 4], [48, 4], [50, 4],
      [45, 4], [43, 4],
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
  private ambienceKind: 'night_forest' | 'indoor_warm' | 'none' = 'none';
  private ambienceTimer: number | null = null;
  private ambienceTick = 0;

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
    this.setAmbience('none');
  }

  setAmbience(kind: 'night_forest' | 'indoor_warm' | 'none') {
    this.ambienceKind = kind;
    if (kind === 'none') {
      if (this.ambienceTimer !== null) {
        window.clearInterval(this.ambienceTimer);
        this.ambienceTimer = null;
      }
      return;
    }
    if (this.ambienceTimer !== null) return;
    this.ambienceTick = 0;
    this.ambienceTimer = window.setInterval(() => {
      if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
      this.ambienceTick += 1;
      if (this.ambienceKind === 'night_forest') {
        // Gentle cricket chirp pattern
        if (this.ambienceTick % 4 === 0 || this.ambienceTick % 7 === 0) {
          const base = 3850 + Math.random() * 420;
          this.scheduleNote(this.sfxGain, base, 0.04, 'sine', 0.028);
          setTimeout(() => {
            if (this.ctx && this.sfxGain && !this.muted && this.ctx.state === 'running') {
              this.scheduleNote(this.sfxGain, base + 60, 0.038, 'sine', 0.022);
            }
          }, 55);
        }
        // Subtle night wind whisper
        if (this.ambienceTick % 13 === 0) {
          this.playNoise(0.85, 0.022);
        }
      } else if (this.ambienceKind === 'indoor_warm') {
        // Soft hearth crackle pop occasionally
        if (this.ambienceTick % 9 === 0) {
          this.playNoise(0.035, 0.028);
        }
      }
    }, 520);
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
      case 'pod_whistle':
        this.scheduleNote(this.sfxGain, 1180, 0.95, 'sawtooth', 0.14, 130);
        this.playNoise(0.95, 0.22);
        break;
      case 'pod_crash':
        this.scheduleNote(this.sfxGain, 95, 0.72, 'sawtooth', 0.5, 24);
        this.scheduleNote(this.sfxGain, 64, 0.85, 'square', 0.34, 20);
        this.playNoise(0.85, 0.52);
        break;
      case 'baby_cry':
        this.scheduleNote(this.sfxGain, 690, 0.16, 'triangle', 0.16, 860);
        setTimeout(() => {
          if (this.ctx && this.sfxGain && !this.muted && this.ctx.state === 'running') {
            this.scheduleNote(this.sfxGain, 810, 0.22, 'triangle', 0.14, 620);
          }
        }, 170);
        setTimeout(() => {
          if (this.ctx && this.sfxGain && !this.muted && this.ctx.state === 'running') {
            this.scheduleNote(this.sfxGain, 730, 0.2, 'triangle', 0.13, 580);
          }
        }, 420);
        break;
      case 'baby_giggle':
        [620, 740, 880, 790].forEach((f, i) => {
          setTimeout(() => {
            if (this.ctx && this.sfxGain && !this.muted && this.ctx.state === 'running') {
              this.scheduleNote(this.sfxGain, f, 0.08, 'sine', 0.15, f + 90);
            }
          }, i * 85);
        });
        break;
      case 'footstep':
        this.playNoise(0.045, 0.08);
        break;
      case 'chime':
        [523, 659, 784].forEach((f, i) => {
          setTimeout(() => {
            if (this.ctx && this.sfxGain && !this.muted && this.ctx.state === 'running') {
              this.scheduleNote(this.sfxGain, f, 0.28, 'sine', 0.14);
            }
          }, i * 95);
        });
        break;
      case 'thunder':
        this.scheduleNote(this.sfxGain, 88, 0.65, 'sawtooth', 0.28, 32);
        this.playNoise(0.7, 0.28);
        break;
      case 'kaioken':
        this.scheduleNote(this.sfxGain, 160, 0.48, 'sawtooth', 0.44, 620);
        this.scheduleNote(this.sfxGain, 240, 0.42, 'square', 0.3, 880);
        this.playNoise(0.4, 0.36);
        break;
      case 'death_beam':
        this.scheduleNote(this.sfxGain, 1480, 0.18, 'sawtooth', 0.4, 290);
        this.playNoise(0.14, 0.28);
        break;
      case 'genkidama':
        this.scheduleNote(this.sfxGain, 220, 0.9, 'triangle', 0.36, 440);
        this.scheduleNote(this.sfxGain, 330, 0.9, 'sine', 0.28, 660);
        this.playNoise(0.7, 0.24);
        break;
      case 'power_up_lssj':
        this.scheduleNote(this.sfxGain, 98, 0.95, 'sawtooth', 0.48, 640);
        this.scheduleNote(this.sfxGain, 196, 0.95, 'square', 0.36, 980);
        this.playNoise(0.95, 0.46);
        break;
      case 'ship_launch':
        this.scheduleNote(this.sfxGain, 110, 0.85, 'sawtooth', 0.34, 420);
        this.playNoise(0.9, 0.48);
        break;
      case 'porunga_roar':
        this.scheduleNote(this.sfxGain, 76, 0.95, 'sawtooth', 0.42, 48);
        this.playNoise(0.85, 0.35);
        break;
    }
  }
}

export const gameAudio = new GameAudio();
