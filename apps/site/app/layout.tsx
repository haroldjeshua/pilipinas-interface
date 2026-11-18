import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/providers";
import { AgentationWrapper } from "@/components/agentation-wrapper";
import { GlobalCommandMenu } from "@/components/global-command-menu";

const inter = localFont({
  src: [
    { path: "../assets/fonts/inter/InterVariable.woff2", weight: "100 900", style: "normal" },
    { path: "../assets/fonts/inter/InterVariable-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const geistSerif = localFont({
  src: "../assets/fonts/geist-serif/GeistSerifVF.woff2",
  variable: "--font-geist-serif",
  display: "swap",
});

const geistMono = localFont({
  src: [
    { path: "../assets/fonts/geist-mono/GeistMono[wght].woff2", weight: "100 900", style: "normal" },
    { path: "../assets/fonts/geist-mono/GeistMono-Italic[wght].woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-geist-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pilipinas Interface",
    template: "%s · Pilipinas Interface",
  },
  description:
    "Foundations, components, and patterns for the Philippines, installed with the shadcn CLI.",
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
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
      className={`${inter.variable} ${geistSerif.variable} ${geistMono.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--surface-1)] font-sans text-neutral-900 antialiased dark:text-neutral-100">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var stored = localStorage.getItem("theme");
                  var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
                  var root = document.documentElement;
                  if (dark) root.classList.add("dark"); else root.classList.remove("dark");
                  root.style.setProperty("color-scheme", dark ? "dark" : "light");
                } catch (_) {}
              })();
            `,
          }}
        />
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
