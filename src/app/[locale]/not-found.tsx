import { useTranslations } from "next-intl";
import { Button } from "@/components/ui";
import { LogoMark } from "@/components/ui/Logo";
import { categories } from "@/data/categories";

export default function NotFound() {
  const t = useTranslations();
  return (
    <section className="wrap section grid justify-items-center text-center">
      <p className="flex items-center gap-2 font-display text-8xl font-semibold text-navy lg:text-[11rem]">4<LogoMark className="size-[0.8em]" />4</p>
      <h1 className="mt-4 lg:text-5xl">{t("notFound.title")}</h1>
      <p className="lead mt-4">{t("notFound.text")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">{t("notFound.home")}</Button>
        <Button href="/products" variant="outline">{t("cta.explore")}</Button>
      </div>
      <div className="mt-12 flex h-3 w-full max-w-xl overflow-hidden rounded-sm" aria-hidden="true">{categories.map((c) => <span key={c.slug} className="flex-1" style={{ background: c.swatch }} />)}</div>
    </section>
  );
}
