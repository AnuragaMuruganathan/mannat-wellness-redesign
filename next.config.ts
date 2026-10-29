import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Files in /public are pre-sized WebP, so serve them as-is instead of
    // spending Vercel Image Optimization quota.
    unoptimized: true,
  },
};

export default nextConfig;
