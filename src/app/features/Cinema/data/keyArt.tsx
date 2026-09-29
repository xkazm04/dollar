// Stylised key art for the apps without a screenshot (all but Hyper).
// Every frame is a procedural title card, not a screenshot, and is labelled as such.
import { createElement, type CSSProperties, type ReactNode } from "react";
import { mix, rgba } from "../lib/color";
import { r1, seeded } from "../lib/math";

export const ART_W = 1200;
export const ART_H = 500;
const W = ART_W;
const H = ART_H;
const MONO = "ui-monospace,Consolas,monospace";
const TAU = Math.PI * 2;

interface ArtProps {
  /** accent colour */
  c: string;
  /** unique id prefix for gradients */
  u: string;
  /** class applied to animated audio bars */
  barClass: string;
}

type ArtFn = (props: ArtProps) => ReactNode;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Vibeman({ c }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.55);
  const rings: [number, number, number][] = [
    [96, 26, 3],
    [168, 38, 4],
    [246, 54, 5],
  ];
  const R = seeded(7);
  const margin = range(9).map((i) => ({ i, w: 90 + R() * 200, ind: (i % 3) * 26, add: i === 4 }));
  return (
    <>
      <g transform="translate(780 250) rotate(-16) scale(1 .58)">
        {rings.map(([r, dur, n], k) => (
          <g key={k}>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from={k % 2 ? 360 : 0}
              to={k % 2 ? 0 : 360}
              dur={`${dur}s`}
              repeatCount="indefinite"
            />
            <circle r={r} fill="none" stroke={rgba(c, 0.5)} strokeWidth="2" />
            {range(n).map((i) => {
              const a = (i / n) * TAU + k;
              const x = r1(Math.cos(a) * r);
              const y = r1(Math.sin(a) * r);
              return (
                <g key={i}>
                  <line x1={x} y1={y} x2="0" y2="0" stroke={rgba(lite, 0.22)} strokeWidth="1.4" />
                  <circle cx={x} cy={y} r="14" fill={rgba(c, 0.25)} />
                  <circle cx={x} cy={y} r="6.5" fill={lite} />
                </g>
              );
            })}
          </g>
        ))}
      </g>
      <circle cx="780" cy="250" r="86" fill={rgba(c, 0.22)} />
      <circle cx="780" cy="250" r="30" fill={rgba(lite, 0.95)} />
      <path d="M766 250l10 10 20-22" fill="none" stroke={mix(c, "#000000", 0.6)} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {margin.map(({ i, w, ind, add }) => (
        <g key={i}>
          <rect x={92 + ind} y={96 + i * 34} width={Math.round(w)} height="10" rx="5" fill={add ? rgba(lite, 0.9) : "rgba(255,255,255,.16)"} />
          {add && <rect x="70" y={96 + i * 34 - 6} width="4" height="22" rx="2" fill={lite} />}
        </g>
      ))}
    </>
  );
}

function BillPilot({ c, u }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.55);
  const R = seeded(21);
  const streaks = range(14).map((k) => {
    const x = 520 + R() * 640;
    const y1 = 30 + R() * 450;
    const l = 70 + R() * 200;
    return { k, x, y1, l, w: r1(1 + R() * 2) };
  });
  return (
    <>
      {streaks.map(({ k, x, y1, l, w }) => (
        <line key={k} x1={Math.round(x)} y1={Math.round(y1)} x2={Math.round(x - l)} y2={Math.round(y1 + l * 0.3)} stroke={`url(#fd${u})`} strokeWidth={w} opacity=".5" />
      ))}
      <g transform="rotate(-8 430 250)">
        <rect x="300" y="-60" width="260" height="640" rx="6" fill="#f2eee4" opacity=".93" />
        {range(12).map((i) => {
          const y = 20 + i * 40;
          const hot = i === 5;
          return (
            <g key={i}>
              <rect x="326" y={y} width={80 + ((i * 37) % 90)} height="9" rx="4.5" fill="rgba(20,16,10,.45)" />
              <rect x={470 - ((i * 13) % 26)} y={y} width="64" height="9" rx="4.5" fill={hot ? c : "rgba(20,16,10,.3)"} />
              {hot && (
                <>
                  <rect x="316" y={y - 12} width="234" height="33" rx="6" fill="none" stroke={c} strokeWidth="2.5" />
                  <path d={`M528 ${y + 5}l7 7 12-14`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
                </>
              )}
            </g>
          );
        })}
      </g>
      <path d="M600 440C700 400 760 300 890 200" fill="none" stroke={rgba(lite, 0.7)} strokeWidth="2.5" strokeDasharray="3 12" strokeLinecap="round">
        <animate attributeName="stroke-dashoffset" from="0" to="-60" dur="2.4s" repeatCount="indefinite" />
      </path>
      <g transform="translate(900 178) rotate(-32)">
        <path d="M0 0L150-44 96 46 74 14z" fill={lite} />
        <path d="M74 14L150-44" stroke={mix(c, "#000000", 0.5)} strokeWidth="3" fill="none" />
        <path d="M0 0l74 14L60 62z" fill={rgba(lite, 0.55)} />
      </g>
    </>
  );
}

