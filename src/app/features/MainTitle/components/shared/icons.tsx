// Hand-drawn-ish glyphs from the prototype. All decorative: the owning control carries the label.

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { "aria-hidden": true, focusable: false } as const;

export const PlayIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...base} {...p}>
    <path d="M3 1.5v13L14 8z" />
  </svg>
);

export const PauseIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...base} {...p}>
    <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />
  </svg>
);

export const PrevIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...base} {...p}>
    <path d="M3 2h2v12H3zM14 2v12L6 8z" />
  </svg>
);

export const NextIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...base} {...p}>
    <path d="M11 2h2v12h-2zM2 2v12l8-6z" />
  </svg>
);

export const ArrowUpRightIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.4} {...base} {...p}>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

export const SpeakerIcon = ({ on, ...p }: IconProps & { on: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...base} {...p}>
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" opacity={on ? 1 : 0.25} />
  </svg>
);

export const LinkedInIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...base} {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
  </svg>
);

export const XIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...base} {...p}>
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3zm-1.08 16.2h1.7L7.4 4.72H5.58L16.67 19.2z" />
  </svg>
);
