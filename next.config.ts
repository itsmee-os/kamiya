import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "image.eatencdn.com",
      },
      {
        protocol: "https",
        hostname: "ak-d.tripcdn.com",
      },
      {
        protocol: "https",
        hostname: "media.edgeprop.my",
      },
      {
        protocol: "https",
        hostname: "dpchomes.my",
      },
    ],
  },
};

export default nextConfig;
