import Image from "@/components/ui/SiteImage";
import { ArrowRight, Boxes, FileCheck2, FlaskConical, Handshake, PackageOpen, Ship, SlidersHorizontal } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ArrowLink, Button, Demo, Photo, SectionHead } from "@/components/ui";
import { LogoMark } from "@/components/ui/Logo";
import { categories } from "@/data/categories";
import { company } from "@/data/company";
import { formatDate, news, newsTypes } from "@/data/news";
import { countLabel, productsIn } from "@/data/products";
import { Link } from "@/i18n/navigation";
import { telUrl } from "@/lib/contact";
import { num, pick } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/* 120° sectors of a circle, as clip-path polygons */
const sector = (from: number) => {
  const pts = ["50% 50%"];
  for (let a = from; a <= from + 120; a += 8) pts.push(`${(50 + 75 * Math.sin((a * Math.PI) / 180)).toFixed(2)}% ${(50 - 75 * Math.cos((a * Math.PI) / 180)).toFixed(2)}%`);
  return `polygon(${pts.join(",")})`;
};

export function Hero() {
  const locale = useLocale();
  const t = useTranslations("cta");
  const bn = locale === "bn";
  const facts = [
    [num(locale, company.since), bn ? "সালে প্রতিষ্ঠিত" : "Established"],
    [num(locale, "100%"), bn ? "দেশীয় মালিকানা" : "Locally owned"],
    [num(locale, categories.length), bn ? "পণ্য ক্যাটাগরি" : "Product categories"],
    [num(locale, 6), bn ? "ইন্ডাস্ট্রি সেক্টর" : "Industry sectors"],
  ];
  const slices = [
    { src: "/images/hero/dyebath.jpg", at: -60, pos: "50% 20%" },
    { src: "/images/hero/fabric.jpg", at: 60, pos: "80% 70%" },
    { src: "/images/hero/lab.jpg", at: 180, pos: "20% 75%" },
  ];
  return (
    <section className="overflow-hidden">
      <div className="wrap grid items-center gap-10 py-10 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">{bn ? "টেক্সটাইল ডাই · কেমিক্যাল · টেকনিক্যাল সাপোর্ট" : "Textile dyes · Chemicals · Technical support"}</p>
          <h1 className="mt-5" data-split>{bn ? "বাংলাদেশের টেক্সটাইল মিলের জন্য রঙ, রসায়ন ও টেকনিক্যাল সাপোর্ট।" : "Colour, chemistry and technical support for Bangladesh’s textile mills."}</h1>
          <p className="lead mt-6">{bn ? "ডাই, কেমিক্যাল, অক্সিলিয়ারি ও মেশিনারি, সাথে ল্যাব ডিপ থেকে ফ্যাক্টরি ট্রায়াল পর্যন্ত পাশে থাকা একটি দল।" : "Dyes, chemicals, auxiliaries and machinery, with a team that stays with you from lab dip to factory trial."}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact?form=quote">{t("quote")}</Button>
            <Button href="/products" variant="outline">{t("explore")}</Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div data-wheel className="absolute inset-0">
                {slices.map((s) => (
                  <div key={s.src} className="absolute inset-0" style={{ clipPath: sector(s.at) }}>
                    <div data-wheel-counter className="absolute inset-0">
                      <Image src={s.src} alt="" fill priority sizes="(min-width:1024px) 34rem, 92vw" className="object-cover" style={{ objectPosition: s.pos }} />
                    </div>
                  </div>
                ))}
                {[60, 180, 300].map((a) => (
                  <span key={a} className="absolute bottom-1/2 left-1/2 h-1/2 w-2 -translate-x-1/2 bg-bg" style={{ transformOrigin: "50% 100%", rotate: `${a}deg` }} />
                ))}
              </div>
            </div>
            <div className="absolute inset-[33%] grid place-items-center rounded-full border-8 border-bg bg-bg">
              <LogoMark className="w-4/5" />
            </div>
          </div>
          <p className="sr-only">{bn ? "ডাই বাথ, কাপড় ও ল্যাবের ছবি" : "Dye bath, fabric and laboratory imagery"}</p>
        </div>
      </div>

      <div className="wrap pb-10">
        <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {facts.map(([value, label], i) => (
            <div key={i} className={cn("flex flex-col py-5 lg:flex-row lg:items-baseline lg:gap-3 lg:py-6", i % 2 === 1 && "border-l border-line pl-5", i > 1 && "border-t border-line lg:border-t-0", i === 2 && "lg:border-l lg:pl-6", i > 0 && "lg:pl-6")}>
              <dd className="order-1 font-display text-3xl font-semibold text-navy">{value}</dd>
              <dt className="order-2 text-sm text-muted">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const SPANS: Record<string, string> = {
  reactive: "col-span-2 row-span-2 lg:col-span-5",
  disperse: "lg:col-span-4", acid: "lg:col-span-3", vat: "lg:col-span-3", cationic: "lg:col-span-4",
  pigment: "lg:col-span-3", "optical-brightener": "lg:col-span-3", auxiliaries: "lg:col-span-3", enzymes: "lg:col-span-3",
  softeners: "lg:col-span-3", finishing: "lg:col-span-4",
};

export function CategoryBento() {
  const locale = useLocale();
  const t = useTranslations();
  const bn = locale === "bn";
  return (
    <section className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHead eyebrow={bn ? "পণ্যের পরিসর" : "Product range"} title={bn ? "ফাইবার ও প্রসেস অনুযায়ী 11 .টি ক্যাটাগরি" : "Eleven categories, organised by what you dye"} />
          <ArrowLink href="/products">{t("cta.all")}</ArrowLink>
        </div>
        <ul className="mt-10 grid grid-flow-dense auto-rows-[11.5rem] grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
          {categories.map((c) => (
            <li key={c.slug} className={SPANS[c.slug]}>
              <Link href={`/products/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-bg hover:border-navy">
                <div className="zoom min-h-0 flex-1">
                  <Image src={c.image} alt="" fill sizes={c.slug === "reactive" ? "(min-width:1024px) 40vw, 100vw" : "(min-width:1024px) 30vw, 50vw"} className="object-cover" />
                </div>
                <div className="flex items-center gap-3 px-3 py-2.5 lg:px-4">
                  <span className="size-4 shrink-0 rounded-sm" style={{ background: c.swatch }} />
                  <span className="min-w-0">
                    <span className="block truncate font-display font-bold text-navy">{pick(locale, c.name)}</span>
                    <span className="mono block text-muted">{c.code} · {countLabel(locale, productsIn(c.slug).length)}</span>
                  </span>
                  <ArrowRight size={16} strokeWidth={1.5} className="ml-auto shrink-0 text-navy transition-transform group-hover:translate-x-1 max-sm:hidden" />
                </div>
              </Link>
            </li>
          ))}
          <li className="col-span-2 lg:col-span-5">
            <Link href="/products#finder" className="group on-dark flex h-full flex-col justify-between rounded-xl bg-navy p-6 text-bg">
              <SlidersHorizontal size={28} strokeWidth={1.5} />
              <span>
                <span className="block font-display text-2xl font-semibold">{t("mega.findTitle")}</span>
                <span className="link-arrow mt-2">{t("mega.findCta")} <ArrowRight size={16} strokeWidth={1.5} /></span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function WhoWeAre() {
  const locale = useLocale();
  const bn = locale === "bn";
  const values = bn
    ? ["বিশ্বাস", "অঙ্গীকার", "নির্ভরযোগ্যতা", "গ্রাহক-মনোযোগ", "উদ্ভাবন", "গুণমান", "সেবা"]
    : ["Trust", "Commitment", "Reliability", "Customer focus", "Innovation", "Quality", "Service"];
  return (
    <section className="section">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="relative pb-16 lg:col-span-6 lg:pb-20">
          <Photo src="/images/about/cones.jpg" alt={bn ? "রঙিন ইয়ার্ন কোন" : "Dyed yarn cones"} className="aspect-[4/3] w-[86%] rounded-xl" clip />
          <Photo src="/images/about/dye.jpg" alt={bn ? "ডাই লিকার" : "Dye liquor close-up"} className="absolute right-0 bottom-0 aspect-square w-[46%] rounded-xl border-8 border-bg" sizes="(min-width:1024px) 25vw, 46vw" clip />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHead eyebrow={bn ? "আমরা কারা" : "Who we are"} title={bn ? "2003 থেকে দেশীয় মালিকানায়" : "Locally owned, built on mill-floor experience"} />
          <p className="lead mt-5">{bn ? `${company.founders.join(" ও ")} 1996 সাল থেকে অর্জিত অভিজ্ঞতা নিয়ে 2003 সালে TeXco Tech প্রতিষ্ঠা করেন।` : `${company.founders.join(" and ")} founded TeXco Tech in 2003, bringing industry experience that began in 1996.`}</p>
          <blockquote className="mt-6 border-l-2 border-action pl-5">
            <p className="mono text-muted">{bn ? "ভিশন" : "Vision"}</p>
            <p className="mt-1 font-display text-xl font-bold text-navy">{pick(locale, company.vision)}</p>
          </blockquote>
          <ul className="mt-6 flex flex-wrap gap-2">
            {values.map((v) => <li key={v} className="mono rounded-sm border border-line px-2.5 py-1">{v}</li>)}
          </ul>
          <ArrowLink href="/about" className="mt-6 min-h-11">{bn ? "আমাদের গল্প পড়ুন" : "Read our story"}</ArrowLink>
        </div>
      </div>
    </section>
  );
}

export function Facilities() {
  const locale = useLocale();
  const bn = locale === "bn";
  const x = (en: string, b: string) => (bn ? b : en);
  const icon = { size: 28, strokeWidth: 1.4 };
  const card = "group flex h-full flex-col rounded-xl border p-6";
  const more = <span className="link-arrow mt-auto pt-4">{x("How it works", "কীভাবে কাজ করে")} <ArrowRight size={16} strokeWidth={1.5} /></span>;
  return (
    <section className="section bg-surface">
      <div className="wrap">
        <SectionHead eyebrow={x("Customer facilities", "গ্রাহক সুবিধা")} title={x("Support that continues after the price is agreed", "দাম ঠিক হওয়ার পরও যে সাপোর্ট চলতে থাকে")} />
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12" data-stagger>
          <li className="md:col-span-2 lg:col-span-5 lg:row-span-2">
            <Link href="/services/product-loan" className={cn(card, "on-dark border-navy bg-navy text-bg lg:p-10")}>
              <Boxes {...icon} />
              <h3 className="mt-6 lg:text-4xl">{x("Product Loan", "প্রোডাক্ট লোন")}</h3>
              <p className="mt-3 max-w-sm opacity-85">{x("Urgent production need? Receive product now and return it on an agreed date.", "জরুরি প্রোডাকশন? এখন পণ্য নিন, ঠিক করা তারিখে ফেরত দিন।")}</p>
              <ol className="mt-8 grid gap-0 border-t border-bg/25">
                {[x("Request", "অনুরোধ"), x("Approval", "অনুমোদন"), x("Delivery", "ডেলিভারি"), x("Return", "ফেরত")].map((s, i) => (
                  <li key={s} className="flex items-center gap-4 border-b border-bg/25 py-3"><span className="mono opacity-60">{num(locale, `0${i + 1}`)}</span>{s}</li>
                ))}
              </ol>
              <p className="mt-4 text-sm opacity-75">{x("Subject to approval and stock availability.", "অনুমোদন ও স্টক থাকা সাপেক্ষে।")}</p>
              {more}
            </Link>
          </li>
          <li className="md:col-span-2 lg:col-span-7">
            <Link href="/lab-support" className={cn(card, "overflow-hidden border-line bg-bg p-0 hover:border-navy sm:flex-row")}>
              <div className="zoom min-h-48 sm:w-1/2"><Image src="/images/facility/swatches.jpg" alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" /></div>
              <div className="flex flex-1 flex-col p-6">
                <FlaskConical {...icon} className="text-navy" />
                <h3 className="mt-4">{x("Shade Matching & Lab Dip", "শেড ম্যাচিং ও ল্যাব ডিপ")}</h3>
                <p className="mt-2 text-muted">{x("Send your reference and receive dips to approve.", "রেফারেন্স পাঠান, অনুমোদনের জন্য ডিপ নিন।")}</p>
                {more}
              </div>
            </Link>
          </li>
          <li className="lg:col-span-4">
            <Link href="/services#factory-trial" className={cn(card, "on-dark relative min-h-64 justify-end overflow-hidden border-navy text-bg")}>
              <Image src="/images/facility/trial.jpg" alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-transparent" />
              <span className="relative">
                <h3>{x("Factory Trial", "ফ্যাক্টরি ট্রায়াল")}</h3>
                <p className="mt-1 text-[0.9375rem]">{x("The recipe, proven on your machines.", "আপনার মেশিনে রেসিপির যাচাই।")}</p>
              </span>
            </Link>
          </li>
          <li className="lg:col-span-3">
            <Link href="/services#sample" className={cn(card, "border-line bg-bg hover:border-navy")}>
              <PackageOpen {...icon} className="text-navy" />
              <h3 className="mt-6">{x("Sample Support", "স্যাম্পল সাপোর্ট")}</h3>
              <p className="mt-2 text-muted">{x("Test before you order.", "অর্ডারের আগে পরীক্ষা করুন।")}</p>
              {more}
            </Link>
          </li>
          <li className="lg:col-span-5">
            <Link href="/services#documents" className={cn(card, "border-line bg-bg hover:border-navy")}>
              <FileCheck2 {...icon} className="text-navy" />
              <h3 className="mt-4">{x("Certificate Support", "সার্টিফিকেট সাপোর্ট")}</h3>
              <ul className="mt-3 grid grid-cols-3 gap-2 text-center">
                {["TDS", "MSDS", "SDS"].map((d) => <li key={d} className="mono border border-dashed border-line py-3 text-navy">{d}</li>)}
              </ul>
              {more}
            </Link>
          </li>
          <li className="lg:col-span-7">
            <Link href="/services#lc" className={cn(card, "border-line bg-bg hover:border-navy sm:flex-row sm:items-center sm:gap-8")}>
              <span className="flex gap-3 text-navy"><Ship {...icon} /><Handshake {...icon} /></span>
              <span className="mt-4 sm:mt-0">
                <h3>{x("LC & Shipment", "LC ও শিপমেন্ট")}</h3>
                <p className="mt-1 text-muted">{x("Help with PI, LC paperwork and order updates from our team.", "PI, LC কাগজপত্র ও অর্ডারের খবরে আমাদের টিমের সহায়তা।")}</p>
                <span className="link-arrow mt-3">{x("How it works", "কীভাবে কাজ করে")} <ArrowRight size={16} strokeWidth={1.5} /></span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function NewsMagazine() {
  const locale = useLocale();
  const bn = locale === "bn";
  const [lead, ...rest] = news;
  const meta = (n: (typeof news)[number]) => (
    <p className="mono flex flex-wrap items-center gap-2 text-muted">
      <time dateTime={n.date}>{formatDate(locale, n.date)}</time> · {pick(locale, newsTypes[n.type])} {n.isDemo && <Demo />}
    </p>
  );
  return (
    <section className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHead eyebrow={bn ? "সংবাদ ও ইভেন্ট" : "News & events"} title={bn ? "ল্যাব ও মাঠ থেকে" : "From the lab and the field"} />
          <ArrowLink href="/news">{bn ? "সব খবর" : "All news"}</ArrowLink>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-7">
            <Link href={`/news#${lead.slug}`} className="group block">
              <div className="zoom aspect-[16/10] rounded-xl" data-clip><Image src={lead.image} alt="" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" /></div>
              <div className="mt-5">{meta(lead)}</div>
              <h3 className="mt-2 group-hover:underline">{pick(locale, lead.title)}</h3>
              <p className="mt-2 text-muted">{pick(locale, lead.text)}</p>
            </Link>
          </article>
          <ul className="divide-y divide-line border-y border-line lg:col-span-5 lg:self-start">
            {rest.map((n) => (
              <li key={n.slug}>
                <Link href={`/news#${n.slug}`} className="group grid grid-cols-[1fr_6rem] items-center gap-4 py-5">
                  <span>
                    {meta(n)}
                    <span className="mt-1 block font-display text-lg leading-snug font-bold text-navy group-hover:underline">{pick(locale, n.title)}</span>
                  </span>
                  <span className="zoom aspect-square rounded-md"><Image src={n.image} alt="" fill sizes="96px" className="object-cover" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function QuoteBand() {
  const locale = useLocale();
  const bn = locale === "bn";
  return (
    <section className="bg-zinc-100  text-bg">
      <div className="wrap text-zinc-600 section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">{bn ? "কোটেশন" : "Request a quote"}</p>
          <h2 className="mt-4 max-w-xl" data-split>{bn ? "পরের ব্যাচের আগে কথা বলি" : "Let’s talk before your next batch"}</h2>
          <p className="mt-5 max-w-lg opacity-85">{bn ? "নাম, কোম্পানি ও ফোন দিন। বার্তা তৈরি হলে WhatsApp বা ইমেইলে পাঠান।" : "Add your name, company and phone. We prepare the message and you send it by WhatsApp or email."}</p>
          <ul className="mt-8 grid gap-2  text-zinc-600 font-display text-2xl font-semibold">
            {company.phones.map((p) => <li key={p}><a href={telUrl(p)} className="">{p}</a></li>)}
            <li><a href={`mailto:${company.email}`} className="break-all ">{company.email}</a></li>
          </ul>
        </div>
        <div className="rounded-xl border border-bg/25 p-6 lg:col-span-5 lg:p-8">
          <InquiryForm kind="mini" dark />
        </div>
      </div>
    </section>
  );
}