function TimePulse({ c }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.5);
  const cx = 800;
  const cy = 250;
  const sweepEnd = `${r1(cx + 172 * Math.sin(1))} ${r1(cy - 172 * Math.cos(1))}`;
  return (
    <>
      {range(60).map((i) => {
        const a = (i / 60) * TAU;
        const big = i % 5 === 0;
        const ra = big ? 150 : 160;
        return (
          <line
            key={i}
            x1={r1(cx + Math.cos(a) * ra)}
            y1={r1(cy + Math.sin(a) * ra)}
            x2={r1(cx + Math.cos(a) * 176)}
            y2={r1(cy + Math.sin(a) * 176)}
            stroke={big ? lite : "rgba(255,255,255,.35)"}
            strokeWidth={big ? 3 : 1.4}
          />
        );
      })}
      <circle cx={cx} cy={cy} r="128" fill="none" stroke={rgba(c, 0.35)} strokeWidth="14" strokeDasharray="520 400" transform={`rotate(-90 ${cx} ${cy})`} />
      <g>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="9s" repeatCount="indefinite" />
        <path d={`M${cx} ${cy}L${cx} ${cy - 172}A172 172 0 0 1 ${sweepEnd}Z`} fill={rgba(c, 0.32)} />
        <line x1={cx} y1={cy} x2={cx} y2={cy - 176} stroke={lite} strokeWidth="3" strokeLinecap="round" />
      </g>
      {range(3).map((k) => (
        <circle key={k} cx={cx} cy={cy} r="40" fill="none" stroke={lite} strokeWidth="2">
          <animate attributeName="r" from="30" to="250" dur="4.2s" begin={`${k * 1.4}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" from=".7" to="0" dur="4.2s" begin={`${k * 1.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <path
        d="M60 250H560l16 0 14-62 24 128 18-96 12 30H1140"
        fill="none"
        stroke={lite}
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset="1"
      >
        <animate attributeName="stroke-dashoffset" values="1;0;0;-1" keyTimes="0;.55;.8;1" dur="4s" repeatCount="indefinite" />
      </path>
      <circle cx={cx} cy={cy} r="9" fill={lite} />
    </>
  );
}

function AidioGen({ c, u, barClass }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.5);
  const R = seeded(33);
  const x0 = 96;
  const gap = 13.6;
  const play = 700;
  const bars = range(78).map((i) => {
    const x = x0 + i * gap;
    const h = 26 + 170 * Math.abs(Math.sin(i * 0.31) * Math.sin(i * 0.07 + 1)) + R() * 46;
    const h2 = 20 + 130 * Math.abs(Math.sin(i * 0.19 + 2) * Math.cos(i * 0.05));
    return { i, x, h, h2, played: x < play };
  });
  return (
    <>
      {bars.map(({ i, x, h, h2, played }) => (
        <g key={i}>
          <rect
            className={barClass}
            style={{ "--i": i } as CSSProperties}
            x={r1(x)}
            y={r1(250 - h / 2)}
            width="7"
            height={r1(h)}
            rx="3.5"
            fill={played ? lite : rgba(c, 0.42)}
          />
          {i % 2 === 0 && <rect x={r1(x + 2)} y={r1(250 - h2 / 2)} width="3" height={r1(h2)} rx="1.5" fill="rgba(255,255,255,.22)" />}
        </g>
      ))}
      <rect x={play - 30} y="30" width="60" height="440" fill={`url(#gl${u})`} opacity=".9" />
      <rect x={play - 1.5} y="52" width="3" height="396" rx="1.5" fill="#fff" />
      <path d={`M${play - 10} 40h20l-10 14z`} fill="#fff" />
      <line x1="70" y1="250" x2="1130" y2="250" stroke="rgba(255,255,255,.2)" strokeWidth="1" />
    </>
  );
}

function AjKju({ c }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.55);
  const R = seeded(51);
  const pts = range(13).map((i) => {
    const a = i * 2.399;
    const r = 70 + 34 * Math.sqrt(i) * 3.4;
    return [800 + Math.cos(a) * r * 1.35, 250 + Math.sin(a) * r * 0.78] as const;
  });
  const links: { key: string; a: readonly [number, number]; b: readonly [number, number]; dur: string }[] = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d < 230) links.push({ key: `${i}-${j}`, a: pts[i], b: pts[j], dur: `${r1(2 + R() * 2)}s` });
    }
  }
  const [hx, hy] = pts[0];
  return (
    <>
      {links.map(({ key, a, b, dur }) => (
        <line key={key} x1={Math.round(a[0])} y1={Math.round(a[1])} x2={Math.round(b[0])} y2={Math.round(b[1])} stroke={rgba(lite, 0.32)} strokeWidth="2" strokeDasharray="6 8">
          <animate attributeName="stroke-dashoffset" from="0" to="-56" dur={dur} repeatCount="indefinite" />
        </line>
      ))}
      {pts.slice(1).map(([x, y], k) => (
        <g key={k}>
          <circle cx={Math.round(x)} cy={Math.round(y)} r="27" fill={rgba(c, 0.28)} stroke={rgba(lite, 0.6)} strokeWidth="2" />
          <circle cx={Math.round(x)} cy={Math.round(y - 6)} r="8" fill={lite} />
          <path d={`M${Math.round(x - 14)} ${Math.round(y + 17)}a14 12 0 0 1 28 0`} fill={lite} />
        </g>
      ))}
      <g transform={`translate(${Math.round(hx - 110)} ${Math.round(hy - 66)})`}>
        <rect width="220" height="132" rx="16" fill="#f2eee4" />
        <circle cx="46" cy="46" r="20" fill={c} />
        <rect x="82" y="32" width="102" height="10" rx="5" fill="rgba(20,16,10,.7)" />
        <rect x="82" y="54" width="70" height="8" rx="4" fill="rgba(20,16,10,.35)" />
        <rect x="26" y="88" width="168" height="8" rx="4" fill="rgba(20,16,10,.22)" />
        <rect x="26" y="104" width="120" height="8" rx="4" fill={rgba(c, 0.8)} />
      </g>
    </>
  );
}

