import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  /* /manifesto was removed; send old links to the remaining long-form page. */
  redirects: async () => [{ source: "/manifesto", destination: "/optimism", permanent: true }],
};

export default nextConfig;
