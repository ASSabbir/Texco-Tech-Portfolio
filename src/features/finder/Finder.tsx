"use client";
import { LayoutGrid, Rows3, SearchX, SlidersHorizontal } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { categories, fibers, processes } from "@/data/categories";
import { countLabel, products } from "@/data/products";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { num, pick } from "@/lib/i18n";
import { setQuery, useQuery } from "@/lib/url";
import { ProductCard } from "./ProductCard";

const KEYS = ["fiber", "process", "category", "certificate"] as const;
type Key = (typeof KEYS)[number];

export function Finder() {
  const t = useTranslations("finder");
  const locale = useLocale();
  const query = useQuery();
  const [view, setView] = useState<"list" | "grid">("list");
  const [sheet, setSheet] = useState(false);

  const selected = Object.fromEntries(KEYS.map((k) => [k, query.get(k)?.split(",").filter(Boolean) ?? []])) as Record<Key, string[]>;
  const active = KEYS.reduce((n, k) => n + selected[k].length, 0);

  // OR inside a group, AND across groups
  const matches = (p: (typeof products)[number], s: Record<Key, string[]>) =>
    (!s.fiber.length || s.fiber.some((v) => p.fibers.includes(v as never))) &&
    (!s.process.length || s.process.some((v) => p.processes.includes(v as never))) &&
    (!s.category.length || s.category.includes(p.category)) &&
    (!s.certificate.length || s.certificate.includes(p.documentSlot));
  const results = products.filter((p) => matches(p, selected));

  const toggle = (key: Key, value: string) => {
    const next = new URLSearchParams(location.search);
    const list = selected[key].includes(value) ? selected[key].filter((v) => v !== value) : [...selected[key], value];
    if (list.length) next.set(key, list.join(","));
    else next.delete(key);
    setQuery(next);
  };
  const reset = () => setQuery(new URLSearchParams());

  const groups: { key: Key; options: [string, string][] }[] = [
    { key: "fiber", options: Object.entries(fibers).map(([k, v]) => [k, pick(locale, v)]) },
    { key: "process", options: Object.entries(processes).map(([k, v]) => [k, pick(locale, v)]) },
    { key: "category", options: categories.map((c) => [c.slug, pick(locale, c.name)]) },
    { key: "certificate", options: [["product", t("certProduct")], ["company", t("certCompany")]] },
  ];

  const filters = (prefix: string) =>
    groups.map((g) => (
      <fieldset key={g.key} className="border-b border-line py-4">
        <legend className="mono float-left mb-2 w-full text-muted">{t(g.key)}</legend>
        <div className="clear-both">
          {g.options.map(([value, label]) => (
            <label key={value} htmlFor={`${prefix}-${g.key}-${value}`} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-[0.9375rem] hover:text-blue">
              <input id={`${prefix}-${g.key}-${value}`} type="checkbox" className="size-4.5 accent-navy" checked={selected[g.key].includes(value)} onChange={() => toggle(g.key, value)} />
              {label}
            </label>
          ))}
          {g.key === "certificate" && <p className="mt-2 text-sm text-muted">{t("certNote")}</p>}
        </div>
      </fieldset>
    ));

  return (
    <div>
      {/* shade strip */}
      <div className="mb-10">
        <p className="mono mb-2 text-muted">{t("shade")}</p>
        <ul className="grid grid-cols-6 gap-1 lg:grid-cols-11">
          {categories.map((c) => {
            const on = selected.category.includes(c.slug);
            return (
              <li key={c.slug}>
                <button type="button" aria-pressed={on} aria-label={`${c.code} ${pick(locale, c.name)}`} title={pick(locale, c.name)} onClick={() => toggle("category", c.slug)} className={cn("block w-full border-b-3 pb-1.5", on ? "border-navy" : "border-transparent hover:border-line")}>
                  <span className="block h-12 rounded-sm" style={{ background: c.swatch }} />
                  <span className={cn("mono mt-1 block", on ? "text-navy" : "text-muted")}>{c.code}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block" aria-label={t("filters")}>
          <div className="border-t-3 border-navy">{filters("side")}</div>
          {active > 0 && <button type="button" onClick={reset} className="btn btn-outline mt-4 w-full">{t("reset")}</button>}
        </aside>

        <div className="lg:col-span-9">
          <h2 className="sr-only">{t("title")}</h2>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold text-navy" aria-live="polite">{countLabel(locale, results.length)}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setSheet(true)} className="btn btn-outline lg:hidden">
                <SlidersHorizontal size={17} strokeWidth={1.5} />{t("filters")}{active > 0 && ` (${num(locale, active)})`}
              </button>
              {([["list", Rows3], ["grid", LayoutGrid]] as const).map(([v, Icon]) => (
                <button key={v} type="button" aria-pressed={view === v} aria-label={t(v)} onClick={() => setView(v)} className={cn("grid size-11 place-items-center rounded-md border", view === v ? "border-navy bg-navy text-bg" : "border-line text-navy hover:border-navy")}>
                  <Icon size={18} strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          {results.length ? (
            <ul className={cn("grid gap-3", view === "grid" && "sm:grid-cols-2 xl:grid-cols-3")}>
              {results.map((p) => <ProductCard key={p.slug} p={p} view={view} />)}
            </ul>
          ) : (
            <div className="grid justify-items-center gap-3 rounded-xl border border-dashed border-line px-6 py-20 text-center">
              <SearchX size={40} strokeWidth={1.2} className="text-navy" />
              <h3>{t("emptyTitle")}</h3>
              <p className="max-w-sm text-muted">{t("emptyText")}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={reset} className="btn btn-outline">{t("reset")}</button>
                <Link href="/contact?form=contact" className="btn btn-action">{t("expert")}</Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <Drawer
        open={sheet}
        onClose={() => setSheet(false)}
        side="bottom"
        title={t("filters")}
        footer={
          <div className="grid grid-cols-[auto_1fr] gap-2">
            <button type="button" onClick={reset} className="btn btn-outline">{t("reset")}</button>
            <button type="button" onClick={() => setSheet(false)} className="btn btn-action">{t("show")} ({num(locale, results.length)})</button>
          </div>
        }
      >
        <div className="px-5">{filters("sheet")}</div>
      </Drawer>
    </div>
  );
}
