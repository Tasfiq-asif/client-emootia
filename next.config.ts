import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable standalone output for Docker
  output: "standalone",

  // Disable telemetry for production
  experimental: {
    telemetry: false,
  },
};

export default nextConfig;
