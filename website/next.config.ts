import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@splinetool/react-spline", "@splinetool/runtime"],
  eslint: {
    // ❌ Skip ESLint checks during builds
    ignoreDuringBuilds: true,
  },
  typescript: {
    // ❌ Skip TypeScript errors during builds
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