function PaperCraft({ c }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.7);
  return (
    <>
      {[-30, -15, 0, 15, 30].map((a, k) => (
        <g key={k} transform={`translate(${770 + a * 4.4} 262) rotate(${a})`}>
          <rect x="-100" y="-142" width="200" height="284" rx="9" fill={`rgba(255,255,255,${r1((0.09 + k * 0.035) * 100) / 100})`} stroke="rgba(255,255,255,.4)" strokeWidth="1.6" />
          {k === 4 && (
            <>
              <path d="M40-142h60v60z" fill="rgba(255,255,255,.34)" />
              <path d="M40-142v60h60" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.5" />
              {range(9).map((i) => (
                <rect key={i} x="-70" y={-90 + i * 24} width={i % 4 === 3 ? 90 : 140} height="7" rx="3.5" fill="rgba(255,255,255,.5)" />
              ))}
              <rect x="-72" y="34" width="144" height="26" rx="4" fill={rgba(lite, 0.28)} />
            </>
          )}
        </g>
      ))}
      <path d="M520 470L1030 40" stroke={lite} strokeWidth="3" strokeDasharray="14 10" strokeLinecap="round" fill="none">
        <animate attributeName="stroke-dashoffset" from="0" to="-96" dur="3s" repeatCount="indefinite" />
      </path>
      <g transform="translate(1030 40) rotate(-49)" fill="none" stroke={lite} strokeWidth="3" strokeLinecap="round">
        <circle cx="-8" cy="-14" r="9" />
        <circle cx="-8" cy="14" r="9" />
        <path d="M0-10l44 16M0 10l44-16" />
      </g>
    </>
  );
}

