import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bazaar-vendor.s3.eu-north-1.amazonaws.com"
      },
      {
        protocol: "https",
        hostname: process.env.AWS_S3_BUCKET_NAME || ""
      },
      {
        protocol: "https",
        hostname: process.env.AWS_S3_DOMAIN || "file.shoptxc.com"
      }
    ]
  }
};

export default nextConfig;
