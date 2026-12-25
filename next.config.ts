import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const allowIndex = process.env.NEXT_PUBLIC_ALLOW_INDEX === "true";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async headers() {
    // Demo builds stay out of search engines, including images and PDFs.
    return allowIndex ? [] : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