function Postmaniac({ c, u }: ArtProps) {
  const R = seeded(77);
  const lines = range(16).map((i) => {
    const y = 40 + R() * 420;
    const l = 160 + R() * 380;
    const x = 230 + R() * 140;
    const w = r1(1 + R() * 2.4);
    const o = Math.round((0.25 + R() * 0.5) * 100) / 100;
    const dur = r1(2.5 + R() * 2);
    return { i, y: Math.round(y), x: Math.round(x), x2: Math.round(x + l), w, o, dur };
  });
  const envelopes: [number, number, number, number][] = [
    [970, 130, 0.42, 0.45],
    [900, 400, 0.34, 0.35],
  ];
  return (
    <>
      {lines.map(({ i, y, x, x2, w, o, dur }) => (
        <line key={i} x1={x} y1={y} x2={x2} y2={y} stroke={`url(#fd${u})`} strokeWidth={w} opacity={o}>
          <animate attributeName="x1" values={`${x};${x + 60};${x}`} dur={`${dur}s`} repeatCount="indefinite" />
        </line>
      ))}
      {envelopes.map(([x, y, s, o]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(-8) scale(${s})`} opacity={o}>
          <rect x="-165" y="-105" width="330" height="210" rx="12" fill="#f4f1ea" />
          <path d="M-165-105L0 20 165-105" fill="none" stroke="rgba(20,16,10,.4)" strokeWidth="6" />
        </g>
      ))}
      <g transform="translate(760 250) rotate(-8)">
        <rect x="-176" y="-116" width="352" height="232" rx="14" fill="#f4f1ea" />
        <rect x="-176" y="-116" width="352" height="232" rx="14" fill="none" stroke={c} strokeWidth="9" strokeDasharray="26 26" />
        <rect x="-158" y="-98" width="316" height="196" rx="8" fill="#f4f1ea" />
        <path d="M-158-98L0 24 158-98" fill="none" stroke="rgba(20,16,10,.35)" strokeWidth="4" />
        <rect x="98" y="-84" width="46" height="58" rx="3" fill={c} />
        <rect x="104" y="-78" width="34" height="46" rx="2" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="2" strokeDasharray="4 3" />
        <rect x="-120" y="44" width="150" height="9" rx="4.5" fill="rgba(20,16,10,.5)" />
        <rect x="-120" y="64" width="110" height="9" rx="4.5" fill="rgba(20,16,10,.3)" />
      </g>
    </>
  );
}

function MouseOfCards({ c }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.5);
  const faces = ["♥", "♦", "♠", "♣", "♥"];
  const ear = mix(c, "#ffffff", 0.55);
  return (
    <>
      <g transform="translate(790 486)">
        {[-34, -17, 0, 17, 34].map((a, k) => {
          const red = k % 2 === 0 || k === 4;
          return (
            <g key={k} transform={`rotate(${a})`}>
              <rect x="-92" y="-386" width="184" height="262" rx="16" fill="#f5f1e8" stroke="rgba(20,16,10,.5)" strokeWidth="2" />
              <text x="-70" y="-346" fontSize="34" fontFamily="Georgia,serif" fill={red ? c : "#1a1612"}>
                {faces[k]}
              </text>
              <text x="0" y="-232" textAnchor="middle" fontSize="96" fontFamily="Georgia,serif" fill={red ? rgba(c, 0.9) : "rgba(20,16,10,.85)"}>
                {faces[k]}
              </text>
            </g>
          );
        })}
        <g transform="translate(0 -300)">
          <circle cx="-96" cy="-142" r="46" fill={c} />
          <circle cx="96" cy="-142" r="46" fill={c} />
          <circle cx="-96" cy="-142" r="28" fill={ear} />
          <circle cx="96" cy="-142" r="28" fill={ear} />
        </g>
      </g>
      <path d="M1010 470c60-20 100-70 60-120s-90-30-70 20" fill="none" stroke={lite} strokeWidth="5" strokeLinecap="round" opacity=".7" />
    </>
  );
}

function MeatMe({ c, u }: ArtProps) {
  const lite = mix(c, "#ffffff", 0.55);
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const busy = new Set([3, 9, 10, 16, 17, 23, 24, 29]);
  const booked = 19;
  return (
    <>
      {days.map((d, col) => (
        <text key={col} x={556 + col * 72} y="96" textAnchor="middle" fontFamily={MONO} fontSize="15" letterSpacing="2" fill="rgba(255,255,255,.5)">
          {d}
        </text>
      ))}
      {range(35).map((k) => {
        const row = Math.floor(k / 7);
        const col = k % 7;
        const x = 526 + col * 72;
        const y = 112 + row * 66;
        const isB = k === booked;
        return (
          <g key={k}>
            <rect
              x={x}
              y={y}
              width="60"
              height="54"
              rx="10"
              fill={isB ? c : busy.has(k) ? rgba(c, 0.26) : "rgba(255,255,255,.06)"}
              stroke={isB ? lite : "rgba(255,255,255,.16)"}
              strokeWidth={isB ? 2.5 : 1}
            />
            {isB && (
              <>
                <path d={`M${x + 18} ${y + 28}l9 9 17-19`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x={x - 26} y={y - 26} width="112" height="106" rx="24" fill={`url(#gl${u})`} opacity=".9" />
              </>
            )}
          </g>
        );
      })}
      {["09:00", "09:30", "10:00", "10:30"].map((t, i) => {
        const on = i === 1;
        const y = 128 + i * 64;
        return (
          <g key={t}>
            <rect x="1058" y={y} width="102" height="42" rx="21" fill={on ? c : "rgba(255,255,255,.06)"} stroke={on ? lite : "rgba(255,255,255,.2)"} strokeWidth={on ? 2 : 1} />
            <text x="1109" y={y + 27} textAnchor="middle" fontFamily={MONO} fontSize="16" fill={on ? "#fff" : "rgba(255,255,255,.6)"}>
              {t}
            </text>
          </g>
        );
      })}
      <path d="M1000 256C1030 256 1030 190 1052 190" fill="none" stroke={lite} strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round">
        <animate attributeName="stroke-dashoffset" from="0" to="-48" dur="2s" repeatCount="indefinite" />
      </path>
    </>
  );
}

