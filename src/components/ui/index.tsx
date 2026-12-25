import Image from "@/components/ui/SiteImage";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export function Demo({ className }: { className?: string }) {
  return <span className={cn("demo", className)}>Demo</span>;
}

export function Swatch({ color, children, className }: { color: string; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("swatch mono", className)}>
      <i style={{ background: color }} />
      {children}
    </span>
  );
}

export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("link-arrow", className)}>
      {children}
      <ArrowRight size={16} strokeWidth={1.5} />
    </Link>
  );
}

export function Button({ href, variant = "action", children, arrow = true, className }: { href: string; variant?: "action" | "primary" | "outline" | "light" | "ghost-dark"; children: React.ReactNode; arrow?: boolean; className?: string }) {
  return (
    <Link href={href} className={cn("btn", `btn-${variant}`, className)}>
      {children}
      {arrow && <ArrowRight className="arrow" size={17} strokeWidth={1.5} />}
    </Link>
  );
}

/** Image that fills its frame; hover zoom happens inside the frame. */
export function Photo({ src, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", priority, clip }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean; clip?: boolean }) {
  // a caller that positions the frame absolutely must win over the default `relative`
  const positioned = /(^|\s)absolute(\s|$)/.test(className ?? "");
  return (
    <div className={cn("overflow-hidden", !positioned && "relative", className)} {...(clip ? { "data-clip": true } : {})}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

export function SectionHead({ eyebrow, title, text, className, children }: { eyebrow: string; title: string; text?: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3" data-split>{title}</h2>
      {text && <p className="lead mt-4">{text}</p>}
      {children}
    </div>
  );
}

export function Breadcrumbs({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  const t = useTranslations();
  const all = [{ label: t("nav.home"), href: "/" as string | undefined }, ...items];
  return (
    <nav aria-label={t("common.breadcrumb")} className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {all.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" className="opacity-60" />}
            {it.href && i < all.length - 1 ? (
              <Link href={it.href} className="underline-offset-4 opacity-80 hover:underline hover:opacity-100">{it.label}</Link>
            ) : (
              <span aria-current="page" className="font-semibold">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
