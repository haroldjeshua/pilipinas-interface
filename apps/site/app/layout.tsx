import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { AgentationWrapper } from "@/components/agentation-wrapper";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "Pilipinas Interface",
    template: "%s · Pilipinas Interface",
  },
  description:
    "An open-source theme and frontend foundation for people building software in the Philippines.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d8d8d8" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1b1b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
              fontSize: "0.75rem",
              background: "var(--ph-surface-base)",
              color: "var(--ph-text-secondary)",
              border: "1px solid var(--ph-border-subtle)",
            },
          }}
        />
        <AgentationWrapper />
      </body>
    </html>
  );
}
