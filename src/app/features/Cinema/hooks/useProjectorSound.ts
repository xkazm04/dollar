import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/** Synthesised booth sounds (room tone, 24 fps shutter clatter, thunks, ticks, a whoosh). Off by default. */
export interface ProjectorSound {
  on: boolean;
  toggle: () => void;
  /** shutter clatter while a reel is projecting */
  projector: (running: boolean) => void;
  thunk: () => void;
  tick: (big?: boolean) => void;
  whoosh: () => void;
}

interface Graph {
  ac: AudioContext;
  master: GainNode;
  clatter: GainNode;
}

function noiseBuffer(ac: AudioContext, seconds: number, brown: boolean) {
  const b = ac.createBuffer(1, Math.floor(ac.sampleRate * seconds), ac.sampleRate);
  const d = b.getChannelData(0);
  let last = 0;
  for (let n = 0; n < d.length; n++) {
    const w = Math.random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * w) / 1.02;
      d[n] = last * 3.4;
    } else d[n] = w;
  }
  return b;
}

function buildGraph(): Graph | null {
  const Ctor: typeof AudioContext | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    const ac = new Ctor();
    const master = ac.createGain();
    master.gain.value = 0;
    master.connect(ac.destination);
    // low room tone
    const room = ac.createBufferSource();
    room.buffer = noiseBuffer(ac, 2, true);
    room.loop = true;
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 240;
    const rg = ac.createGain();
    rg.gain.value = 0.35;
    room.connect(lp).connect(rg).connect(master);
    room.start();
    // one second of 24 fps shutter clatter, looped
    const cb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const cd = cb.getChannelData(0);
    for (let q = 0; q < 24; q++) {
      const s0 = Math.floor((q / 24) * ac.sampleRate);
      for (let z = 0; z < 380; z++) cd[s0 + z] += (Math.random() * 2 - 1) * Math.exp(-z / 62);
    }
    const src = ac.createBufferSource();
    src.buffer = cb;
    src.loop = true;
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1700;
    bp.Q.value = 0.7;
    const clatter = ac.createGain();
    clatter.gain.value = 0;
    src.connect(bp).connect(clatter).connect(master);
    src.start();
    return { ac, master, clatter };
  } catch {
    return null;
  }
}

export function useProjectorSound(): ProjectorSound {
  const [on, setOn] = useState(false);
  const graph = useRef<Graph | null>(null);
  const onRef = useRef(false);
  const running = useRef(false);

  useEffect(
    () => () => {
      graph.current?.ac.close().catch(() => undefined);
      graph.current = null;
    },
    [],
  );

  const burst = useCallback((f0: number, f1: number, len: number, vol: number, type: OscillatorType = "sine") => {
    const gr = graph.current;
    if (!gr || !onRef.current) return;
    const t = gr.ac.currentTime;
    const o = gr.ac.createOscillator();
    const g = gr.ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(gr.master);
    o.start(t);
    o.stop(t + len + 0.02);
  }, []);

  const projector = useCallback((v: boolean) => {
    running.current = v;
    const gr = graph.current;
    if (!gr) return;
    const level = v && onRef.current ? 0.1 : 0;
    gr.clatter.gain.linearRampToValueAtTime(level, gr.ac.currentTime + 0.5);
  }, []);

  const toggle = useCallback(() => {
    const next = !onRef.current;
    if (next) {
      graph.current ??= buildGraph();
      const gr = graph.current;
      if (!gr) return;
      onRef.current = true;
      gr.ac.resume().catch(() => undefined);
      gr.master.gain.linearRampToValueAtTime(0.55, gr.ac.currentTime + 0.5);
      if (running.current) projector(true);
    } else {
      onRef.current = false;
      const gr = graph.current;
      if (gr) gr.master.gain.linearRampToValueAtTime(0, gr.ac.currentTime + 0.25);
    }
    setOn(next);
  }, [projector]);

  const whoosh = useCallback(() => {
    const gr = graph.current;
    if (!gr || !onRef.current) return;
    const t = gr.ac.currentTime;
    const s = gr.ac.createBufferSource();
    s.buffer = noiseBuffer(gr.ac, 1.2, false);
    const f = gr.ac.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = 0.8;
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(2400, t + 0.9);
    const g = gr.ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    s.connect(f).connect(g).connect(gr.master);
    s.start(t);
    s.stop(t + 1.2);
  }, []);

  return useMemo(
    () => ({
      on,
      toggle,
      projector,
      thunk: () => burst(110, 38, 0.32, 0.5),
      tick: (big?: boolean) => burst(big ? 900 : 1500, big ? 500 : 1100, 0.05, big ? 0.14 : 0.05, "square"),
      whoosh,
    }),
    [on, toggle, projector, burst, whoosh],
  );
}
