import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // YouTube thumbnails
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      // Sketchfab thumbnails
      { protocol: "https", hostname: "media.sketchfab.com" },
      // TODO: add your image/storage host (S3 / Cloudinary / Vercel Blob) here
    ],
  },
};

export default nextConfig;
