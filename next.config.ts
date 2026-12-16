import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The previous portfolio lives on as a static snapshot in public/v1.
  // Keep the snapshot out of search results; the new site is the one to index.
  async headers() {
    return [{ source: "/v1/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  async rewrites() {
    return [
      { source: "/v1", destination: "/v1/index.html" },
      { source: "/v1/", destination: "/v1/index.html" },
    ];
  },
};

export default nextConfig;
