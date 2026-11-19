import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx"],
  async redirects() {
    return [
      { source: "/docs/foundation", destination: "/docs/get-started", permanent: true },
      { source: "/systems/pilipinas-gov", destination: "/implementation/pilipinas-gov", permanent: true },
    ];
  },
};

export default nextConfig;
