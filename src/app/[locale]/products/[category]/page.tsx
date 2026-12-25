import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import { notFound } from "next/navigation";
import { BreadcrumbData, initPage } from "@/components/sections/PageShell";
import { ArrowLink, Breadcrumbs, Button } from "@/components/ui";
import { categories, fibers, getCategory, processes } from "@/data/categories";
import { industries } from "@/data/industries";
import { countLabel, productsIn } from "@/data/products";
import { ProductCard } from "@/features/finder/ProductCard";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  return pageMeta(locale, `/products/${c.slug}`, pick(locale, c.name), pick(locale, c.summary), c.image);
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const { locale, x } = await initPage(params);
  const c = getCategory(category);
  if (!c) notFound();
  const items = productsIn(c.slug);
  const name = pick(locale, c.name);
  const related = industries.filter((i) => i.categories.includes(c.slug));

  return (
    <>
      <BreadcrumbData locale={locale} items={[[x("Products", "পণ্য"), "/products"], [name, `/products/${c.slug}`]]} />
      <section className="grid lg:grid-cols-2">
        <div className="on-dark flex flex-col justify-center bg-navy px-5 py-12 text-bg md:px-8 lg:py-20 lg:pr-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <Breadcrumbs items={[{ label: x("Products", "পণ্য"), href: "/products" }, { label: name }]} />
          <p className="mono mt-8 flex items-center gap-3 opacity-70"><span className="size-4 rounded-sm border border-bg/60" style={{ background: c.swatch }} />{c.code} · {countLabel(locale, items.length)}</p>
          <h1 className="mt-3">{name}</h1>
          <p className="mt-5 max-w-lg text-lg opacity-85">{pick(locale, c.summary)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact?form=quote">{x("Request a Quote", "কোটেশন চান")}</Button>
            <Button href={`/products?category=${c.slug}`} variant="ghost-dark">{x("Filter in finder", "ফাইন্ডারে ফিল্টার করুন")}</Button>
          </div>
        </div>
        <div className="relative min-h-64 lg:min-h-[30rem]"><Image src={c.image} alt={name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-2xl lg:text-3xl">{x("At a glance", "এক নজরে")}</h2>
          <table className="lab-sheet mt-5">
            <tbody>
              <tr><th scope="row">{x("Use", "ব্যবহার")}</th><td>{pick(locale, c.use)}</td></tr>
              <tr><th scope="row">{x("Fiber", "ফাইবার")}</th><td>{c.fibers.map((f) => pick(locale, fibers[f])).join(", ")}</td></tr>
              <tr><th scope="row">{x("Process", "প্রসেস")}</th><td>{c.processes.map((p) => pick(locale, processes[p])).join(", ")}</td></tr>
            </tbody>
          </table>
          {related.length > 0 && (
            <>
              <p className="mono mt-8 text-muted">{x("Used in", "যেসব ইন্ডাস্ট্রিতে")}</p>
              <ul className="mt-2">
                {related.map((i) => <li key={i.slug}><ArrowLink href={`/industries#${i.slug}`} className="min-h-10">{pick(locale, i.name)}</ArrowLink></li>)}
              </ul>
            </>
          )}
        </div>
        <ul className="grid content-start gap-3 lg:col-span-8">
          {items.map((p) => <ProductCard key={p.slug} p={p} view="list" />)}
        </ul>
      </section>

      <nav className="border-t border-line bg-surface py-10" aria-label={x("Other categories", "অন্যান্য ক্যাটাগরি")}>
        <ul className="wrap flex flex-wrap gap-2">
          {categories.filter((o) => o.slug !== c.slug).map((o) => (
            <li key={o.slug}><Link href={`/products/${o.slug}`} className="swatch min-h-11 text-[0.9375rem] hover:border-navy"><i style={{ background: o.swatch }} />{pick(locale, o.name)}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
