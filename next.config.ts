import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      // Placeholder imagery used until real photos are uploaded in Sanity
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "araleacoliving.com", pathname: "/wp-content/**" },
    ],
  },
};

export default nextConfig;
