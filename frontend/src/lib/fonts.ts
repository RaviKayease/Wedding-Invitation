import { Cinzel, Cormorant_Garamond, Playfair_Display } from "next/font/google";

/** High-contrast serif for names and headings. */
export const displayFont = Playfair_Display({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-display",
  display: "swap",
});

/** Engraved capitals for small labels. */
export const capsFont = Cinzel({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--nf-caps",
  display: "swap",
});

/** Elegant serif for body text. */
export const serifFont = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-serif",
  display: "swap",
});
