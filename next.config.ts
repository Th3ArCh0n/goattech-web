import type { NextConfig } from "next";

const canonicalHost = "https://goattechllc.com";
const wwwHost = [{ type: "host" as const, value: "www\\.goattechllc\\.com" }];

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      { source: "/elevator", has: wwwHost, destination: `${canonicalHost}/phones`, permanent: true },
      { source: "/home", has: wwwHost, destination: `${canonicalHost}/`, permanent: true },
      { source: "/portal", has: wwwHost, destination: "https://goatportal.com", permanent: false },
      { source: "/:path*", has: wwwHost, destination: `${canonicalHost}/:path*`, permanent: true },
      { source: "/elevator", destination: "/phones", permanent: true },
      { source: "/home", destination: "/", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
  },
};
export default nextConfig;
