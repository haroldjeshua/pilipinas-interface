import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono, Newsreader } from "next/font/google";
import { allo, cormorantGaramond, paperMono, redaction } from "./docs/foundations/typography/fonts";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/providers";
import { AgentationWrapper } from "@/components/agentation-wrapper";
import { GlobalCommandMenu } from "@/components/global-command-menu";

// Site default faces (the Editorial set, overridable in Interface
// preferences): Timeless Sans static text cuts (Sans style, STYL 100
// instances as statics so no axis pinning is needed where components set
// their own font-variation-settings) and Timeless Serif variable fonts.
// Timeless Free Font License v1.3 (elected per §8.4; files re-obtained
// from timeless.co 2026-12-27 and verified byte-identical, see
// assets/fonts/timeless/SOURCE.txt). LICENSE.txt travels with the files.
const timelessSans = localFont({
  src: [
    { path: "../assets/fonts/timeless/TimelessSans-SansLight.woff2", weight: "300", style: "normal" },
    { path: "../assets/fonts/timeless/TimelessSans-SansLightItalic.woff2", weight: "300", style: "italic" },
    { path: "../assets/fonts/timeless/TimelessSans-SansRegular.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/timeless/TimelessSans-SansRegularItalic.woff2", weight: "400", style: "italic" },
    { path: "../assets/fonts/timeless/TimelessSans-SansMedium.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/timeless/TimelessSans-SansMediumItalic.woff2", weight: "500", style: "italic" },
    { path: "../assets/fonts/timeless/TimelessSans-SansSemibold.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/timeless/TimelessSans-SansSemiboldItalic.woff2", weight: "600", style: "italic" },
    { path: "../assets/fonts/timeless/TimelessSans-SansBold.woff2", weight: "700", style: "normal" },
    { path: "../assets/fonts/timeless/TimelessSans-SansBoldItalic.woff2", weight: "700", style: "italic" },
    { path: "../assets/fonts/timeless/TimelessSans-SansBlack.woff2", weight: "800", style: "normal" },
    { path: "../assets/fonts/timeless/TimelessSans-SansBlackItalic.woff2", weight: "800", style: "italic" },
  ],
  variable: "--font-timeless-sans",
  display: "swap",
});

const timelessSerif = localFont({
  src: [
    { path: "../assets/fonts/timeless/TimelessSerifVF.woff2", weight: "200 700", style: "normal" },
    { path: "../assets/fonts/timeless/TimelessSerifItalicVF.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-timeless-serif",
  display: "swap",
});

const geistMono = localFont({
  src: [
    { path: "../assets/fonts/geist-mono/GeistMono[wght].woff2", weight: "100 900", style: "normal" },
    { path: "../assets/fonts/geist-mono/GeistMono-Italic[wght].woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

// The Editorial mono (site default) and the Timeless Sans variable font
// (Editorial display sans; the specimens pin its STYL axis).
const helixMono = localFont({
  src: [
    { path: "../assets/fonts/helix-mono/HelixMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/helix-mono/HelixMono-Italic.woff2", weight: "400", style: "italic" },
    { path: "../assets/fonts/helix-mono/HelixMono-Medium.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/helix-mono/HelixMono-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "../assets/fonts/helix-mono/HelixMono-Bold.woff2", weight: "700", style: "normal" },
    { path: "../assets/fonts/helix-mono/HelixMono-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-helix-mono",
  display: "swap",
});

const timelessSansVF = localFont({
  src: "../assets/fonts/timeless/TimelessSansVF.woff2",
  variable: "--font-timeless-sans-vf",
  weight: "300 800",
  display: "swap",
});

// Interface and Geist sets for the type-set preference. Preload is off:
// these families download only when their set is selected (or shown on
// the typography specimen page), instead of competing with the default.
const interDisplay = localFont({
  src: [
    { path: "../assets/fonts/inter-display/InterDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/inter-display/InterDisplay-Italic.woff2", weight: "400", style: "italic" },
    { path: "../assets/fonts/inter-display/InterDisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/inter-display/InterDisplay-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "../assets/fonts/inter-display/InterDisplay-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/inter-display/InterDisplay-SemiBoldItalic.woff2", weight: "600", style: "italic" },
    { path: "../assets/fonts/inter-display/InterDisplay-Bold.woff2", weight: "700", style: "normal" },
    { path: "../assets/fonts/inter-display/InterDisplay-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-inter-display",
  display: "swap",
  preload: false,
});

const inter = localFont({
  src: [
    { path: "../assets/fonts/inter/InterVariable.woff2", weight: "100 900", style: "normal" },
    { path: "../assets/fonts/inter/InterVariable-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

const geist = localFont({
  src: [
    { path: "../assets/fonts/geist/Geist[wght].woff2", weight: "100 900", style: "normal" },
    { path: "../assets/fonts/geist/Geist-Italic[wght].woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-geist",
  display: "swap",
  preload: false,
});

const geistSerif = localFont({
  src: "../assets/fonts/geist-serif/GeistSerifVF.woff2",
  variable: "--font-geist-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pilipinas.harv.computer"),
  title: {
    default: "Pilipinas Interface",
    template: "%s · Pilipinas Interface",
  },
  description:
    "A Philippines-first design and implementation system for Filipino builders: foundations, components, patterns and systems — installed with the shadcn CLI.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pilipinas Interface",
    description:
      "A Philippines-first design and implementation system for Filipino builders: foundations, components, patterns and systems — installed with the shadcn CLI.",
    url: "https://pilipinas.harv.computer",
    siteName: "Pilipinas Interface",
    locale: "en_PH",
    type: "website",
    images: [
      {
        url: "/og-image-v2.png",
        width: 1200,
        height: 630,
        alt: "Pilipinas Interface — a Philippines-first design and implementation system for Filipino builders",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilipinas Interface",
    description:
      "A Philippines-first design and implementation system for Filipino builders: foundations, components, patterns and systems — installed with the shadcn CLI.",
    images: ["/og-image-v2.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${timelessSans.variable} ${timelessSerif.variable} ${geistMono.variable} ${helixMono.variable} ${timelessSansVF.variable} ${interDisplay.variable} ${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} ${geist.variable} ${geistSerif.variable} ${allo.variable} ${redaction.variable} ${cormorantGaramond.variable} ${paperMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--surface-1)] font-sans text-neutral-900 antialiased dark:text-neutral-100">
        <Providers>
          {children}
          <GlobalCommandMenu />
        </Providers>
        <AgentationWrapper />
        <Analytics />
      </body>
    </html>
  );
}
