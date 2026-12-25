import { categories } from "./categories";
import { l, num } from "@/lib/i18n";
import type { CategorySlug, Product } from "@/types";

/* Real product names are not yet available: every entry is a labelled demo item. */
const brandFor: Partial<Record<CategorySlug, string[]>> = {
  reactive: ["Sunfix", "Sunzol", "Suncion"],
  disperse: ["Suncron"],
  acid: ["Suncid"],
};
const counts: Partial<Record<CategorySlug, number>> = { reactive: 3, disperse: 3, auxiliaries: 3, softeners: 3 };
const bnLetter = ["এ", "বি", "সি"];

export const products: Product[] = categories.flatMap((cat) =>
  Array.from({ length: counts[cat.slug] ?? 2 }, (_, i): Product => {
    const letter = "ABC"[i];
    const short = cat.name.en.replace(/ (Dyes|Agents)$/, "").replace(/s$/, "").replace("Dyeing Auxiliarie", "Auxiliary");
    const shortBn = cat.name.bn.replace(/ (ডাই|এজেন্ট)$/, "");
    return {
      slug: `demo-${cat.slug}-series-${letter.toLowerCase()}`,
      code: `TX-${cat.code}-${100 * (i + 1) + 1}`,
      name: l(`Demo ${short} Series ${letter}`, `ডেমো ${shortBn} সিরিজ ${bnLetter[i]}`),
      category: cat.slug,
      brand: brandFor[cat.slug]?.[i % brandFor[cat.slug]!.length],
      fibers: i === 1 && cat.fibers.length > 2 ? cat.fibers.slice(0, 2) : cat.fibers,
      processes: i === 0 ? cat.processes : cat.processes.slice(0, Math.max(1, cat.processes.length - i)),
      series: `Series ${letter}`,
      use: cat.use,
      certificates: [],
      documentSlot: i % 2 === 0 ? "product" : "company",
      tdsFile: "/docs/demo-tds.pdf",
      isDemo: true,
    };
  }),
);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (c: string) => products.filter((p) => p.category === c);
export const countLabel = (locale: string, n: number) =>
  locale === "bn" ? `${num(locale, n)}টি পণ্য` : `${n} product${n === 1 ? "" : "s"}`;

export const machinery = [
  { slug: "lab-dyeing", name: l("Demo Lab Dyeing Machine", "ডেমো ল্যাব ডাইং মেশিন"), note: l("Small-batch trials and lab dips", "ছোট ব্যাচের ট্রায়াল ও ল্যাব ডিপ") },
  { slug: "sample-jet", name: l("Demo Sample Jet Dyeing Unit", "ডেমো স্যাম্পল জেট ডাইং ইউনিট"), note: l("Scale-up checks before bulk", "বাল্কের আগে স্কেল-আপ যাচাই") },
  { slug: "dosing", name: l("Demo Chemical Dosing System", "ডেমো কেমিক্যাল ডোজিং সিস্টেম"), note: l("Repeatable chemical addition", "বারবার একই মাত্রায় কেমিক্যাল যোগ") },
];
