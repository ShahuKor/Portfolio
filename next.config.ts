import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // old pages that no longer exist
  async redirects() {
    return [
      { source: "/learnings", destination: "/", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      {
        source: "/projects/:slug(foodflux|cliply|webchat-ai|learnstack)",
        destination: "/#projects",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