function Fallback({ c }: ArtProps) {
  return <circle cx="780" cy="250" r="140" fill="none" stroke={rgba(c, 0.6)} strokeWidth="3" />;
}

const ART: Readonly<Record<string, ArtFn>> = {
  vibeman: Vibeman,
  fa: BillPilot,
  nexus: TimePulse,
  sentinel: AidioGen,
  "simple-crm": AjKju,
  "pdf-toolkit": PaperCraft,
  newsletter: Postmaniac,
  "social-scheduler": MouseOfCards,
  appointments: MeatMe,
};

/** The title-card frame around each piece of art: gradients, corner marks and the "stylised" label. */
function Frame({ c, u, reel, children }: { c: string; u: string; reel: string; children: ReactNode }) {
  const dk = mix(c, "#000000", 0.86);
  const md = mix(c, "#000000", 0.7);
  return (
    <>
      <defs>
        <linearGradient id={`bg${u}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={md} />
          <stop offset="1" stopColor={dk} />
        </linearGradient>
        <radialGradient id={`gl${u}`} cx="0.64" cy="0.5" r="0.55">
          <stop offset="0" stopColor={rgba(c, 0.5)} />
          <stop offset="0.55" stopColor={rgba(c, 0.12)} />
          <stop offset="1" stopColor={rgba(c, 0)} />
        </radialGradient>
        <radialGradient id={`vg${u}`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,.7)" />
        </radialGradient>
        <linearGradient id={`fd${u}`} x1="0" x2="1">
          <stop offset="0" stopColor={rgba(c, 0)} />
          <stop offset="1" stopColor={rgba(mix(c, "#ffffff", 0.5), 0.9)} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#bg${u})`} />
      <rect width={W} height={H} fill={`url(#gl${u})`} />
      {children}
      <rect width={W} height={H} fill={`url(#vg${u})`} />
      <g fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1">
        <rect x="18" y="18" width={W - 36} height={H - 36} />
        <path d={`M18 46V18h28M${W - 46} 18h28v28M18 ${H - 46}v28h28M${W - 46} ${H - 18}h28v-28`} />
      </g>
      <rect x="30" y={H - 54} width="440" height="28" rx="4" fill="rgba(0,0,0,.55)" />
      <rect x={W - 156} y={H - 54} width="126" height="28" rx="4" fill="rgba(0,0,0,.55)" />
      <text x="42" y={H - 34} fill="rgba(255,255,255,.62)" fontFamily={MONO} fontSize="12" letterSpacing="3.4">
        STYLISED KEY ART · SCREENSHOTS PENDING
      </text>
      <text x={W - 42} y={H - 34} textAnchor="end" fill="rgba(255,255,255,.34)" fontFamily={MONO} fontSize="12" letterSpacing="3.4">
        REEL {reel}
      </text>
    </>
  );
}

/** SVG children for an app's stylised key art (viewBox 0 0 1200 500). */
export function keyArtContent(projectId: string, accent: string, reel: string, barClass: string): ReactNode {
  const u = `ka-${projectId}`;
  return (
    <Frame c={accent} u={u} reel={reel}>
      {createElement(ART[projectId] ?? Fallback, { c: accent, u, barClass })}
    </Frame>
  );
}
