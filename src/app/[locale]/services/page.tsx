import type { Metadata } from "next";
import { Boxes, ClipboardList, FileCheck2, PackageOpen, Ship, Truck, UserRoundCheck, Wrench } from "lucide-react";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Button } from "@/components/ui";
import { services } from "@/data/services";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { num, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const ICONS = [Boxes, PackageOpen, Wrench, UserRoundCheck, FileCheck2, ClipboardList, Ship, Truck];

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/services", bn ? "সেবা ও সুবিধা" : "Services and facilities", bn ? "প্রোডাক্ট লোন, স্যাম্পল, ফ্যাক্টরি ট্রায়াল, ডকুমেন্ট ও ইমপোর্ট সাপোর্ট।" : "Product loan, samples, factory trials, documents and import support.", "/images/facility/warehouse.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Services", "সেবা");
  const list = services.filter((s) => s.confirmed);
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/services"]]} />
      <section className="on-dark bg-navy text-bg">
        <div className="wrap pt-6 pb-12 lg:pb-16">
          <Breadcrumbs items={[{ label: title }]} />
          <h1 className="mt-10 max-w-3xl">{x("Facilities that keep production moving", "প্রোডাকশন সচল রাখার সুবিধাগুলো")}</h1>
          <ul className="mt-10 grid border-t border-l border-bg/25 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <li key={s.slug} className="border-r border-b border-bg/25">
                  <Link href={`/services#${s.slug}`} className="flex min-h-20 items-center gap-4 px-4 py-3 font-semibold hover:bg-bg/10 hover:underline"><Icon size={24} strokeWidth={1.4} className="shrink-0 opacity-70" />{pick(locale, s.name)}</Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {list.map((s, i) => (
        <section key={s.slug} id={s.slug} className={cn("scroll-mt-20 py-12 lg:py-16", i % 2 ? "bg-surface" : "bg-bg")}>
          <div className="wrap grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mono text-muted">{num(locale, `0${i + 1}`)}</p>
              <h2 className="mt-2 text-2xl lg:text-3xl">{pick(locale, s.name)}</h2>
              <p className="mt-3 text-lg">{pick(locale, s.benefit)}</p>
              <p className="mt-3 text-muted"><strong className="text-ink">{x("For:", "যাদের জন্য:")}</strong> {pick(locale, s.forWhom)}</p>
            </div>
            <div className="lg:col-span-4">
              <h3 className="mono text-muted lg:text-sm">{x("How you get it", "কীভাবে পাবেন")}</h3>
              <ol className="mt-3">
                {s.steps.map((step, n) => (
                  <li key={step.en} className="relative flex gap-4 pb-4 last:pb-0">
                    {n < s.steps.length - 1 && <span className="absolute top-8 bottom-0 left-4 w-px bg-navy" aria-hidden="true" />}
                    <span className="mono grid size-8 shrink-0 place-items-center rounded-full border border-navy bg-bg text-navy">{num(locale, n + 1)}</span>
                    <span className="pt-1">{pick(locale, step)}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-4">
              <table className="lab-sheet">
                <tbody>
                  <tr><th scope="row">{x("You provide", "যা লাগবে")}</th><td>{pick(locale, s.docs)}</td></tr>
                  <tr><th scope="row">{x("Terms", "শর্ত")}</th><td>{pick(locale, s.terms)}</td></tr>
                </tbody>
              </table>
              <Button href={s.action.href} className="mt-4" variant={i === 0 ? "action" : "outline"}>{pick(locale, s.action.label)}</Button>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
