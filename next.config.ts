import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Redirects here keep the query string, so ad tracking survives the hop.
  async redirects() {
    return [
      { source: "/contact", destination: "/#book", permanent: true },
      // Research pieces moved from /writing to /research.
      {
        source: "/writing/silent-faults-in-512-bit-risc-v-vector-registers",
        destination: "/research/silent-faults-in-512-bit-risc-v-vector-registers",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
