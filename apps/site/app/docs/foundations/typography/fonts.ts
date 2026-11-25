// Fonts for the typography specimens only. Keeping these out of the root
// layout means the extra web fonts are not preloaded on every page.
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const geist = localFont({
  src: [
    { path: "../../../../assets/fonts/geist/Geist[wght].woff2", weight: "100 900", style: "normal" },
    { path: "../../../../assets/fonts/geist/Geist-Italic[wght].woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-geist",
  display: "swap",
});

export const allo = localFont({
  src: "../../../../assets/fonts/allo/AlloVariable.woff2",
  variable: "--font-allo",
  weight: "100 900",
  display: "swap",
});

export const redaction = localFont({
  src: [
    { path: "../../../../assets/fonts/redaction/Redaction-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../../../assets/fonts/redaction/Redaction-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-redaction",
  display: "swap",
});

export const paperMono = localFont({
  src: "../../../../assets/fonts/paper-mono/PaperMono[wght].woff2",
  variable: "--font-paper-mono",
  weight: "100 900",
  display: "swap",
});

export const specimenFontVariables = [
  jetbrainsMono.variable,
  geist.variable,
  allo.variable,
  redaction.variable,
  paperMono.variable,
].join(" ");
