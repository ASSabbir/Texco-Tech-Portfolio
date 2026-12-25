"use client";
import { Download, FileText } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { fibers, processes } from "@/data/categories";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/i18n";
import type { Product } from "@/types";

export function ProductTabs({ p }: { p: Product }) {
  const locale = useLocale();
  const t = useTranslations();
  const bn = locale === "bn";
  const tabs = [["overview", bn ? "ওভারভিউ" : "Overview"], ["application", bn ? "প্রয়োগ" : "Application"], ["documents", bn ? "ডকুমেন্ট" : "Documents"]];
  const [tab, setTab] = useState("overview");

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length][0];
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" className="flex gap-1 border-b border-line">
        {tabs.map(([id, label], i) => (
          <button key={id} id={`tab-${id}`} type="button" role="tab" aria-selected={tab === id} aria-controls={`panel-${id}`} tabIndex={tab === id ? 0 : -1} onClick={() => setTab(id)} onKeyDown={(e) => onKey(e, i)}
            className={cn("min-h-12 border-b-3 px-3 font-semibold sm:px-5", tab === id ? "border-action text-navy" : "border-transparent text-muted hover:text-navy")}>
            {label}
          </button>
        ))}
      </div>
      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="page-fade min-h-52 py-6" key={tab}>
        {tab === "overview" && (
          <p className="max-w-2xl">
            {bn ? `${pick(locale, p.name)} একটি ডেমো আইটেম। আসল পণ্যের বিবরণ, শেড রেঞ্জ ও বৈশিষ্ট্য কোম্পানি নিশ্চিত করার পর এখানে বসবে। ব্যবহার: ${pick(locale, p.use)}।`
              : `${pick(locale, p.name)} is a demo item. The real product description, shade range and properties will appear here once the company confirms them. Intended use: ${p.use.en.toLowerCase()}.`}
          </p>
        )}
        {tab === "application" && (
          <div className="grid gap-6 sm:grid-cols-2">
            {[[t("finder.fiber"), p.fibers.map((f) => pick(locale, fibers[f]))], [t("finder.process"), p.processes.map((f) => pick(locale, processes[f]))]].map(([title, list]) => (
              <div key={title as string}>
                <h3 className="text-base lg:text-base">{title}</h3>
                <ul className="mt-2 border-t border-line">{(list as string[]).map((v) => <li key={v} className="border-b border-line py-2">{v}</li>)}</ul>
              </div>
            ))}
            <p className="text-sm text-muted sm:col-span-2">{bn ? "ডোজিং, তাপমাত্রা ও সময় টেকনিক্যাল টিম ল্যাব ট্রায়ালের পর জানাবে।" : "Dosage, temperature and time are advised by the technical team after a lab trial."}</p>
          </div>
        )}
        {tab === "documents" && (
          <ul className="grid gap-3">
            <li className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-line p-4">
              <span className="flex items-center gap-3"><FileText size={20} strokeWidth={1.5} className="text-navy" />TDS <span className="demo">Demo</span></span>
              <a href={p.tdsFile} download className="btn btn-outline"><Download size={17} strokeWidth={1.5} />{t("cta.tds")}</a>
            </li>
            <li className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-line p-4">
              <span className="flex items-center gap-3"><FileText size={20} strokeWidth={1.5} className="text-navy" />MSDS / SDS</span>
              <Link href={`/contact?form=msds&product=${p.slug}`} className="btn btn-outline">{t("cta.msds")}</Link>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}
