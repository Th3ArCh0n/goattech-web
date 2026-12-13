import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [{ source: "/elevator", destination: "/phones", permanent: true }];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
