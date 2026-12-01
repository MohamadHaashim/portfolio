import type { NextConfig } from "next";

// Set by the GitHub Actions workflow (e.g. "/my-repo"). Empty for local dev,
// user/org sites (username.github.io) and custom domains.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",          // static HTML export -> ./out
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,       // /about/ -> about/index.html (safest on GitHub Pages)
  images: { unoptimized: true },
};

export default nextConfig;
