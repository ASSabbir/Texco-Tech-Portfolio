import type { Metadata } from "next";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Button, Photo } from "@/components/ui";
import { getCategory } from "@/data/categories";
import { industries } from "@/data/industries";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { num, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/industries", bn ? "ইন্ডাস্ট্রি" : "Industries", bn ? "নিট, ওভেন, ডেনিম, ওয়াশিং, ইয়ার্ন ডাইং ও প্রিন্টিং।" : "Knit, woven, denim, garment washing, yarn dyeing and printing.", "/images/industries/denim.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Industries", "ইন্ডাস্ট্রি");
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/industries"]]} />
      <section className="wrap pt-6 pb-12">
        <Breadcrumbs items={[{ label: title }]} />
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <h1 className="lg:col-span-8">{x("Chemistry that fits the way your unit works", "আপনার ইউনিটের কাজের ধরনে মানানসই কেমিস্ট্রি")}</h1>
          <p className="lead self-end lg:col-span-4">{x("Six sectors, each with its own challenges and product families.", "ছয়টি সেক্টর, প্রতিটির নিজস্ব চ্যালেঞ্জ ও পণ্য পরিবার।")}</p>
        </div>
      </section>

      <div className="wrap grid gap-10 pb-16 lg:grid-cols-12">
        <nav aria-label={x("Sector index", "সেক্টর সূচি")} className="lg:col-span-3">
          <ol className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:block lg:border-t-3 lg:border-navy">
            {industries.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/industries#${s.slug}`} className="flex min-h-11 items-center gap-3 rounded-md border border-line px-3 font-semibold hover:border-navy hover:text-action lg:min-h-13 lg:rounded-none lg:border-0 lg:border-b lg:px-0">
                  <span className="mono text-muted">{num(locale, `0${i + 1}`)}</span>{pick(locale, s.name)}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="lg:col-span-9">
          {industries.map((s, i) => (
            <article key={s.slug} id={s.slug} className="scroll-mt-24 border-b border-line pb-14 not-first:pt-14 last:border-0">
              <Photo src={s.image} alt={pick(locale, s.name)} className={cn("rounded-xl", i % 3 === 0 ? "aspect-[21/9]" : "aspect-[16/8]", "max-sm:aspect-[4/3]")} sizes="(min-width:1024px) 70vw, 100vw" priority={i === 0} clip={i > 0} />
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="mono text-muted">{num(locale, `0${i + 1}`)}</p>
                  <h2 className="mt-1">{pick(locale, s.name)}</h2>
                  <p className="lead mt-3">{pick(locale, s.line)}</p>
                  <Button href="/contact?form=sample" variant="outline" className="mt-6">{x("Discuss your process", "আপনার প্রসেস নিয়ে কথা বলুন")}</Button>
                </div>
                <div>
                  <h3 className="mono text-muted lg:text-sm">{x("Common challenges", "সাধারণ চ্যালেঞ্জ")}</h3>
                  <ul className="mt-2 border-t border-line">
                    {s.challenges.map((c) => <li key={c.en} className="flex gap-3 border-b border-line py-3"><span className="mt-2.5 h-0.5 w-3 shrink-0 bg-navy" />{pick(locale, c)}</li>)}
                  </ul>
                  <h3 className="mono mt-6 text-muted lg:text-sm">{x("Related categories", "সম্পর্কিত ক্যাটাগরি")}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.categories.map((slug) => {
                      const c = getCategory(slug)!;
                      return <li key={slug}><Link href={`/products/${slug}`} className="swatch mono min-h-10 hover:border-navy"><i style={{ background: c.swatch }} />{pick(locale, c.name)}</Link></li>;
                    })}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
