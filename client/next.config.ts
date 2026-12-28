import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // With API_URL set, the browser calls /api on this site (see rewrites below).
  env: {
    API_BASE_URL: process.env.API_URL
      ? "/api"
      : (process.env.NEXT_PUBLIC_API_URL ?? ""),
  },
  // Proxy the API through this site so the login cookie is first-party.
  // Browsers that block third-party cookies would otherwise refuse the login.
  async rewrites() {
    const apiUrl = process.env.API_URL;
    if (!apiUrl) return [];
    return [{ source: "/api/:path*", destination: `${apiUrl}/:path*` }];
  },
};

export default nextConfig;
