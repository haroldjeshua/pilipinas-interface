import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { AgentationWrapper } from "@/components/agentation-wrapper";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Pilipinas Interface",
  description:
    "A design and frontend foundation for Filipino builders — color, typography, interaction patterns, and documented thinking.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex flex-col min-h-screen">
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
