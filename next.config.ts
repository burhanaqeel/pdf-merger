import type { NextConfig } from "next";

// STATIC_EXPORT=true writes plain files to out/ for static hosts such as GitHub Pages.
// BASE_PATH is the folder the site is served from, for example /pdf-merger.
const nextConfig: NextConfig = {
  output: process.env.STATIC_EXPORT === "true" ? "export" : "standalone",
  basePath: process.env.BASE_PATH || undefined,
  // Optional skip for lighter Docker builds.
  typescript: {
    ignoreBuildErrors: process.env.SKIP_TYPECHECK === "true",
  },
};

export default nextConfig;
