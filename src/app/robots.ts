import type { MetadataRoute } from "next";
import { ALLOW_INDEX, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // The demo is closed to crawlers; set NEXT_PUBLIC_ALLOW_INDEX=true at launch.
  return { rules: { userAgent: "*", ...(ALLOW_INDEX ? { allow: "/" } : { disallow: "/" }) }, sitemap: `${SITE_URL}/sitemap.xml` };
}
