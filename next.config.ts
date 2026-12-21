import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/about.html", destination: "/#about", permanent: false },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default config;
