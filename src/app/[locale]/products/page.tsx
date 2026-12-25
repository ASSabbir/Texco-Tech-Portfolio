import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import { MessageSquare } from "lucide-react";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Demo } from "@/components/ui";
import { machinery } from "@/data/products";
import { Finder } from "@/features/finder/Finder";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/products", bn ? "পণ্য ও প্রোডাক্ট ফাইন্ডার" : "Products and product finder",
    bn ? "ফাইবার, প্রসেস, ক্যাটাগরি ও ডকুমেন্ট অনুযায়ী টেক্সটাইল ডাই ও কেমিক্যাল খুঁজুন।" : "Find textile dyes and chemicals by fiber, process, category and certificate.", "/images/categories/reactive.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Products", "পণ্য");
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/products"]]} />
      <section className="wrap pt-6 pb-10 lg:pt-8">
        <Breadcrumbs items={[{ label: title }]} />
        <div className="mt-8 grid items-end gap-4 lg:grid-cols-12">
          <h1 className="lg:col-span-7">{x("Find the right chemistry", "সঠিক কেমিস্ট্রি খুঁজে নিন")}</h1>
          <p className="lead lg:col-span-5">{x("Filter by fiber, process, category and certificate. Add what you need to one inquiry basket.", "ফাইবার, প্রসেস, ক্যাটাগরি ও সার্টিফিকেট দিয়ে ফিল্টার করুন। যা দরকার এক ইনকোয়ারি বাস্কেটে যোগ করুন।")}</p>
        </div>
      </section>
      <section id="finder" className="wrap scroll-mt-28 pb-16 lg:pb-24"><Finder /></section>

      <section id="machinery" className="on-dark scroll-mt-24 bg-navy text-bg">
        <div className="wrap section grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">{x("Machinery", "মেশিনারি")}</p>
            <h2 className="mt-3">{x("Equipment alongside the chemistry", "কেমিস্ট্রির সাথে যন্ত্রপাতিও")}</h2>
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-xl" data-clip>
              <Image src="/images/categories/machinery.jpg" alt={x("Dyeing machine illustration", "ডাইং মেশিনের চিত্র")} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ul className="self-center border-t border-bg/25 lg:col-span-6 lg:col-start-7">
            {machinery.map((m) => (
              <li key={m.slug} className="flex flex-col gap-4 border-b border-bg/25 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl lg:text-xl">{pick(locale, m.name)} <Demo className="ml-1" /></h3>
                  <p className="mt-1 text-[0.9375rem] opacity-80">{pick(locale, m.note)}</p>
                </div>
                <Link href="/contact?form=contact" className="btn btn-ghost-dark shrink-0"><MessageSquare size={17} strokeWidth={1.5} />{x("Inquire", "জানতে চান")}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
