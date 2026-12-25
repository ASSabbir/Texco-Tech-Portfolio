"use client";
import Image from "@/components/ui/SiteImage";
import { useLocale } from "next-intl";
import { useState } from "react";
import { Demo } from "@/components/ui";
import { news, newsTypes, type NewsType } from "@/data/news";
import { cn } from "@/lib/cn";
import { num, pick } from "@/lib/i18n";

export function NewsList() {
  const locale = useLocale();
  const [type, setType] = useState<NewsType | "all">("all");
  const list = news.filter((n) => type === "all" || n.type === type);
  const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale === "bn" ? "bn-BD-u-nu-latn" : "en-GB", { ...o, timeZone: "UTC" }).format(new Date(iso));
  return (
    <>
      <div className="flex flex-wrap gap-2 border-b border-line pb-4" role="group" aria-label={locale === "bn" ? "ফিল্টার" : "Filter"}>
        {(["all", "expo", "seminar", "product"] as const).map((t) => (
          <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={cn("btn", type === t ? "bg-navy text-bg" : "border-line text-navy hover:border-navy")}>
            {t === "all" ? (locale === "bn" ? "সব" : "All") : pick(locale, newsTypes[t])}
          </button>
        ))}
      </div>
      <ul aria-live="polite">
        {list.map((n) => (
          <li key={n.slug} id={n.slug} className="scroll-mt-24 border-b border-line py-8">
            <article className="group grid gap-5 md:grid-cols-12 md:items-center">
              <time dateTime={n.date} className="flex items-baseline gap-3 md:col-span-2 md:block">
                <span className="block font-display text-5xl font-semibold text-navy">{num(locale, fmt(n.date, { day: "2-digit" }))}</span>
                <span className="mono text-muted">{fmt(n.date, { month: "short", year: "numeric" })}</span>
              </time>
              <div className="md:col-span-6">
                <p className="mono flex items-center gap-2 text-muted">{pick(locale, newsTypes[n.type])} {n.isDemo && <Demo />}</p>
                <h2 className="mt-1 text-2xl lg:text-3xl">{pick(locale, n.title)}</h2>
                <p className="mt-2 text-muted">{pick(locale, n.text)}</p>
              </div>
              <div className="zoom aspect-[4/3] rounded-xl md:col-span-4"><Image src={n.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" /></div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
