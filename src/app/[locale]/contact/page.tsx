import type { Metadata } from "next";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { ContactForms } from "@/components/forms/ContactForms";
import { MapBlock } from "@/components/sections/MapBlock";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Demo } from "@/components/ui";
import { company } from "@/data/company";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/contact", bn ? "যোগাযোগ ও কোটেশন" : "Contact and quotes", bn ? "মহাখালী অফিস, ফোন, ইমেইল ও কোটেশন ফর্ম।" : "Mohakhali office, phone, email and quote forms.", "/images/facility/office.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Contact", "যোগাযোগ");
  const rows = [
    [Phone, x("Phone", "ফোন"), company.phones.map((p) => <a key={p} href={telUrl(p)} className="block hover:underline">{p}</a>)],
    [Printer, x("Fax", "ফ্যাক্স"), company.fax],
    [Mail, x("Email", "ইমেইল"), <a key="m" href={`mailto:${company.email}`} className="hover:underline">{company.email}</a>],
    [FaWhatsapp, "WhatsApp", <span key="w" className="flex flex-wrap items-center gap-2"><a href={whatsappUrl("Hello TeXco Tech,")} target="_blank" rel="noopener noreferrer" className="hover:underline">{company.whatsappDisplay}</a><Demo /></span>],
  ] as const;
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/contact"]]} />
      <div className="wrap pt-6 pb-16">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="mt-10 mb-10">{x("Talk to TeXco Tech", "TeXco Tech-এর সাথে কথা বলুন")}</h1>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <aside className="on-dark rounded-xl bg-navy p-6 text-bg lg:col-span-4 lg:p-8">
            <h2 className="text-xl lg:text-2xl">{x("Mohakhali office", "মহাখালী অফিস")}</h2>
            <address className="mt-4 flex gap-3 not-italic"><MapPin size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-yellow" />{pick(locale, company.address)}</address>
            <dl className="mt-6">
              {rows.map(([Icon, label, value]) => (
                <div key={label} className="border-t border-bg/25 py-4">
                  <dt className="mono flex items-center gap-3"><Icon size={20} strokeWidth={Icon === FaWhatsapp ? 0 : 1.5} className="shrink-0 text-yellow" /><span className="opacity-70">{label}</span></dt>
                  <dd className="pl-8">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-bg/25 pt-4">
              <p className="mono opacity-70">{x("Second location", "দ্বিতীয় লোকেশন")}</p>
              <p>{pick(locale, company.second)} <span className="block text-sm opacity-75">{x("Purpose to be confirmed", "ধরন নিশ্চিত করা হবে")}</span></p>
            </div>
          </aside>
          <div className="lg:col-span-8 lg:pl-4"><ContactForms /></div>
        </div>
      </div>
      <MapBlock query="Road 21, New DOHS Mohakhali, Dhaka 1206" address={pick(locale, company.address)} label={x("Demo pin based on the address", "ঠিকানা-ভিত্তিক ডেমো পিন")} load={x("Load Google map", "গুগল ম্যাপ দেখুন")} title={x("Office location map", "অফিসের অবস্থান ম্যাপ")} />
    </>
  );
}
