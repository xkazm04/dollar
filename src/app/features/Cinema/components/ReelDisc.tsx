import { memo } from "react";
import type { Project } from "@/data/projects";
import { progressOf } from "../data/programme";
import { mix } from "../lib/color";
import { r1 } from "../lib/math";

const circlePath = (cx: number, cy: number, r: number) =>
  `M${(cx - r).toFixed(2)} ${cy.toFixed(2)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

const HOLES = Array.from({ length: 6 }, (_, n) => {
  const a = (n / 6) * Math.PI * 2 + Math.PI / 6;
  return { x: r1(100 + Math.cos(a) * 62), y: r1(100 + Math.sin(a) * 62) };
});
const FLANGE = circlePath(100, 100, 97) + HOLES.map((h) => circlePath(h.x, h.y, 21)).join("");
const PINS = Array.from({ length: 3 }, (_, n) => {
  const a = (n / 3) * Math.PI * 2 - Math.PI / 2;
  return { x: r1(100 + Math.cos(a) * 15), y: r1(100 + Math.sin(a) * 15) };
});

/** Chrome flange over a pack of film whose radius is the app's progress (fully wound = live). */
export const ReelDisc = memo(function ReelDisc({ project, index }: { project: Project; index: number }) {
  const acc = project.accentColor;
  const rw = 30 + 58 * (progressOf(project) / 100);
  const fl = `ds-reel-fl${index}`;
  const fm = `ds-reel-fm${index}`;
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id={fl} cx=".34" cy=".28" r=".9">
          <stop offset="0" stopColor="#fbf5e6" />
          <stop offset=".34" stopColor="#cdc4ae" />
          <stop offset=".7" stopColor="#7c7565" />
          <stop offset="1" stopColor="#2f2b25" />
        </radialGradient>
        <radialGradient id={fm}>
          <stop offset="0" stopColor="#050403" />
          <stop offset=".5" stopColor={mix(acc, "#000000", 0.8)} />
          <stop offset=".9" stopColor={mix(acc, "#000000", 0.4)} />
          <stop offset="1" stopColor={acc} />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="99" fill="#050403" />
      <circle cx="100" cy="100" r={r1(rw)} fill={`url(#${fm})`} />
      {[1, 2, 3, 4, 5].map((n) => (
        <circle key={n} cx="100" cy="100" r={r1(rw - (n * (rw - 24)) / 6)} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="1" />
      ))}
      <path d={FLANGE} fill={`url(#${fl})`} fillRule="evenodd" />
      <circle cx="100" cy="100" r="96.4" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(0,0,0,.32)" strokeWidth="1.6" />
      {HOLES.map((h) => (
        <g key={`${h.x}-${h.y}`}>
          <circle cx={h.x} cy={h.y} r="21" fill="none" stroke="rgba(0,0,0,.6)" strokeWidth="2.4" />
          <circle cx={h.x} cy={h.y} r="23" fill="none" stroke="rgba(255,250,235,.28)" strokeWidth="1.1" />
        </g>
      ))}
      <circle cx="100" cy="100" r="27" fill="#25211b" stroke="#090705" strokeWidth="2" />
      {PINS.map((p) => (
        <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r="3.2" fill="#0a0806" />
      ))}
    </svg>
  );
});
