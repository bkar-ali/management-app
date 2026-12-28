import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proxy the API through this site so the login cookie is first-party.
  // Browsers that block third-party cookies would otherwise refuse the login.
  async rewrites() {
    const apiUrl = process.env.API_URL;
    if (!apiUrl) return [];
    return [{ source: "/api/:path*", destination: `${apiUrl}/:path*` }];
  },
};

export default nextConfig;
