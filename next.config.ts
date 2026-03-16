import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/cti_spe_hftc_2025_meeting" : "",
  images: { unoptimized: true },
};

export default nextConfig;
