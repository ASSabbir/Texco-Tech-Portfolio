import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_URL } from "@/lib/seo";

export type LocaleProps = { params: Promise<{ locale: string }> };

/** Awaits the locale, enables static rendering and emits BreadcrumbList data. */
export async function initPage(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const bn = locale === "bn";
  return { locale, bn, x: <T,>(en: T, b: T) => (bn ? b : en) };
}

export function BreadcrumbData({ locale, items }: { locale: string; items: [string, string][] }) {
  return (
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}/${locale}${path}` })),
    }} />
  );
}
