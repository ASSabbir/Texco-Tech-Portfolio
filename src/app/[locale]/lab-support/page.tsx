import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Demo, Photo } from "@/components/ui";
import { num } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/lab-support", bn ? "ল্যাব ও টেকনিক্যাল সাপোর্ট" : "Lab and technical support", bn ? "শেড ম্যাচিং, ল্যাব ডিপ, ট্রায়াল ও ফ্যাক্টরি ভিজিট।" : "Shade matching, lab dips, trials and factory visits.", "/images/facility/lab.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Lab & Technical Support", "ল্যাব ও টেকনিক্যাল সাপোর্ট");
  const head = (i: number, h: string, p: string) => (
    <div>
      <p className="mono text-muted">{num(locale, `0${i}`)}</p>
      <h2 className="mt-2">{h}</h2>
      <p className="lead mt-4">{p}</p>
    </div>
  );
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/lab-support"]]} />
      <section className="wrap pt-6">
        <Breadcrumbs items={[{ label: title }]} />
        <div className="mt-8 grid border border-line lg:grid-cols-12">
          <div className="p-6 lg:col-span-6 lg:p-12">
            <h1 className="lg:text-5xl">{x("From a swatch on your desk to a shade on your machine", "টেবিলের সোয়াচ থেকে মেশিনের শেড পর্যন্ত")}</h1>
            <table className="lab-sheet mt-8">
              <tbody>
                <tr><th scope="row">{x("Services", "সেবা")}</th><td>{x("Shade matching, lab dip, trial, factory visit", "শেড ম্যাচিং, ল্যাব ডিপ, ট্রায়াল, ফ্যাক্টরি ভিজিট")}</td></tr>
                <tr><th scope="row">{x("You send", "আপনি পাঠাবেন")}</th><td>{x("Shade reference, fabric, process", "শেড রেফারেন্স, কাপড়, প্রসেস")}</td></tr>
                <tr><th scope="row">{x("Turnaround", "সময়")}</th><td>{x("To be confirmed", "নিশ্চিত করা হবে")}</td></tr>
              </tbody>
            </table>
          </div>
          <Photo src="/images/facility/lab.jpg" alt={x("Laboratory glassware with dye solutions", "ডাই সল্যুশনসহ ল্যাবের কাচপাত্র")} className="min-h-72 lg:col-span-6" priority />
        </div>
      </section>

      {/* shade matching: side-by-side comparison */}
      <section className="wrap section grid items-center gap-10 lg:grid-cols-2">
        {head(1, x("Shade matching", "শেড ম্যাচিং"), x("We compare your standard against trial dips and adjust the recipe until the difference is acceptable to you.", "আপনার স্ট্যান্ডার্ডের সাথে ট্রায়াল ডিপ মিলিয়ে, গ্রহণযোগ্য হওয়া পর্যন্ত রেসিপি ঠিক করি।"))}
        <figure>
          <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-line">
            <div className="flex aspect-[4/5] items-end bg-[var(--sw-reactive)] p-4"><span className="mono rounded-sm bg-bg px-2 py-1">{x("Standard", "স্ট্যান্ডার্ড")}</span></div>
            <div className="flex aspect-[4/5] items-end bg-[color-mix(in_srgb,var(--sw-reactive)_88%,var(--sw-pigment))] p-4"><span className="mono rounded-sm bg-bg px-2 py-1">{x("Trial dip", "ট্রায়াল ডিপ")}</span></div>
          </div>
          <figcaption className="mono mt-3 text-muted">{x("Illustration only. Screen colour differs from real shade.", "শুধু চিত্র। স্ক্রিনের রঙ আসল শেড থেকে আলাদা হতে পারে।")}</figcaption>
        </figure>
      </section>

      {/* lab dip: a lab sheet of strengths */}
      <section className="section bg-surface">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-2">{head(2, x("Lab dip", "ল্যাব ডিপ"), x("A set of dips at stepped strengths helps you approve a shade with confidence.", "বিভিন্ন স্ট্রেন্থের ডিপ দেখে নিশ্চিন্তে শেড অনুমোদন করুন।"))}</div>
          <div className="mt-10 border border-line bg-bg p-4 lg:p-8">
            <p className="mono mb-4 flex flex-wrap items-center justify-between gap-2 text-muted"><span>{x("Lab sheet: sample dip ladder", "ল্যাব শিট: নমুনা ডিপ ল্যাডার")}</span><Demo /></p>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6" data-stagger>
              {[20, 36, 52, 68, 84, 100].map((v, i) => (
                <li key={v} className="border border-line">
                  <span className="block aspect-square" style={{ background: `color-mix(in srgb, var(--sw-disperse) ${v}%, var(--bg))` }} />
                  <span className="mono block px-2 py-2">LD-{num(locale, `0${i + 1}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* trial: process line */}
      <section className="wrap section">
        {head(3, x("Production trial", "প্রোডাকশন ট্রায়াল"), x("The approved lab recipe is scaled up in controlled steps.", "অনুমোদিত ল্যাব রেসিপি নিয়ন্ত্রিত ধাপে বাল্কে নেওয়া হয়।"))}
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
          <span data-draw="x" aria-hidden="true" className="absolute top-2 right-0 left-0 h-0.5 bg-navy max-md:hidden" />
          {[x("Confirm recipe and machine", "রেসিপি ও মেশিন নিশ্চিত"), x("Run a sample lot", "স্যাম্পল লট চালানো"), x("Check shade and fastness", "শেড ও ফাস্টনেস যাচাই"), x("Fix bulk parameters", "বাল্ক প্যারামিটার ঠিক করা")].map((s, i) => (
            <li key={s} className="relative pt-9">
              <span className="absolute top-0 left-0 size-4.5 rounded-full border-3 border-navy bg-bg" />
              <p className="mono text-muted">{num(locale, i + 1)}</p>
              <p className="font-display text-lg font-bold text-navy">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* factory visit: full-bleed image with note */}
      <section className="on-dark relative bg-navy text-bg">
        <Photo src="/images/facility/trial.jpg" alt={x("Dyeing machine", "ডাইং মেশিন")} className="aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2" />
        <div className="wrap section"><div className="lg:w-5/12">{head(4, x("Factory visit", "ফ্যাক্টরি ভিজিট"), "")}<p className="mt-2 text-lg opacity-85">{x("A technical person visits your dyehouse to look at water, machine, recipe and handling together.", "একজন টেকনিক্যাল ব্যক্তি আপনার ডাইহাউসে গিয়ে পানি, মেশিন, রেসিপি ও হ্যান্ডলিং একসাথে দেখেন।")}</p></div></div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">{x("Sample / Lab dip", "স্যাম্পল / ল্যাব ডিপ")}</p>
          <h2 className="mt-3">{x("Ask for a lab dip", "ল্যাব ডিপ চান")}</h2>
          <p className="mt-4 text-muted">{x("Send the prepared message, then courier or hand over your physical reference.", "তৈরি বার্তা পাঠান, তারপর আসল রেফারেন্স কুরিয়ার করুন বা হাতে দিন।")}</p>
        </div>
        <div className="rounded-xl border border-line p-5 lg:col-span-8 lg:p-8"><InquiryForm kind="sample" /></div>
      </section>
    </>
  );
}
