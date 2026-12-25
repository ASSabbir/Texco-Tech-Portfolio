import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { useLocale, useTranslations } from "next-intl";
import { Button, Demo } from "@/components/ui";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/data/categories";
import { company } from "@/data/company";
import { Link } from "@/i18n/navigation";
import { telUrl } from "@/lib/contact";
import { num, pick } from "@/lib/i18n";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  
  const columns = [
    { title: t("footer.company"), links: [["about", "/about"], ["brands", "/brands"], ["quality", "/quality"], ["cases", "/case-studies"], ["news", "/news"], ["career", "/career"]].map(([k, href]) => ({ href, label: t(`nav.${k}`) })) },
    { title: t("footer.products"), links: [...categories.slice(0, 2), ...categories.slice(7)].map((c) => ({ href: `/products/${c.slug}`, label: pick(locale, c.name) })).concat({ href: "/products", label: t("cta.all") }) },
    { title: t("footer.support"), links: [["services", "/services"], ["loan", "/services/product-loan"], ["lab", "/lab-support"], ["industries", "/industries"], ["contact", "/contact"]].map(([k, href]) => ({ href, label: t(`nav.${k}`) })) },
  ];

  return (
    <footer className="on-dark bg-navy text-bg">
      <div className="" />
      <div className="wrap flex flex-col items-start justify-between gap-6 border-b border-bg/20 py-12 lg:flex-row lg:items-center">
        <p className="max-w-2xl font-display text-2xl font-semibold text-balance lg:text-4xl lg:leading-tight">{t("footer.line")}</p>
        <Button href="/contact?form=quote">{t("cta.quote")}</Button>
      </div>

      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Link href="/" className="inline-block rounded-md bg-bg px-4 py-3" aria-label="TeXco Tech"><Logo /></Link>
          <p className="mt-4 text-sm opacity-80">{t("footer.about")}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title} className="lg:col-span-2">
            <p className="mono opacity-70">{col.title}</p>
            <ul className="mt-3 text-[0.9375rem]">
              {col.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-flex min-h-9 items-center underline-offset-4 opacity-85 hover:underline hover:opacity-100">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <address className="text-[0.9375rem] not-italic lg:col-span-3">
          <p className="mono opacity-70">{t("footer.reach")}</p>
          <ul className="mt-4 grid gap-3">
            <li className="flex gap-3"><MapPin size={18} strokeWidth={1.5} className="mt-1 shrink-0" />{pick(locale, company.address)}</li>
            <li className="flex gap-3"><Phone size={18} strokeWidth={1.5} className="mt-1 shrink-0" /><span>{company.phones.map((p) => <a key={p} href={telUrl(p)} className="block hover:underline">{p}</a>)}</span></li>
            <li className="flex gap-3"><Printer size={18} strokeWidth={1.5} className="mt-1 shrink-0" />{company.fax}</li>
            <li className="flex gap-3"><Mail size={18} strokeWidth={1.5} className="mt-1 shrink-0" /><a href={`mailto:${company.email}`} className="break-all hover:underline">{company.email}</a></li>
          </ul>
          <div className="mt-5 flex items-center gap-2">
            {[FaFacebookF, FaLinkedinIn, FaWhatsapp].map((Icon, i) => (
              <span key={i} className="grid size-10 place-items-center rounded-md border border-bg/30" title="Demo"><Icon aria-hidden="true" /></span>
            ))}
            <Demo />
          </div>
        </address>
      </div>

      <div className="border-t border-bg/20">
        <div className="wrap flex flex-col gap-3 py-6 pb-24 text-sm opacity-80 md:flex-row md:items-center md:justify-between md:pr-24 md:pb-6">
          <p>© {num(locale, new Date().getFullYear())} {company.name}. {t("footer.rights")} {t("footer.demoNote")}</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="whitespace-nowrap hover:underline">{t("nav.privacy")}</Link>
            <Link href="/terms" className="hover:underline">{t("nav.terms")}</Link>
            <Link href="/credits" className="whitespace-nowrap hover:underline">{t("nav.credits")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
