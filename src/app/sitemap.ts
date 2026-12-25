import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/products", "/brands", "/industries", "/services", "/services/product-loan", "/lab-support",
    "/quality", "/case-studies", "/news", "/career", "/contact", "/privacy", "/terms", "/credits",
    ...categories.map((c) => `/products/${c.slug}`),
    ...products.map((p) => `/products/${p.category}/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    ["en", "bn"].map((l) => ({ url: `${SITE_URL}/${l}${path}`, alternates: { languages: { en: `${SITE_URL}/en${path}`, bn: `${SITE_URL}/bn${path}` } } })),
  );
}
