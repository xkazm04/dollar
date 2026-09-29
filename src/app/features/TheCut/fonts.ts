import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";

/** Condensed display face (titles, kinetic type, clip labels). Stands in for the prototype's Bahnschrift. */
export const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--cut-font-display",
  display: "swap",
});

/** Editor mono (timecode, HUD, labels). Stands in for Cascadia Mono. */
export const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--cut-font-mono",
  display: "swap",
});

/** Reading face for the reader's body copy. Stands in for Segoe UI. */
export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--cut-font-body",
  display: "swap",
});

export const fontVariables = `${displayFont.variable} ${monoFont.variable} ${bodyFont.variable}`;
