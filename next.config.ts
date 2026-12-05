import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The show page used to live at /tickets; keep old links working.
  async redirects() {
    return [{ source: "/tickets", destination: "/shows", permanent: true }];
  },
};

export default nextConfig;
