import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/help/:path*", destination: "/help-center/:path*", permanent: true },
      { source: "/manage", destination: "/sign-in", permanent: true },
    ];
  },
};

export default nextConfig;
