import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import { notFound } from "next/navigation";
import { FlaskConical } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { BreadcrumbData, initPage } from "@/components/sections/PageShell";
import { ProductTabs } from "@/components/sections/products/ProductTabs";
import { Breadcrumbs, Demo, Swatch } from "@/components/ui";
import { JsonLd } from "@/components/ui/JsonLd";
import { fibers, getCategory } from "@/data/categories";
import { getProduct, products, productsIn } from "@/data/products";
import { AddButton } from "@/features/basket/AddButton";
import { ProductCard } from "@/features/finder/ProductCard";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/contact";
import { pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; category: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ category: p.category, slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category, slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMeta(locale, `/products/${category}/${slug}`, `${pick(locale, p.name)} (${p.code})`, pick(locale, p.use), getCategory(category)?.image);
}

export default async function Page({ params }: Props) {
  const { category, slug } = await params;
  const { locale, x } = await initPage(params);
  const p = getProduct(slug);
  const c = getCategory(category);
  if (!p || !c || p.category !== c.slug) notFound();
  const name = pick(locale, p.name);
  const tbc = x("To be confirmed", "নিশ্চিত করা হবে");
  const rows = [
    [x("Series", "সিরিজ"), <>{p.series} <Demo /></>],
    [x("Use", "ব্যবহার"), pick(locale, p.use)],
    [x("Fiber", "ফাইবার"), p.fibers.map((f) => pick(locale, fibers[f])).join(", ")],
    [x("Brand", "ব্র্যান্ড"), p.brand ? <>{p.brand} <Demo /></> : tbc],
    [x("Packaging", "প্যাকেজিং"), p.packaging ?? tbc],
    [x("Shelf life", "শেলফ লাইফ"), p.shelfLife ?? tbc],
    [x("Origin", "উৎস"), p.origin ?? tbc],
    [x("Certificate", "সার্টিফিকেট"), tbc],
  ] as const;
  const wa = whatsappUrl(x(`Hello TeXco Tech, I would like to ask about ${name} (${p.code}).`, `আসসালামু আলাইকুম TeXco Tech, ${name} (${p.code}) সম্পর্কে জানতে চাই।`));
  const sample = `/contact?form=sample&product=${p.slug}`;
  const related = [...productsIn(c.slug).filter((o) => o.slug !== p.slug), ...products.filter((o) => o.category !== c.slug && o.fibers.some((f) => p.fibers.includes(f)))].slice(0, 3);

  return (
    <>
      <BreadcrumbData locale={locale} items={[[x("Products", "পণ্য"), "/products"], [pick(locale, c.name), `/products/${c.slug}`], [name, `/products/${c.slug}/${p.slug}`]]} />
      {/* demo items are deliberately left out of Product structured data */}
      {!p.isDemo && <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name, sku: p.code, category: pick(locale, c.name) }} />}

      <div className="wrap pt-6">
        <Breadcrumbs items={[{ label: x("Products", "পণ্য"), href: "/products" }, { label: pick(locale, c.name), href: `/products/${c.slug}` }, { label: name }]} />
      </div>

      <section className="wrap grid gap-10 py-8 lg:grid-cols-12 lg:py-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:aspect-[4/5]"><Image src={c.image} alt={`${name}: ${x("illustrative image", "প্রতীকী ছবি")}`} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" /></div>
            <div className="h-3 rounded-b-md" style={{ background: c.swatch }} />
            <p className="mono mt-2 text-muted">{x("Illustrative image, not the actual product", "প্রতীকী ছবি, আসল পণ্য নয়")}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2"><Swatch color={c.swatch}><span className="code">{p.code}</span></Swatch><Demo /></div>
          <h1 className="mt-4 lg:text-5xl">{name}</h1>
          <p className="lead mt-4">{pick(locale, c.summary)}</p>

          <div className="mt-6 flex flex-wrap gap-3 max-lg:hidden">
            <AddButton slug={p.slug} name={name} />
            <Link href={sample} className="btn btn-action"><FlaskConical size={17} strokeWidth={1.5} />{x("Request sample", "স্যাম্পল চান")}</Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><FaWhatsapp size={18} />WhatsApp</a>
          </div>

          <h2 className="mt-10 mb-4 text-xl lg:text-2xl">{x("Lab sheet", "ল্যাব শিট")}</h2>
          <table className="lab-sheet">
            <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
          </table>

          <div className="mt-10"><ProductTabs p={p} /></div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface">
        <div className="wrap">
          <h2 className="mb-8">{x("Related products", "সম্পর্কিত পণ্য")}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((o) => <ProductCard key={o.slug} p={o} view="grid" />)}</ul>
        </div>
      </section>

      {/* mobile action bar */}
      <div className="sticky bottom-0 z-30 flex gap-2 border-t border-line bg-bg p-3 lg:hidden">
        <AddButton slug={p.slug} name={name} className="flex-1 gap-1 px-1.5 text-sm whitespace-nowrap" />
        <Link href={sample} className="btn btn-action flex-1 px-2 text-sm">{x("Request sample", "স্যাম্পল চান")}</Link>
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="btn btn-outline px-3"><FaWhatsapp size={20} /></a>
      </div>
    </>
  );
}
