import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Note: if you deploy to https://<github-username>.github.io/<repo-name>/, uncomment and set the line below
  basePath: "/heroSection-",
};

export default nextConfig;
