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
                  var root = document.documentElement;
                  var p = null;
                  try { p = JSON.parse(localStorage.getItem("ph-int-preferences") || "null"); } catch (_) {}
                  if (!p || typeof p !== "object") p = {};
                  var appearance = p.appearance || localStorage.getItem("theme") || "system";
                  if (appearance !== "light" && appearance !== "dark" && appearance !== "system") appearance = "system";
                  var dark = appearance === "dark" || (appearance === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
                  root.classList.toggle("dark", dark);
                  root.style.setProperty("color-scheme", dark ? "dark" : "light");
                  var attr = function (key, value, allowed) {
                    root.setAttribute("data-" + key, allowed.indexOf(value) > -1 ? value : allowed[0]);
                  };
                  attr("appearance", appearance, ["light", "dark", "system"]);
                  attr("density", p.density, ["default", "compact", "spacious"]);
                  attr("shape", p.shape, ["rounded", "sharp", "pill"]);
                  attr("accent", p.accent, ["neutral", "pilipinas"]);
                  attr("text-size", p.textSize, ["default", "larger", "largest"]);
                  attr("direction", p.direction, ["default", "civic"]);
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
