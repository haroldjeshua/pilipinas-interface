// The Document faces. These definitions also back the Document type-set
// preference and the systems pages, so the root layout imports them from
// here (preload off: they download only when Document is selected or a
// specimen/system page renders them). Every other face on the typography
// page — the Editorial, Interface and Geist sets — is defined in the
// root layout.
import localFont from "next/font/local";

export const allo = localFont({
  src: "../../../../assets/fonts/allo/AlloVariable.woff2",
  variable: "--font-allo",
  weight: "100 900",
  display: "swap",
  preload: false,
});

export const redaction = localFont({
  src: [
    { path: "../../../../assets/fonts/redaction/Redaction-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../../../assets/fonts/redaction/Redaction-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-redaction",
  display: "swap",
  preload: false,
});

export const cormorantGaramond = localFont({
  src: [
    { path: "../../../../assets/fonts/cormorant-garamond/CormorantGaramond[wght].woff2", weight: "300 700", style: "normal" },
    { path: "../../../../assets/fonts/cormorant-garamond/CormorantGaramond-Italic[wght].woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant-garamond",
  display: "swap",
  preload: false,
});

export const paperMono = localFont({
  src: "../../../../assets/fonts/paper-mono/PaperMono[wght].woff2",
  variable: "--font-paper-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
});

export const specimenFontVariables = [
  allo.variable,
  redaction.variable,
  cormorantGaramond.variable,
  paperMono.variable,
].join(" ");
