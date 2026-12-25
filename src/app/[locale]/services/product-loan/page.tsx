import type { Metadata } from "next";
import { CalendarDays, CircleAlert } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Photo } from "@/components/ui";
import { num } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/services/product-loan", bn ? "প্রোডাক্ট লোন সাপোর্ট" : "Product loan support", bn ? "জরুরি প্রোডাকশনে পণ্য নিন, পরে ফেরত দিন। অনুমোদন সাপেক্ষে।" : "Receive product for urgent production and return it later. Subject to approval.", "/images/facility/warehouse.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Product Loan", "প্রোডাক্ট লোন");
  const steps = [
    [x("Request", "অনুরোধ"), x("You send the product, quantity and dates.", "পণ্য, পরিমাণ ও তারিখ জানান।")],
    [x("Review", "রিভিউ"), x("Our team checks the request and availability.", "আমাদের টিম অনুরোধ ও স্টক যাচাই করে।")],
    [x("Approval", "অনুমোদন"), x("The company confirms terms with you.", "কোম্পানি আপনার সাথে শর্ত নিশ্চিত করে।")],
    [x("Product delivery", "পণ্য ডেলিভারি"), x("Approved product reaches your unit.", "অনুমোদিত পণ্য আপনার ইউনিটে পৌঁছায়।")],
    [x("Return", "ফেরত"), x("You return it on the agreed date, or in stages.", "ঠিক করা তারিখে বা ধাপে ধাপে ফেরত দেন।")],
  ];
  return (
    <>
      <BreadcrumbData locale={locale} items={[[x("Services", "সেবা"), "/services"], [title, "/services/product-loan"]]} />
      <section className="wrap grid items-center gap-10 pt-6 pb-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Breadcrumbs items={[{ label: x("Services", "সেবা"), href: "/services" }, { label: title }]} />
          <h1 className="mt-10">{x("Keep the line running. Return the product later.", "লাইন চালু রাখুন। পণ্য পরে ফেরত দিন।")}</h1>
          <p className="lead mt-6">{x("When production is urgent and your own supply has not arrived, you can request product on loan and return it on a set date or in stages.", "প্রোডাকশন জরুরি অথচ নিজের সাপ্লাই পৌঁছেনি, তখন লোনে পণ্যের অনুরোধ করতে পারেন এবং নির্ধারিত তারিখে বা ধাপে ধাপে ফেরত দিতে পারেন।")}</p>
          <p className="mt-6 inline-flex items-center gap-3 rounded-md border border-line bg-surface px-4 py-3 font-semibold text-navy"><CircleAlert size={20} strokeWidth={1.5} />{x("Subject to approval and stock availability", "অনুমোদন ও স্টক থাকা সাপেক্ষে")}</p>
        </div>
        <Photo src="/images/facility/warehouse.jpg" alt={x("Chemical drums on warehouse racks", "গুদামের তাকে কেমিক্যাল ড্রাম")} className="aspect-[4/3] rounded-xl lg:col-span-5 lg:aspect-[4/5]" priority />
      </section>

      <section className="on-dark bg-navy text-bg">
        <div className="wrap section">
          <h2>{x("Five steps", "পাঁচটি ধাপ")}</h2>
          <div className="relative mt-10">
            <ol className="grid gap-8 lg:grid-cols-5 lg:gap-0">
              {steps.map(([h, d], i) => (
                <li key={h} className="border-l-3 border-bg/40 pl-5 lg:border-t-3 lg:border-l-0 lg:pt-6 lg:pr-6 lg:pl-0">
                  <p className="font-display text-5xl font-semibold ">{num(locale, i + 1)}</p>
                  <h3 className="mt-3 text-xl lg:text-xl">{h}</h3>
                  <p className="mt-2 text-[0.9375rem] opacity-80">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-10 flex max-w-2xl gap-3 text-[0.9375rem] opacity-80"><CalendarDays size={20} strokeWidth={1.5} className="mt-1 shrink-0" />{x("Review and approval are done by the company outside this website. No balances or customer records are shown here.", "রিভিউ ও অনুমোদন কোম্পানি ওয়েবসাইটের বাইরে করে। এখানে কোনো ব্যালান্স বা গ্রাহক রেকর্ড দেখানো হয় না।")}</p>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-12" id="apply">
        <div className="lg:col-span-4">
          <p className="eyebrow">{x("Apply", "আবেদন")}</p>
          <h2 className="mt-3">{x("Prepare your loan request", "লোনের অনুরোধ তৈরি করুন")}</h2>
          <p className="mt-4 text-muted">{x("Fill in the form, then send the prepared message by WhatsApp or email.", "ফর্ম পূরণ করে তৈরি বার্তাটি WhatsApp বা ইমেইলে পাঠান।")}</p>
        </div>
        <div className="rounded-xl border border-line p-5 lg:col-span-8 lg:p-8"><InquiryForm kind="loan" /></div>
      </section>
    </>
  );
}
