import type { Metadata } from "next";
import { resolveImage } from "@/lib/photos";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const ALLOW_INDEX = process.env.NEXT_PUBLIC_ALLOW_INDEX === "true";

export function pageMeta(locale: string, path: string, title: string, description: string, source = "/images/about/cones.jpg"): Metadata {
  const image = resolveImage(source, 1200);
  const url = `/${locale}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: `/en${path}`, bn: `/bn${path}`, "x-default": `/en${path}` } },
    openGraph: { title, description, url, siteName: "TeXco Tech", locale: locale === "bn" ? "bn_BD" : "en_US", type: "website", images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
