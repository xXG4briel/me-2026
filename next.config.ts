import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/me-2026",
  distDir: "dist",
  images: { unoptimized: true },
};

export default nextConfig;
