"use client";
import { FaWhatsapp } from "react-icons/fa6";
import { useLocale } from "next-intl";
import { getProduct } from "@/data/products";
import { usePathname } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/contact";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export function FloatingWhatsApp() {
  const locale = useLocale();
  const product = getProduct(usePathname().split("/")[3] ?? "");
  const about = product ? `${pick(locale, product.name)} (${product.code})` : "";
  const text = locale === "bn" ? `আসসালামু আলাইকুম TeXco Tech, ${about || "আপনাদের পণ্য"} সম্পর্কে জানতে চাই।` : `Hello TeXco Tech, I would like to ask about ${about || "your products"}.`;
  return (
    <a
      href={whatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      // product pages have their own mobile action bar, which includes WhatsApp
      className={cn("fixed right-4 bottom-4 z-30 grid size-13 place-items-center rounded-full border-2 border-bg bg-navy text-bg hover:bg-action md:right-6 md:bottom-6", product && "max-lg:hidden")}
    >
      <FaWhatsapp size={26} />
    </a>
  );
}
