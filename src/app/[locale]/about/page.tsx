import type { Metadata } from "next";
import Image from "@/components/ui/SiteImage";
import { Quote } from "lucide-react";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Demo, Photo, SectionHead } from "@/components/ui";
import { company } from "@/data/company";
import { num, pick } from "@/lib/i18n";
import { resolveImage } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/about", bn ? "আমাদের কথা" : "About us", bn ? "2003 সালে প্রতিষ্ঠিত শতভাগ দেশীয় টেক্সটাইল ডাই ও কেমিক্যাল সরবরাহকারী।" : "A 100% locally owned textile dyes and chemicals supplier, established 2003.", "/images/about/years.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("About", "আমাদের কথা");
  const timeline = [
    ["1996", x("Founders' industry experience begins", "প্রতিষ্ঠাতাদের শিল্প অভিজ্ঞতা শুরু"), x("The technical grounding the company is built on.", "যে কারিগরি ভিত্তির ওপর কোম্পানি দাঁড়িয়ে।")],
    ["2003", x("TeXco Tech established", "TeXco Tech প্রতিষ্ঠা"), x("A locally owned supplier for Bangladesh's textile mills.", "বাংলাদেশের টেক্সটাইল মিলের জন্য দেশীয় সরবরাহকারী।")],
    ["2025", x("OHYOUNG technical seminar", "OHYOUNG টেকনিক্যাল সেমিনার"), x("A joint seminar on Sunfix HP and Suncron APEX.", "Sunfix HP ও Suncron APEX নিয়ে যৌথ সেমিনার।")],
  ];
  const values: [string, string, string][] = [
    [x("Trust", "বিশ্বাস"), x("We say what we know, and confirm what we don't.", "যা জানি বলি, যা জানি না তা যাচাই করে বলি।"), "var(--brand-navy)"],
    [x("Commitment", "অঙ্গীকার"), x("A request is followed through to its answer.", "প্রতিটি অনুরোধের উত্তর পর্যন্ত পাশে থাকি।"), "var(--brand-navy)"],
    [x("Reliability", "নির্ভরযোগ্যতা"), x("Consistent supply and consistent advice.", "ধারাবাহিক সরবরাহ ও ধারাবাহিক পরামর্শ।"), "var(--brand-navy)"],
    [x("Customer focus", "গ্রাহক-মনোযোগ"), x("The mill's production problem comes first.", "মিলের প্রোডাকশন সমস্যাই আগে।"), "var(--brand-navy)"],
    [x("Innovation", "উদ্ভাবন"), x("Bringing newer technology and products to the floor.", "নতুন প্রযুক্তি ও পণ্য কারখানায় পৌঁছে দেওয়া।"), "var(--brand-navy)"],
    [x("Quality", "গুণমান"), x("Handled, stored and documented with care.", "যত্নের সাথে হ্যান্ডলিং, সংরক্ষণ ও নথিভুক্তি।"), "var(--brand-navy)"],
    [x("Service", "সেবা"), x("Support does not stop at delivery.", "ডেলিভারিতেই সাপোর্ট শেষ হয় না।"), "var(--brand-navy)"],
  ];

  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/about"]]} />
      <section className="wrap pt-6 pb-14">
        <Breadcrumbs items={[{ label: title }]} />
        <p aria-hidden="true" className="mt-4 bg-navy bg-cover bg-center bg-clip-text font-display text-[34vw] leading-[0.95] font-semibold tracking-tighter text-transparent lg:text-[22rem]" style={{ backgroundImage: `url("${resolveImage("/images/about/years.jpg", 720)}")` }}>{num(locale, company.since)}</p>
        <div className="mt-4 grid gap-4 border-t border-line pt-6 lg:grid-cols-12">
          <h1 className="lg:col-span-7 lg:text-5xl">{x("Textile chemistry, locally owned since 2003", "2003 থেকে দেশীয় টেক্সটাইল কেমিস্ট্রি")}</h1>
          <p className="lead lg:col-span-5">{x("TeXco Tech supplies dyes, chemicals, auxiliaries, machinery and technical support to Bangladesh's textile industry.", "TeXco Tech বাংলাদেশের টেক্সটাইল শিল্পে ডাই, কেমিক্যাল, অক্সিলিয়ারি, মেশিনারি ও টেকনিক্যাল সাপোর্ট দেয়।")}</p>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><div className="lg:sticky lg:top-28"><SectionHead eyebrow={x("Company story", "কোম্পানির গল্প")} title={x("Experience first, company second", "আগে অভিজ্ঞতা, তারপর কোম্পানি")} /></div></div>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span data-draw="y" aria-hidden="true" className="absolute top-2 bottom-2 left-1.5 w-0.5 bg-navy" />
            {timeline.map(([year, head, text]) => (
              <li key={year} className="relative pb-12 pl-10 last:pb-0">
                <span className="absolute top-3 left-0 size-3.5 rounded-full border-3 border-navy bg-bg" />
                <p className="font-display text-4xl font-semibold text-navy">{num(locale, year)}</p>
                <h3 className="mt-1">{head}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="on-dark bg-navy px-5 py-16 text-bg md:px-12 lg:py-24">
          <h2 className="eyebrow">{x("Mission", "মিশন")}</h2>
          <p className="mt-6 max-w-lg font-display text-3xl font-semibold lg:text-4xl lg:leading-snug">{pick(locale, company.mission)}</p>
        </div>
        <div className="bg-surface px-5 py-16 md:px-12 lg:py-24">
          <h2 className="mono text-navy">{x("Vision", "ভিশন")}</h2>
          <p className="mt-6 max-w-lg font-display text-3xl font-semibold text-navy lg:text-4xl lg:leading-snug">{pick(locale, company.vision)}</p>
        </div>
      </section>

      <section className="wrap section">
        <SectionHead eyebrow={x("Values", "মূল্যবোধ")} title={x("Seven things we hold to", "যে সাতটি বিষয়ে আমরা অটল")} />
        <ul className="mt-10 grid gap-x-16 md:grid-cols-2" data-stagger>
          {values.map(([name, text, color]) => (
            <li key={name} className="flex items-start gap-5 border-t border-line py-5">
              <span className="mt-3 size-2.5 shrink-0 rounded-sm" style={{ background: color }} />
              <span><h3 className="text-xl lg:text-2xl">{name}</h3><p className="text-muted">{text}</p></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section border-y border-line">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3"><Quote size={56} strokeWidth={1} className="text-navy" aria-hidden="true" /><h2 className="mt-4 text-2xl lg:text-3xl">{x("From the management", "ব্যবস্থাপনার বার্তা")} <Demo /></h2></div>
          <div className="max-w-2xl space-y-4 text-lg lg:col-span-8 lg:col-start-5 lg:text-xl">
            <p>{x("Dear partners,", "প্রিয় সহযোগীবৃন্দ,")}</p>
            <p>{x("A dyehouse cannot afford surprises. Our work is to bring dependable chemistry to your floor, and to stay close enough to help when a shade, a fabric or a schedule does not behave as planned.", "ডাইহাউসে অনাকাঙ্ক্ষিত চমকের জায়গা নেই। আমাদের কাজ আপনার কারখানায় নির্ভরযোগ্য কেমিস্ট্রি পৌঁছে দেওয়া, আর শেড, কাপড় বা সময়সূচি পরিকল্পনামতো না চললে পাশে থাকা।")}</p>
            <p>{x("Thank you for the trust you place in our team.", "আমাদের দলের ওপর আস্থা রাখার জন্য ধন্যবাদ।")}</p>
            <p className="mono text-muted">{x("Sample message pending company approval", "কোম্পানির অনুমোদনের অপেক্ষায় থাকা নমুনা বার্তা")}</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <SectionHead eyebrow={x("Team", "দল")} title={x("Founders", "প্রতিষ্ঠাতা")} />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <ul className="grid grid-cols-2 gap-4 lg:col-span-7">
            {company.founders.map((f, i) => (
              <li key={f} className={i === 1 ? "lg:mt-16" : ""}>
                <Photo src={`/images/team/founder-${i + 1}.jpg`} alt={x("Portrait placeholder", "ছবির প্লেসহোল্ডার")} className="aspect-[4/5] rounded-xl" sizes="(min-width:1024px) 30vw, 50vw" />
                <h3 className="mt-4 text-lg lg:text-xl">{f}</h3>
                <p className="mono text-muted">{x("Founder", "প্রতিষ্ঠাতা")} <Demo className="ml-1" /></p>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="mono text-muted">{x("Departments", "বিভাগ")} <Demo /></p>
            <ul className="mt-3 border-t-3 border-navy">
              {[x("Sales and key accounts", "সেলস ও কি অ্যাকাউন্টস"), x("Technical service and lab", "টেকনিক্যাল সার্ভিস ও ল্যাব"), x("Supply chain and warehouse", "সাপ্লাই চেইন ও ওয়্যারহাউস"), x("Commercial and import", "কমার্শিয়াল ও ইমপোর্ট"), x("Accounts and administration", "হিসাব ও প্রশাসন")].map((d) => <li key={d} className="border-b border-line py-4 font-semibold">{d}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="wrap"><h2 className="mb-6">{x("Office, lab and warehouse", "অফিস, ল্যাব ও ওয়্যারহাউস")}</h2></div>
        <ul className="wrap flex snap-x gap-4 overflow-x-auto pb-4" tabIndex={0} aria-label={x("Gallery", "গ্যালারি")}>
          {([["office", x("Office", "অফিস")], ["lab", x("Lab", "ল্যাব")], ["warehouse", x("Warehouse", "ওয়্যারহাউস")]] as const).map(([k, label]) => (
            <li key={k} className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[46%]">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={`/images/facility/${k}.jpg`} alt={label} fill sizes="(min-width:1024px) 46vw, 85vw" className="object-cover" /></div>
                <figcaption className="mono mt-3 flex items-center gap-2">{label} <Demo /></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
