import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { ThemeToggle } from "@/components/theme-toggle";
import { AgentationWrapper } from "@/components/agentation-wrapper";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pilipinas Interface",
    template: "%s · Pilipinas Interface",
  },
  description:
    "A design and component system for interfaces built in the Philippines. Foundations, components, and patterns — installed with the shadcn CLI.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--surface-1)] font-sans text-neutral-900 antialiased dark:text-neutral-100">
        <SiteHeader action={<ThemeToggle />} />
        <Providers>{children}</Providers>
        <AgentationWrapper />
      </body>
    </html>
  );
}
