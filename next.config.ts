import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/profolio",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;