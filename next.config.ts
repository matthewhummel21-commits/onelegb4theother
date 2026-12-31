import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers";

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        // QR code sticker redirect — update destination anytime without reprinting
        source: "/qr",
        destination: "/shop",
        permanent: false, // keep false so we can change destination freely
      },
    ];
  },
};

export default nextConfig;
