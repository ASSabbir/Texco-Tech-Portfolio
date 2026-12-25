"use client";
import Image from "@/components/ui/SiteImage";
import { useLocale } from "next-intl";
import { useState } from "react";
import { ArrowLink } from "@/components/ui";
import { industries } from "@/data/industries";
import { cn } from "@/lib/cn";
import { num, pick } from "@/lib/i18n";

/** Tall panels; the selected one widens. Stacks on small screens. */
export function Sectors() {
  const locale = useLocale();
  const [open, setOpen] = useState(0);
  return (
    <ul className="on-dark flex flex-col gap-2 lg:h-[34rem] lg:flex-row">
      {industries.map((s, i) => {
        const on = open === i;
        return (
          <li
            key={s.slug}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            className={cn("relative overflow-hidden rounded-xl bg-navy text-bg transition-[flex-grow] duration-500 lg:min-w-0 lg:basis-0", on ? "min-h-72 lg:grow-[4]" : "min-h-20 lg:grow")}
          >
            <Image src={s.image} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <div className={cn("absolute inset-0 transition-colors", on ? "bg-gradient-to-t from-navy via-navy/60 to-navy/5" : "bg-navy/55")} />
            <button type="button" aria-expanded={on} onClick={() => setOpen(i)} onFocus={() => setOpen(i)} className="absolute inset-0 z-10 w-full">
              <span className="sr-only">{pick(locale, s.name)}</span>
            </button>
            <p aria-hidden="true" className={cn("pointer-events-none absolute left-5 font-display font-semibold", on ? "hidden" : "top-6 text-xl lg:top-auto lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl]")}>{pick(locale, s.name)}</p>
            {on && (
              <div className="page-fade pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6 lg:p-8">
                <p className="mono opacity-70">{num(locale, `0${i + 1}`)}</p>
                <h3 className="mt-1">{pick(locale, s.name)}</h3>
                <p className="mt-2 max-w-md text-[0.9375rem] opacity-90">{pick(locale, s.line)}</p>
                <ArrowLink href={`/industries#${s.slug}`} className="pointer-events-auto mt-3 min-h-11">{locale === "bn" ? "ইন্ডাস্ট্রিটি দেখুন" : "View sector"}</ArrowLink>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
