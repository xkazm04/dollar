// Synthesised score and cut effects (WebAudio, no files). Off by default; the engine is created
// on the first user toggle so the AudioContext starts inside a gesture. Browser-only.

export interface SoundEngine {
  /** Returns the new on/off state. */
  toggle(): boolean;
  /** Scissor snip (scrubbing across a scene boundary). */
  snip(): void;
  /** Snip plus a low thud (an edit). */
  cut(): void;
  dispose(): void;
}

/** A 16-step walking bass line (Hz) at 112 bpm. */
const BASS = [73.42, 87.31, 110, 130.81, 98, 123.47, 146.83, 123.47, 130.81, 164.81, 98, 110, 110, 138.59, 164.81, 138.59];
const BPM = 112;

type AudioContextCtor = typeof AudioContext;

export function createSoundEngine(): SoundEngine | null {
  const w = window as Window & { webkitAudioContext?: AudioContextCtor };
  const AC: AudioContextCtor | undefined = window.AudioContext ?? w.webkitAudioContext;
  if (!AC) return null;

  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0.32;
  master.connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  let on = false;
  let timer: ReturnType<typeof setInterval> | null = null;
  let nextT = 0;
  let beat = 0;

  function burst(t: number, dur: number, type: BiquadFilterType, freq: number, q: number, vol: number, decay: number) {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, t + decay);
    s.connect(f);
    f.connect(g);
    g.connect(master);
    s.start(t, Math.random() * 0.5, dur);
  }

  function tone(t: number, f0: number, f1: number, type: OscillatorType, vol: number, decay: number, lowpass?: number) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + decay * 0.6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, t + decay);
    let node: AudioNode = o;
    if (lowpass) {
      const fl = ctx.createBiquadFilter();
      fl.type = "lowpass";
      fl.frequency.value = lowpass;
      o.connect(fl);
      node = fl;
    }
    node.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + decay + 0.05);
  }

  function snip() {
    if (!on) return;
    const t = ctx.currentTime + 0.01;
    burst(t, 0.05, "highpass", 3200, 0.7, 0.5, 0.045);
    burst(t + 0.075, 0.05, "highpass", 3800, 0.7, 0.42, 0.04);
  }

  function cut() {
    if (!on) return;
    const t = ctx.currentTime + 0.01;
    snip();
    tone(t + 0.16, 120, 46, "sine", 0.75, 0.32);
    burst(t + 0.16, 0.2, "lowpass", 900, 0.8, 0.25, 0.18);
  }

  /** Look-ahead scheduler: queue every beat that falls within the next 250 ms. */
  function schedule() {
    const spb = 60 / BPM;
    while (nextT < ctx.currentTime + 0.25) {
      const t = nextT;
      const b = beat % 16;
      tone(t, BASS[b], 0, "triangle", 0.42, spb * 0.9, 650);
      burst(t, 0.3, "bandpass", 7200, 1.6, 0.1, 0.28);
      if (b % 2 === 1) {
        burst(t + spb * 0.66, 0.2, "bandpass", 7600, 1.6, 0.07, 0.18);
        burst(t, 0.06, "highpass", 8000, 0.8, 0.07, 0.04);
      }
      nextT += spb;
      beat++;
    }
  }

  function stopScore() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  const safe = (fn: () => void) => () => {
    try {
      fn();
    } catch {
      /* audio is decorative; never let it break the page */
    }
  };

  return {
    toggle() {
      try {
        if (!on) {
          void ctx.resume();
          on = true;
          nextT = ctx.currentTime + 0.1;
          beat = 0;
          timer = setInterval(schedule, 60);
          cut();
        } else {
          on = false;
          stopScore();
        }
      } catch {
        on = false;
        stopScore();
      }
      return on;
    },
    snip: safe(snip),
    cut: safe(cut),
    dispose() {
      on = false;
      stopScore();
      void ctx.close().catch(() => undefined);
    },
  };
}
