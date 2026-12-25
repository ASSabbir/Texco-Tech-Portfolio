import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar, UtilityBar } from "@/components/layout/Navbar";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { JsonLd } from "@/components/ui/JsonLd";
import { company } from "@/data/company";
import { routing } from "@/i18n/routing";
import { ALLOW_INDEX, SITE_URL } from "@/lib/seo";
import "@/styles/globals.css";

const dmSans = localFont({ src: "../../fonts/dm-sans-latin-opsz-normal.woff2", weight: "100 1000", variable: "--font-dm", display: "swap" });
const hindBn = localFont({
  src: [
    { path: "../../fonts/hind-siliguri-bengali-400-normal.woff2", weight: "400" },
    { path: "../../fonts/hind-siliguri-bengali-500-normal.woff2", weight: "500" },
    { path: "../../fonts/hind-siliguri-bengali-600-normal.woff2", weight: "600" },
    { path: "../../fonts/hind-siliguri-bengali-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-hind-bn", display: "swap", adjustFontFallback: false, preload: false,
});
const hindLatin = localFont({
  src: [
    { path: "../../fonts/hind-siliguri-latin-400-normal.woff2", weight: "400" },
    { path: "../../fonts/hind-siliguri-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/hind-siliguri-latin-600-normal.woff2", weight: "600" },
    { path: "../../fonts/hind-siliguri-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-hind-latin", display: "swap", adjustFontFallback: false, preload: false,
});
const plex = localFont({ src: "../../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", variable: "--font-plex", display: "swap", preload: false });

export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "TeXco Tech", template: "%s | TeXco Tech" },
  robots: { index: ALLOW_INDEX, follow: ALLOW_INDEX },
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={[dmSans, hindBn, hindLatin, plex].map((f) => f.variable).join(" ")}>
      <body>
        <NextIntlClientProvider>
          <a href="#main" className="btn btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">{t("skip")}</a>
          <UtilityBar />
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <MotionRoot />
        </NextIntlClientProvider>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Organization", name: company.name, url: SITE_URL, logo: `${SITE_URL}/brand/logo.svg`,
          email: company.email, telephone: company.phones[0], foundingDate: String(company.since),
          address: { "@type": "PostalAddress", streetAddress: "House 311 (1st Floor), Road 21, New DOHS, Mohakhali", addressLocality: "Dhaka", postalCode: "1206", addressCountry: "BD" },
        }} />
      </body>
    </html>
  );
}
