import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx"],
  async redirects() {
    return [
      { source: "/docs/foundation", destination: "/docs/get-started", permanent: true },
    ];
  },
};

export default nextConfig;
