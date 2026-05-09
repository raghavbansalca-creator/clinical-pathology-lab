import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: false },
      { source: "/team", destination: "/", permanent: false },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/blog/:slug", destination: "/", permanent: false },
      { source: "/packages", destination: "/#packages", permanent: false },
      { source: "/centres", destination: "/contact", permanent: false },
      { source: "/resources", destination: "/contact", permanent: false },
    ];
  },
};

export default nextConfig;
