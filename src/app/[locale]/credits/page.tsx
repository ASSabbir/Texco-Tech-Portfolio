import type { Metadata } from "next";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs } from "@/components/ui";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

const UTM = "?utm_source=texco_tech&utm_medium=referral";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/credits", bn ? "ছবির কৃতিত্ব" : "Photo credits", bn ? "এই ওয়েবসাইটের ছবির উৎস।" : "Sources of the photographs on this website.");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Photo credits", "ছবির কৃতিত্ব");
  const list = Object.values(photos);
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/credits"]]} />
      <div className="wrap pt-6 pb-20">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="mt-10">{title}</h1>
        <p className="lead mt-4">{x("Stock photographs are illustrative and do not show TeXco Tech's people, premises or products. Swatch illustrations are our own.", "স্টক ছবিগুলো প্রতীকী; এগুলোতে TeXco Tech-এর কর্মী, স্থাপনা বা পণ্য দেখানো হয়নি। সোয়াচের চিত্রগুলো আমাদের তৈরি।")}</p>
        {list.length ? (
          <ul className="mt-10 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <li key={p.id} className="border-b border-line py-4">
                <a href={`${p.page}${UTM}`} className="block capitalize hover:underline">{p.alt || "Photo"}</a>
                <span className="text-sm text-muted">
                  {x("Photo by", "আলোকচিত্রী")} <a href={`${p.authorUrl}${UTM}`} className="underline underline-offset-4">{p.author}</a> · <a href={`https://unsplash.com/${UTM}`} className="underline underline-offset-4">Unsplash</a>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 border-t border-line pt-6 text-muted">{x("No Unsplash photos are loaded in this build.", "এই বিল্ডে কোনো Unsplash ছবি লোড হয়নি।")}</p>
        )}
      </div>
    </>
  );
}
