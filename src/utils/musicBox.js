// Polyphonic Web Audio API Birthday Songs Player (no external audio dependencies)

const SONGS = [
  {
    id: "happy-birthday",
    title: "Happy Birthday to You",
    tempoMs: 410,
    notes: [
      [261.63, 174.61, 0.75],
      [261.63, 174.61, 0.25],
      [293.66, 174.61, 1.0],
      [261.63, 174.61, 1.0],
      [349.23, 220.0, 1.0],
      [329.63, 196.0, 2.0],

      [261.63, 196.0, 0.75],
      [261.63, 196.0, 0.25],
      [293.66, 196.0, 1.0],
      [261.63, 196.0, 1.0],
      [392.0, 233.08, 1.0],
      [349.23, 220.0, 2.0],

      [261.63, 174.61, 0.75],
      [261.63, 174.61, 0.25],
      [523.25, 261.63, 1.0],
      [440.0, 220.0, 1.0],
      [349.23, 174.61, 1.0],
      [329.63, 196.0, 1.0],
      [293.66, 174.61, 1.5],

      [466.16, 233.08, 0.75],
      [466.16, 233.08, 0.25],
      [440.0, 220.0, 1.0],
      [349.23, 174.61, 1.0],
      [392.0, 196.0, 1.0],
      [349.23, 174.61, 2.4],
    ],
  },
  {
    id: "celebration-waltz",
    title: "Celebration Waltz",
    tempoMs: 360,
    notes: [
      [392.0, 261.63, 1.0],
      [440.0, 261.63, 1.0],
      [493.88, 246.94, 1.0],
      [523.25, 261.63, 2.0],
      [392.0, 261.63, 1.0],

      [440.0, 220.0, 1.0],
      [493.88, 246.94, 1.0],
      [523.25, 261.63, 1.0],
      [587.33, 293.66, 2.0],
      [523.25, 261.63, 1.0],

      [659.25, 329.63, 1.5],
      [587.33, 293.66, 0.5],
      [523.25, 261.63, 1.0],
      [493.88, 246.94, 1.0],
      [440.0, 220.0, 1.0],
      [392.0, 196.0, 1.0],

      [440.0, 220.0, 1.0],
      [493.88, 246.94, 1.0],
      [523.25, 261.63, 3.0],
    ],
  },
  {
    id: "warm-blessing",
    title: "Warm Birthday Serenade",
    tempoMs: 440,
    notes: [
      [329.63, 220.0, 1.0],
      [392.0, 246.94, 1.0],
      [440.0, 261.63, 1.5],
      [392.0, 246.94, 0.5],
      [329.63, 220.0, 1.5],
      [293.66, 196.0, 0.5],

      [261.63, 174.61, 1.0],
      [293.66, 196.0, 1.0],
      [329.63, 220.0, 2.0],

      [392.0, 246.94, 1.0],
      [440.0, 261.63, 1.0],
      [523.25, 329.63, 1.5],
      [493.88, 293.66, 0.5],
      [440.0, 261.63, 1.0],
      [392.0, 246.94, 1.0],

      [329.63, 220.0, 1.0],
      [293.66, 196.0, 1.0],
      [261.63, 174.61, 2.5],
    ],
  },
];

class BirthdayMusicBox {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;
    this.trackIndex = 0;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      trackIndex: this.trackIndex,
      trackTitle: SONGS[this.trackIndex].title,
      totalTracks: SONGS.length,
    };
  }

  playTone(melodyFreq, harmonyFreq, durationSec) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const leadGain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(melodyFreq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(melodyFreq * 2, now);
    overtoneGain.gain.setValueAtTime(0.06, now);

    leadGain.gain.setValueAtTime(0.0001, now);
    leadGain.gain.exponentialRampToValueAtTime(0.095, now + 0.035);
    leadGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.96);

    osc.connect(leadGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(leadGain);
    leadGain.connect(this.ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec);
    overtone.stop(now + durationSec);

    if (harmonyFreq) {
      const harm = this.ctx.createOscillator();
      const harmGain = this.ctx.createGain();
      harm.type = "sine";
      harm.frequency.setValueAtTime(harmonyFreq, now);

      harmGain.gain.setValueAtTime(0.0001, now);
      harmGain.gain.exponentialRampToValueAtTime(0.035, now + 0.05);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.92);

      harm.connect(harmGain);
      harmGain.connect(this.ctx.destination);
      harm.start(now);
      harm.stop(now + durationSec);
    }
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const song = SONGS[this.trackIndex];
    const [melodyFreq, harmonyFreq, beats] = song.notes[this.step];
    const durationMs = beats * song.tempoMs;

    this.playTone(melodyFreq, harmonyFreq, Math.max(0.35, durationMs / 1000));

    this.step += 1;
    if (this.step >= song.notes.length) {
      this.step = 0;
      this.trackIndex = (this.trackIndex + 1) % SONGS.length;
      this.notify();
    }

    this.timer = window.setTimeout(() => this.scheduleNext(), durationMs);
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return true;
  }

  start() {
    if (this.isPlaying) return;
    if (!this.ensureContext()) return;
    this.isPlaying = true;
    this.notify();
    this.scheduleNext();
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.notify();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  nextTrack() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.step = 0;
    this.trackIndex = (this.trackIndex + 1) % SONGS.length;
    this.notify();
    if (this.isPlaying) {
      this.scheduleNext();
    } else {
      this.start();
    }
  }
}

export const musicBox = new BirthdayMusicBox();
