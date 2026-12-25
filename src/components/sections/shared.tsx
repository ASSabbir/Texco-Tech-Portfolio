import { FileText } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Marquee } from "@/components/motion/Marquee";
import { Demo } from "@/components/ui";
import { brands, partner } from "@/data/company";
import { workflow } from "@/data/services";
import { Link } from "@/i18n/navigation";
import { num, pick } from "@/lib/i18n";
import Image from "next/image";

export function BrandMarquee() {
  const locale = useLocale();
  return (
    <section className="border-y border-line py-7" aria-label={locale === "bn" ? "প্রিন্সিপাল ব্র্যান্ড" : "Principal brands"}>
      <p className="wrap mono mb-3 text-center text-muted">{locale === "bn" ? "প্রিন্সিপাল ব্র্যান্ড" : "Principal brands we supply"}</p>
      <Marquee label="Brands" speed={38}>
        {[...brands, ...brands].map((b, i) => (
          <Link key={i} href={`/brands#${b.slug}`} tabIndex={i >= brands.length ? -1 : undefined} className="flex items-center gap-8 px-8 font-display text-3xl font-semibold tracking-tight text-navy hover:text-action lg:text-4xl">
            {b.name}
            <span className="h-6 w-px bg-line" aria-hidden="true" />
          </Link>
        ))}
      </Marquee>
    </section>
  );
}

export function PartnerMarquees() {
  const locale = useLocale();
  const half = Math.ceil(partner.length / 2);

  const rows = [
    partner.slice(0, half),
    partner.slice(half),
  ];

  return (
    <section className="section overflow-hidden" aria-labelledby="partners-title">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">
            {locale === "bn" ? "গ্লোবাল পার্টনার" : "Global partners"}
          </p>

          <h2 id="partners-title" className="mt-3 max-w-2xl" data-split>
            {locale === "bn"
              ? "বিশ্বের নানা প্রান্তের প্রস্তুতকারকদের সাথে"
              : "Names behind the chemistry we bring"}
          </h2>
        </div>
      </div>

      {rows.map((row, r) => (
        <Marquee
          key={r}
          label={`Partners ${r + 1}`}
          reverse={r === 1}
          speed={50}
        >
          {[...row, ...row].map((p, i) => (
            <div
              key={`${p.id}-${i}`}
              className="mx-3 mb-3 flex h-24 w-52 shrink-0 items-center justify-center rounded-md border border-line bg-white p-5"
            >
              <Image
                src={p.logo}
                alt={p.name}
                width={180}
                height={65}
                sizes="180px"
                className="h-16 w-full object-contain"
              />
            </div>
          ))}
        </Marquee>
      ))}
    </section>
  );
}

export function Process() {
  const locale = useLocale();
  return (
    <ol className="relative mt-12 grid gap-10 lg:grid-cols-4 lg:gap-6">
      <span data-draw="x" aria-hidden="true" className="absolute top-6 right-0 left-0 hidden h-0.5 bg-navy lg:block" />
      <span data-draw="y" aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-0.5 bg-navy lg:hidden" />
      {workflow.map((step, i) => (
        <li key={i} className="relative pl-20 lg:pt-20 lg:pl-0">
          <span className="mono absolute top-0 left-0 grid size-12.5 place-items-center rounded-full border-2 border-navy bg-navy text-base text-bg">{num(locale, `0${i + 1}`)}</span>
          <h3>{pick(locale, step.title)}</h3>
          <p className="mt-2 max-w-xs text-muted">{pick(locale, step.text)}</p>
        </li>
      ))}
    </ol>
  );
}

export function CertificateFrames() {
  const t = useTranslations("common");
  const locale = useLocale();
  const names = locale === "bn"
    ? ["কোম্পানি সার্টিফিকেট", "কোম্পানি সার্টিফিকেট", "প্রোডাক্ট সার্টিফিকেট", "প্রোডাক্ট সার্টিফিকেট"]
    : ["Company certificate", "Company certificate", "Product certificate", "Product certificate"];
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4" data-stagger>
      {names.map((n, i) => (
        <li key={i} className="relative flex aspect-[3/4] flex-col border border-line bg-bg p-4 lg:p-6">
          <span className="absolute top-0 right-0 size-8 border-b border-l border-line bg-surface" aria-hidden="true" />
          <FileText size={26} strokeWidth={1.2} className="text-navy" />
          <span className="mt-5 grid gap-2" aria-hidden="true">
            {[100, 82, 92, 60].map((w) => <i key={w} className="h-1.5 rounded-full bg-surface" style={{ width: `${w}%` }} />)}
          </span>
          <span className="mt-auto">
            <span className="block font-semibold text-navy">{n}</span>
            <span className="mono block text-muted">{t("pending")}</span>
            <Demo className="mt-2" />
          </span>
        </li>
      ))}
    </ul>
  );
}
