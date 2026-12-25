import type { Metadata } from "next";
import { NewsList } from "@/components/sections/NewsList";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/news", bn ? "সংবাদ ও ইভেন্ট" : "News and events", bn ? "সেমিনার, এক্সপো ও নতুন পণ্যের খবর।" : "Seminars, expos and new product announcements.", "/images/news/seminar.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("News & Events", "সংবাদ ও ইভেন্ট");
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/news"]]} />
      <div className="wrap pt-6 pb-16 lg:pb-24">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="mt-10 mb-10">{title}</h1>
        <NewsList />
      </div>
    </>
  );
}
