import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    qualities: [75, 90],
    deviceSizes: [640, 750, 828, 960, 1080, 1200, 1440, 1600, 1920, 2560, 3200, 3840],
  },
};
export default config;
