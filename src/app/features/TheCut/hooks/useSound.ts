"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface PadNodes {
  gain: GainNode;
  sources: OscillatorNode[];
}

type AudioCtor = typeof AudioContext;

/**
 * Optional synth: a low filtered pad plus short UI clicks. Off by default; the AudioContext is created on the
 * first toggle (a user gesture) and closed on unmount.
 */
export function useSound() {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const acRef = useRef<AudioContext | null>(null);
  const padRef = useRef<PadNodes | null>(null);

  const click = useCallback((freq = 900) => {
    const ac = acRef.current;
    if (!enabledRef.current || !ac) return;
    try {
      const o = ac.createOscillator();
      const g = ac.createGain();
      const t = ac.currentTime;
      o.type = "square";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.05);
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.07);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + 0.08);
    } catch {
      /* audio is decorative */
    }
  }, []);

  const toggle = useCallback(() => {
    const on = !enabledRef.current;
    try {
      if (on) {
        if (!acRef.current) {
          const Ctor: AudioCtor | undefined =
            window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
          if (!Ctor) return;
          acRef.current = new Ctor();
        }
        const ac = acRef.current;
        void ac.resume();
        if (!padRef.current) {
          const gain = ac.createGain();
          gain.gain.value = 0;
          const lp = ac.createBiquadFilter();
          lp.type = "lowpass";
          lp.frequency.value = 220;
          const o1 = ac.createOscillator();
          const o2 = ac.createOscillator();
          const o3 = ac.createOscillator();
          o1.type = "sawtooth";
          o2.type = "sawtooth";
          o3.type = "sine";
          o1.frequency.value = 55;
          o2.frequency.value = 55.4;
          o3.frequency.value = 82.5;
          const lfo = ac.createOscillator();
          const lfoGain = ac.createGain();
          lfo.frequency.value = 0.08;
          lfoGain.gain.value = 90;
          lfo.connect(lfoGain);
          lfoGain.connect(lp.frequency);
          [o1, o2, o3].forEach((o) => o.connect(lp));
          lp.connect(gain);
          gain.connect(ac.destination);
          const sources = [o1, o2, o3, lfo];
          sources.forEach((o) => o.start());
          padRef.current = { gain, sources };
        }
        const g = padRef.current.gain.gain;
        g.cancelScheduledValues(ac.currentTime);
        g.linearRampToValueAtTime(0.05, ac.currentTime + 1.2);
        enabledRef.current = true;
        setEnabled(true);
        click(1100);
      } else {
        const ac = acRef.current;
        if (ac && padRef.current) {
          const g = padRef.current.gain.gain;
          g.cancelScheduledValues(ac.currentTime);
          g.linearRampToValueAtTime(0, ac.currentTime + 0.4);
        }
        enabledRef.current = false;
        setEnabled(false);
      }
    } catch {
      enabledRef.current = false;
      setEnabled(false);
    }
  }, [click]);

  useEffect(
    () => () => {
      padRef.current?.sources.forEach((o) => {
        try {
          o.stop();
        } catch {
          /* already stopped */
        }
      });
      padRef.current = null;
      void acRef.current?.close();
      acRef.current = null;
    },
    [],
  );

  return { enabled, toggle, click };
}
