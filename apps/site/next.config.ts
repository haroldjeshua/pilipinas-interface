import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx"],
  async redirects() {
    return [
      // Foundations share /docs/foundations/*; keep old URLs working.
      { source: "/docs/foundation", destination: "/docs/foundations/installation", permanent: true },
      { source: "/docs/get-started", destination: "/docs/foundations/installation", permanent: true },
      { source: "/docs/foundations/get-started", destination: "/docs/foundations/installation", permanent: true },
      { source: "/docs/colors", destination: "/docs/foundations/colors", permanent: true },
      { source: "/docs/typography", destination: "/docs/foundations/typography", permanent: true },
      { source: "/docs/icons", destination: "/docs/foundations/icons", permanent: true },
      { source: "/systems/pilipinas-gov", destination: "/implementation/pilipinas-gov", permanent: true },
    ];
  },
};

export default nextConfig;
