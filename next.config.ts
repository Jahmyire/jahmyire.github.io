import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to plain HTML/CSS/JS in /out so GitHub Pages can host it.
  output: "export",
  // GitHub Pages has no image server, so images are served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
