import { Bebas_Neue, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";

// The Projection Booth's type: a condensed marquee face, a Didone for titles, Inter for reading
// and a mono for leader/film-edge lettering. Exposed as CSS variables on the stage.
const display = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--cin-font-display", display: "swap" });
const serif = Playfair_Display({
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--cin-font-serif",
  display: "swap",
});
const body = Inter({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--cin-font-body", display: "swap" });
const mono = JetBrains_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--cin-font-mono", display: "swap" });

export const cinemaFontVariables = [display.variable, serif.variable, body.variable, mono.variable].join(" ");
