import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { useLocale } from "next-intl";
import { use } from "react";
import { HomeFinder } from "@/components/sections/home/HomeFinder";
import { CategoryBento, Facilities, Hero, NewsMagazine, QuoteBand, WhoWeAre } from "@/components/sections/home/sections";
import { Sectors } from "@/components/sections/home/Sectors";
import { BrandMarquee, CertificateFrames, PartnerMarquees, Process } from "@/components/sections/shared";
import { SectionHead } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return {
    ...pageMeta(locale, "", bn ? "TeXco Tech | টেক্সটাইল ডাই, কেমিক্যাল ও টেকনিক্যাল সাপোর্ট" : "TeXco Tech | Textile dyes, chemicals and technical support",
      bn ? "2003 সাল থেকে বাংলাদেশের টেক্সটাইল মিলের জন্য ডাই, কেমিক্যাল, অক্সিলিয়ারি, মেশিনারি ও টেকনিক্যাল সাপোর্ট।" : "Dyes, chemicals, auxiliaries, machinery and technical support for Bangladesh’s textile mills since 2003."),
    title: { absolute: bn ? "TeXco Tech | টেক্সটাইল ডাই ও কেমিক্যাল" : "TeXco Tech | Textile dyes and chemicals" },
  };
}

function Home() {
  const bn = useLocale() === "bn";
  return (
    <>
      <Hero />
      <BrandMarquee />
      <CategoryBento />

            <section className="on-dark bg-ink text-bg">
        <div className="wrap section">
          <h2>{bn ? "আপনার সমাধান খুঁজুন" : "Find your solution"}</h2>
          <p className="mt-3 max-w-2xl opacity-80">{bn ? "ফাইবার, প্রসেস আর ক্যাটাগরি বেছে নিন, আপনার কাজের উপযোগী পণ্য দেখুন।" : "Choose your fiber, process and category to see the products that fit your job."}</p>
          <HomeFinder />
        </div>
      </section>

      <WhoWeAre />
      <Facilities />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={bn ? "ইন্ডাস্ট্রি" : "Industry sectors"} title={bn ? "ছয়টি সেক্টর, ছয় ধরনের চ্যালেঞ্জ" : "Six sectors, six different problems to solve"} className="mb-10" />
          <Sectors />
        </div>
      </section>

      <section className="section border-y border-line">
        <div className="wrap">
          <SectionHead eyebrow={bn ? "আমাদের কাজের ধারা" : "How we work"} title={bn ? "প্রথম প্রশ্ন থেকে সাপ্লাই পর্যন্ত" : "From first question to steady supply"} />
          <Process />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <SectionHead className="lg:col-span-4" eyebrow={bn ? "সার্টিফিকেট" : "Certificates"} title={bn ? "যাচাই হলেই প্রকাশ" : "Published only once verified"}
            text={bn ? "কোম্পানি ও প্রোডাক্ট সার্টিফিকেট আলাদাভাবে দেখানো হবে, বৈধ নথি পাওয়ার পর।" : "Company and product certificates will be shown separately, after valid documents are received."} />
          <div className="lg:col-span-8"><CertificateFrames /></div>
        </div>
      </section>

      <div className="border-t border-line"><NewsMagazine /></div>
      <div className="border-t border-line"><PartnerMarquees /></div>
      <QuoteBand />
    </>
  );
}

export default function Page({ params }: Props) {
  setRequestLocale(use(params).locale);
  return <Home />;
}
