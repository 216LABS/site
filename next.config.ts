import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Redirects here keep the query string, so ad tracking survives the hop.
  async redirects() {
    return [{ source: "/contact", destination: "/#book", permanent: true }];
  },
};

export default nextConfig;
