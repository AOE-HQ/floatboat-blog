import type { NextConfig } from "next";

const assetPrefix = process.env.ASSET_PREFIX || undefined;

const nextConfig: NextConfig = {
  output: process.env.VERCEL === "1" ? undefined : "standalone",
  trailingSlash: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  assetPrefix,
  // Two pods share floatboat.ai. /_next/image on the origin hits aoe-backend,
  // which does not have Blog files and returns 400. Serve public images
  // directly under /blog/images/* (already rewritten to the Blog pod).
  images: {
    unoptimized: true,
    ...(assetPrefix ? { path: `${assetPrefix}/_next/image` } : {}),
  },
  transpilePackages: [
    "@openblog/core",
    "@openblog/content",
    "@openblog/components",
    "@openblog/themes",
  ],
  async redirects() {
    // 作者改名为 Tabo，旧作者页已被收录。
    return ["", "/zh"].map((locale) => ({
      source: `${locale}/blog/author/bie-nie-zhu-er-duo`,
      destination: `${locale}/blog/author/tabo`,
      permanent: true,
    }));
  },
};

export default nextConfig;
