import { Anton, Archivo, IBM_Plex_Mono, Oswald } from "next/font/google";

// Mid-century title-sequence type: Anton for display, Oswald for condensed labels,
// Archivo for body copy and IBM Plex Mono for timecode. Exposed as CSS variables that the
// feature's --f-* tokens reference (with Impact / Arial Narrow fallbacks).
// Arrows (U+2190-21FF) are missing from these subsets; see the "MT * Arrows" faces in
// MainTitle.module.css, which draw them from the same system fonts as the prototype.

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap", variable: "--mt-font-display" });

const oswald = Oswald({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--mt-font-condensed",
});

const archivo = Archivo({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--mt-font-body",
});

const plexMono = IBM_Plex_Mono({
  weight: ["500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--mt-font-mono",
});

export const fontVariables = [anton.variable, oswald.variable, archivo.variable, plexMono.variable].join(" ");
