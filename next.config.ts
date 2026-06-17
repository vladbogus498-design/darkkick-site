import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i5.walmartimages.com",
      },
      {
        protocol: "https",
        hostname: "of.nice-cdn.com",
      },
      {
        protocol: "https",
        hostname: "img.huffingtonpost.com",
      },
    ],
  },
};

export default nextConfig;
