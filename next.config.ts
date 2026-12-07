
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/catalog-pro",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
