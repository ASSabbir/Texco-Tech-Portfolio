import type { Metadata } from "next";
import { Legal } from "@/components/sections/Legal";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { pageMeta } from "@/lib/seo";

const TITLE = { en: "Terms of Use", bn: "ব্যবহারের শর্তাবলি" };
const DESC = { en: "Terms for using this website.", bn: "এই ওয়েবসাইট ব্যবহারের শর্ত।" };
const SECTIONS: Record<"en" | "bn", [string, string][]> = {
  en: [["About the content", "Content marked Demo is a placeholder and does not describe an actual product, service level or person."], ["No offer or price", "Nothing on this website is a price quotation or a promise of stock. Quotations are issued directly by the company."], ["Technical use", "Always confirm dosage, process and safety information with the technical team and the current safety data sheet."], ["Product loan", "A loan request is subject to company approval and stock availability."], ["Trademarks", "Brand and partner names belong to their respective owners."]],
  bn: [["কনটেন্ট সম্পর্কে", "Demo চিহ্নিত কনটেন্ট নমুনা মাত্র; এটি কোনো প্রকৃত পণ্য, সেবামান বা ব্যক্তির বর্ণনা নয়।"], ["অফার বা দাম নয়", "ওয়েবসাইটের কিছুই দাম বা স্টকের প্রতিশ্রুতি নয়। কোটেশন কোম্পানি সরাসরি দেয়।"], ["কারিগরি ব্যবহার", "ডোজিং, প্রসেস ও নিরাপত্তার তথ্য টেকনিক্যাল টিম ও হালনাগাদ সেফটি ডেটা শিট থেকে নিশ্চিত করুন।"], ["প্রোডাক্ট লোন", "লোনের অনুরোধ কোম্পানির অনুমোদন ও স্টক থাকা সাপেক্ষে।"], ["ট্রেডমার্ক", "ব্র্যান্ড ও পার্টনারের নাম নিজ নিজ মালিকের।"]],
};

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const k = locale === "bn" ? "bn" : "en";
  return pageMeta(locale, "/terms", TITLE[k], DESC[k]);
}

export default async function TermsPage({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const k = locale === "bn" ? "bn" : "en";
  return (
    <>
      <BreadcrumbData locale={locale} items={[[TITLE[k], "/terms"]]} />
      <Legal locale={locale} path="/terms" title={TITLE[k]} sections={SECTIONS[k]} note={x("Draft text. It needs legal review before launch.", "খসড়া লেখা। চালুর আগে আইনি পর্যালোচনা প্রয়োজন।")} />
    </>
  );
}
