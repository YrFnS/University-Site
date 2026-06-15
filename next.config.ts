import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    "http://c-6a2cf044-1445a456-39f0278ded1e:81",
    "http://localhost:81",
  ],
};

export default nextConfig;
