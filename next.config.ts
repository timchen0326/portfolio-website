import type { NextConfig } from "next";
import { basePath } from "./src/lib/base-path";

// Static export for GitHub Pages. Cache Components and Partial Prefetching
// aren't supported with `output: "export"`, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
