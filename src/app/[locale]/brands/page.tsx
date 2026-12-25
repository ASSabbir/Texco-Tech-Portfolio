import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { ArrowLink, Breadcrumbs, Demo } from "@/components/ui";
import { getCategory } from "@/data/categories";
import { brands, partners } from "@/data/company";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { num, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/brands", bn ? "ব্র্যান্ড ও প্রিন্সিপাল" : "Brands and principals", "Sunfix, Sunzol, Suncion, Suncron, Suncid" + (bn ? " ও আমাদের গ্লোবাল পার্টনার।" : " and our global partners."), "/images/categories/pigment.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Brands", "ব্র্যান্ড");
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/brands"]]} />
      <section className="wrap pt-6 pb-12">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="mt-10 max-w-4xl">{x("Five dye brands, one technical team", "পাঁচটি ডাই ব্র্যান্ড, একটি টেকনিক্যাল টিম")}</h1>
        <ul className="mt-10 flex flex-wrap border-t-3 border-navy">
          {brands.map((b) => (
            <li key={b.slug} className="grow border-b border-line"><Link href={`/brands#${b.slug}`} className="flex min-h-16 items-center justify-center gap-2 px-4 font-display text-xl font-semibold text-navy hover:bg-surface">{b.name}</Link></li>
          ))}
        </ul>
      </section>

      {brands.map((b, i) => {
        const c = getCategory(b.category)!;
        const flip = i % 2 === 1;
        return (
          <section key={b.slug} id={b.slug} className={cn("scroll-mt-20 border-t border-line", flip && "bg-surface")}>
            <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-12 lg:py-20">
              <div className={cn("lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
                <p className="mono text-muted">{num(locale, `0${i + 1}`)} / {num(locale, "05")}</p>
                <h2 className="mt-2 text-6xl tracking-tighter lg:text-8xl" data-split>{b.name}</h2>
                <span className="mt-4 block h-1 w-20 bg-navy" />
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={`/products/${c.slug}`} className="swatch mono min-h-10 hover:border-navy"><i style={{ background: c.swatch }} />{pick(locale, c.name)}</Link>
                  <Demo />
                </div>
                <p className="mt-4 max-w-md text-muted">{x("The category shown is a demo grouping until the company confirms the range.", "কোম্পানি রেঞ্জ নিশ্চিত না করা পর্যন্ত ক্যাটাগরিটি ডেমো হিসেবে দেখানো।")}</p>
                <ArrowLink href={`/products?category=${c.slug}`} className="mt-4 min-h-11">{x("View products", "পণ্য দেখুন")}</ArrowLink>
              </div>
              <div className={cn("relative aspect-[5/3] overflow-hidden rounded-xl lg:col-span-4 lg:aspect-square lg:rounded-full", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")} data-clip>
                <Image src={["/images/categories/reactive.jpg", "/images/hero/fabric.jpg", "/images/about/cones.jpg", "/images/categories/disperse.jpg", "/images/categories/acid.jpg"][i]} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
              </div>
            </div>
          </section>
        );
      })}

      <section className="on-dark bg-zinc-100 text">
        <div className="wrap section">
          <p className="eyebrow text-navy">{x("Global partners", "গ্লোবাল পার্টনার")}</p>
          <h2 className="mt-3 text-navy">{x("Partner index", "পার্টনার ইনডেক্স")}</h2>
          <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {[...partners].sort().map((p, i) => (
              <li key={p} className="flex items-baseline gap-4 border-b border-bg/25 py-4"><span className="mono opacity-70">{num(locale, String(i + 1).padStart(2, "0"))}</span><span className="font-display text-xl font-bold">{p}</span></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
