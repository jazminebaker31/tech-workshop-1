import type { NextConfig } from "next";

const repo = "tech-workshop-1"


const nextConfig: NextConfig = {

    output: "export",
    basePath: `/${repo}`,
    assetPrefix: `/${repo}`,
  /* config options here */
};

export default nextConfig;
