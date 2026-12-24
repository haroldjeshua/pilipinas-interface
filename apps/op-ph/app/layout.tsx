import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { AgentationWrapper } from "@/components/agentation-wrapper";
import { OpShell } from "@/components/op-shell";
import "./globals.css";

/*
 * OP PH faces, app-owned copies (SIL OFL 1.1 — see the OFL.txt in each
 * assets/fonts directory).
 * These are the Document-set voices from docs/systems/op-ph/DESIGN.md;
 * no files are imported from the docs site app.
 */
const redaction = localFont({
  src: [
    { path: "../assets/fonts/redaction/Redaction-Regular.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/redaction/Redaction-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-op-display",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "../assets/fonts/cormorant-garamond/CormorantGaramond[wght].woff2", weight: "300 700", style: "normal" },
    { path: "../assets/fonts/cormorant-garamond/CormorantGaramond-Italic[wght].woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-op-reading",
  display: "swap",
});

const paperMono = localFont({
  src: "../assets/fonts/paper-mono/PaperMono[wght].woff2",
  variable: "--font-op-mono",
  display: "swap",
});

// Interface voice: Inter. The four-face OP direction is Redaction (display),
// Cormorant Garamond (reading), Inter (interface) and Paper Mono (references).
const inter = localFont({
  src: [
    { path: "../assets/fonts/inter/InterVariable.woff2", weight: "100 900", style: "normal" },
    { path: "../assets/fonts/inter/InterVariable-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-op-interface",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "OP PH — Independent exploration", template: "%s · OP PH" },
  description:
    "An independent design exploration of the Office of the President of the Philippines, built with Pilipinas Interface. Not an official site.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${redaction.variable} ${cormorant.variable} ${paperMono.variable} ${inter.variable}`}>
      <body>
        <OpShell>{children}</OpShell>
        <AgentationWrapper />
        <Analytics />
      </body>
    </html>
  );
}
