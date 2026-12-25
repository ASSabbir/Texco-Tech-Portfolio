import { l } from "@/lib/i18n";
import type { L } from "@/types";

export type NewsType = "seminar" | "expo" | "product";
export const newsTypes: Record<NewsType, L> = { expo: l("Expo", "এক্সপো"), seminar: l("Seminar", "সেমিনার"), product: l("New product", "নতুন পণ্য") };

export const news: { slug: string; type: NewsType; date: string; image: string; title: L; text: L; isDemo: boolean }[] = [
  { slug: "ohyoung-seminar-2025", type: "seminar", date: "2025-04-26", image: "/images/news/seminar.jpg", isDemo: false,
    title: l("OHYOUNG and TeXco Tech technical seminar", "OHYOUNG ও TeXco Tech টেকনিক্যাল সেমিনার"),
    text: l("A technical seminar covering Sunfix HP and Suncron APEX.", "Sunfix HP ও Suncron APEX নিয়ে একটি টেকনিক্যাল সেমিনার।") },
  { slug: "demo-expo", type: "expo", date: "2025-02-18", image: "/images/news/expo.jpg", isDemo: true,
    title: l("Meet our team at a textile machinery expo", "টেক্সটাইল মেশিনারি এক্সপোতে আমাদের টিম"),
    text: l("Sample entry showing how an exhibition announcement will appear.", "প্রদর্শনীর ঘোষণা কেমন দেখাবে তার নমুনা।") },
  { slug: "demo-softener", type: "product", date: "2024-11-05", image: "/images/news/launch.jpg", isDemo: true,
    title: l("New softener range for knit fabric", "নিট কাপড়ের জন্য নতুন সফটনার রেঞ্জ"),
    text: l("Sample entry showing how a product announcement will appear.", "নতুন পণ্যের ঘোষণা কেমন দেখাবে তার নমুনা।") },
  { slug: "demo-workshop", type: "seminar", date: "2024-08-22", image: "/images/news/workshop.jpg", isDemo: true,
    title: l("Lab workshop on shade reproducibility", "শেড রিপ্রোডিউসিবিলিটি নিয়ে ল্যাব ওয়ার্কশপ"),
    text: l("Sample entry showing how a training event will appear.", "প্রশিক্ষণ আয়োজন কেমন দেখাবে তার নমুনা।") },
];

export const formatDate = (locale: string, iso: string) =>
  new Intl.DateTimeFormat(locale === "bn" ? "bn-BD-u-nu-latn" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
