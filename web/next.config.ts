import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ana sayfa doğrudan başvurular sayfasına yönlendirilir. Giriş yapılmamışsa
  // proxy oradan giriş sayfasına gönderir.
  async redirects() {
    return [{ source: "/", destination: "/applications", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
