"use client";
import Image from "@/components/ui/SiteImage";
import { ArrowRight, ChevronDown, FlaskConical, Mail, Menu, Phone, Shirt, Waypoints } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { Logo } from "@/components/ui/Logo";
import { Demo } from "@/components/ui";
import { BasketButton } from "@/features/basket/BasketButton";
import { categories } from "@/data/categories";
import { company } from "@/data/company";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { telUrl, whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/i18n";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");
  return (
    <div className={cn("flex items-center", className)} role="group" aria-label={t("language")}>
      {([["en", "EN"], ["bn", "বাংলা"]] as const).map(([code, label]) => (
        <Link
          key={code}
          href={pathname}
          locale={code}
          lang={code}
          scroll={false}
          aria-current={locale === code ? "true" : undefined}
          // keep finder and form state when switching language
          onClick={(e) => {
            if (location.search) {
              e.preventDefault();
              router.replace(`${pathname}${location.search}`, { locale: code, scroll: false });
            }
          }}
          className={cn("flex min-h-9 items-center border-b-2 px-2 text-sm font-semibold", locale === code ? "border-yellow" : "border-transparent opacity-75 hover:opacity-100")}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

export function UtilityBar() {
  return (
    <div className="on-dark bg-navy text-bg">
      <div className="wrap flex min-h-10 items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-5">
          <a href={telUrl(company.phones[0])} className="flex min-h-9 items-center gap-1.5 hover:text-yellow">
            <Phone size={14} strokeWidth={1.5} /> {company.phones[0]}
          </a>
          <a href={`mailto:${company.email}`} className="hidden items-center gap-1.5 hover:text-yellow sm:flex">
            <Mail size={14} strokeWidth={1.5} /> {company.email}
          </a>
        </div>
        <LanguageSwitcher />
      </div>
    </div>
  );
}

const MORE = [["cases", "/case-studies"], ["news", "/news"], ["career", "/career"]] as const;
const SERVICES = [["services", "/services"], ["loan", "/services/product-loan"], ["lab", "/lab-support"]] as const;

export function Navbar() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [seen, setSeen] = useState(pathname);
  const ref = useRef<HTMLElement>(null);

  // close menus after navigating
  if (seen !== pathname) {
    setSeen(pathname);
    setMenu(null);
    setMobile(false);
  }

  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        ref.current?.querySelector<HTMLButtonElement>(`[data-menu="${menu}"]`)?.focus();
      } else if (ref.current?.contains(e.target as Node)) return;
      setMenu(null);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [menu]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const itemClass = (on: boolean) =>
    cn("flex h-18 items-center gap-1 border-b-2 text-[0.9375rem] font-semibold whitespace-nowrap", on ? "border-action text-navy" : "border-transparent text-ink hover:border-navy hover:text-navy");
  const link = (key: string, href: string) => (
    <Link href={href} className={itemClass(active(href))} onPointerEnter={() => setMenu(null)}>{t(`nav.${key}`)}</Link>
  );
  const trigger = (id: string, label: string, on: boolean) => (
    <button
      type="button"
      data-menu={id}
      aria-expanded={menu === id}
      aria-controls={`menu-${id}`}
      onClick={() => setMenu(menu === id ? null : id)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setMenu(id)}
      className={itemClass(on || menu === id)}
    >
      {label}
      <ChevronDown size={15} strokeWidth={1.5} className={cn("transition-transform", menu === id && "rotate-180")} />
    </button>
  );
  const dropdown = (id: string, items: readonly (readonly [string, string])[]) =>
    menu === id && (
      <ul id={`menu-${id}`} className="page-fade absolute top-full left-0 w-64 border border-t-0 border-line bg-bg py-2">
        {items.map(([k, href]) => (
          <li key={k}>
            <Link href={href} onClick={() => setMenu(null)} className="flex min-h-11 items-center border-l-3 border-transparent px-4 text-[0.9375rem] hover:border-action hover:bg-surface">{t(`nav.${k}`)}</Link>
          </li>
        ))}
      </ul>
    );

  const groups = [
    { key: "dyes", items: categories.filter((c) => c.group === "dyes") },
    { key: "chemicals", items: categories.filter((c) => c.group === "chemicals") },
  ];

  return (
    <header ref={ref} className="sticky top-0 z-40 border-b border-line bg-bg" onPointerLeave={(e) => e.pointerType === "mouse" && setMenu(null)}>
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label={`TeXco Tech, ${t("nav.home")}`} className="shrink-0"><Logo /></Link>

        <nav aria-label={t("nav.primary")} className="hidden items-center gap-5 xl:flex">
          {link("about", "/about")}
          {trigger("products", t("nav.products"), active("/products"))}
          {link("brands", "/brands")}
          {link("industries", "/industries")}
          <div className="relative">
            {trigger("services", t("nav.services"), active("/services") || active("/lab-support"))}
            {dropdown("services", SERVICES)}
          </div>
          {link("quality", "/quality")}
          <div className="relative">
            {trigger("more", t("nav.more"), MORE.some(([, h]) => active(h)))}
            {dropdown("more", MORE)}
          </div>
          {link("contact", "/contact")}
        </nav>

        <div className="flex items-center gap-2">
          <BasketButton />
          <Link href="/contact?form=quote" className="btn btn-action max-md:hidden">{t("cta.quote")}</Link>
          <button type="button" onClick={() => setMobile(true)} className="grid size-11 place-items-center rounded-md border border-line text-navy hover:border-navy xl:hidden" aria-label={t("nav.menu")} aria-expanded={mobile}>
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div className="" />

      {menu === "products" && (
        <div id="menu-products" className="page-fade absolute inset-x-0 top-full hidden border-b border-line bg-bg xl:block">
          <div className="wrap grid grid-cols-12 gap-8 py-8">
            {groups.map((g, gi) => (
              <div key={g.key} className={gi === 0 ? "col-span-3" : "col-span-4 border-l border-line pl-8"}>
                <p className="eyebrow">{t(`mega.${g.key}`)}</p>
                <ul className="mt-3">
                  {g.items.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/products/${c.slug}`} onClick={() => setMenu(null)} className="group flex min-h-10 items-center gap-3 border-b border-line text-[0.9375rem] hover:border-navy hover:text-navy">
                        <span className="size-3.5 rounded-sm" style={{ background: c.swatch }} />
                        {pick(locale, c.name)}
                        <ArrowRight size={14} strokeWidth={1.5} className="ml-auto opacity-0 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
                {gi === 1 && (
                  <Link href="/products#machinery" onClick={() => setMenu(null)} className="link-arrow mt-4">
                    {t("mega.machinery")} <ArrowRight size={15} strokeWidth={1.5} />
                  </Link>
                )}
              </div>
            ))}
            <Link href="/products#finder" onClick={() => setMenu(null)} className="group on-dark col-span-5 flex flex-col justify-between gap-6 rounded-xl bg-ink p-6 text-bg">
              <div>
                <p className="font-display text-2xl font-semibold">{t("mega.findTitle")}</p>
                <p className="mt-1 text-sm opacity-80">{t("mega.findText")}</p>
              </div>
              <div className="grid grid-cols-3 gap-px">
                {([[Shirt, locale === "bn" ? "ফাইবার" : "Fiber"], [Waypoints, locale === "bn" ? "প্রসেস" : "Process"], [FlaskConical, locale === "bn" ? "ক্যাটাগরি" : "Category"]] as const).map(([Icon, label]) => (
                  <span key={label} className="flex flex-col gap-4 border-b-3 border-line bg-bg p-3 text-sm font-semibold text-ink transition-colors group-hover:border-action">
                    <Icon size={24} strokeWidth={1.5} className="text-action" />
                    {label}
                  </span>
                ))}
              </div>
              <span className="link-arrow">
                {t("mega.findCta")} <ArrowRight size={16} strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </div>
      )}

      <Drawer
        open={mobile}
        onClose={() => setMobile(false)}
        side="full"
        title={<Logo />}
        footer={
          <div className="grid grid-cols-2 gap-2">
            <a className="btn btn-outline" href={telUrl(company.phones[0])}><Phone size={17} strokeWidth={1.5} /> {locale === "bn" ? "কল করুন" : "Call"}</a>
            <a className="btn btn-primary" href={whatsappUrl("Hello TeXco Tech,")} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={18} /> WhatsApp</a>
          </div>
        }
      >
        <nav aria-label={t("nav.primary")} className="px-5 pb-8">
          <ul className="divide-y divide-line">
            <MobileItem href="/about" label={t("nav.about")} close={() => setMobile(false)} />
            <li>
              <details>
                <summary className="flex min-h-14 items-center justify-between font-display text-xl font-bold text-navy">{t("nav.products")}<ChevronDown size={20} strokeWidth={1.5} /></summary>
                <ul className="grid gap-x-4 pb-4 sm:grid-cols-2">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/products/${c.slug}`} onClick={() => setMobile(false)} className="flex min-h-11 items-center gap-3"><span className="size-3.5 rounded-sm" style={{ background: c.swatch }} />{pick(locale, c.name)}</Link>
                    </li>
                  ))}
                  <li className="sm:col-span-2"><Link href="/products" onClick={() => setMobile(false)} className="link-arrow min-h-11">{t("cta.all")} <ArrowRight size={16} strokeWidth={1.5} /></Link></li>
                </ul>
              </details>
            </li>
            {([["brands", "/brands"], ["industries", "/industries"], ...SERVICES, ["quality", "/quality"], ...MORE, ["contact", "/contact"]] as const).map(([k, href]) => (
              <MobileItem key={k} href={href} label={t(`nav.${k}`)} close={() => setMobile(false)} />
            ))}
          </ul>
          <Link href="/contact?form=quote" onClick={() => setMobile(false)} className="btn btn-action mt-6 w-full">{t("cta.quote")}</Link>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">{company.whatsappDisplay} <Demo /></p>
        </nav>
      </Drawer>
    </header>
  );
}

function MobileItem({ href, label, close }: { href: string; label: string; close: () => void }) {
  return (
    <li>
      <Link href={href} onClick={close} className="flex min-h-14 items-center justify-between font-display text-xl font-bold text-navy">
        {label}
        <ArrowRight size={18} strokeWidth={1.5} />
      </Link>
    </li>
  );
}
