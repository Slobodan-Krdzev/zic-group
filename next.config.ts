import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Насловни слики од YouTube за видеата во каруселот.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  // Старите страници (софтвер/веб) се отстранети, пренасочуваме кон новата почетна.
  async redirects() {
    return [
      { source: "/v2", destination: "/", permanent: false },
      { source: "/video", destination: "/", permanent: false },
      { source: "/about", destination: "/", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/projects", destination: "/", permanent: false },
      { source: "/projects/:id", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
