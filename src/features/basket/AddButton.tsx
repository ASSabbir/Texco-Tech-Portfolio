"use client";
import { Check, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { basket, useBasket } from "./store";
import { cn } from "@/lib/cn";

export function AddButton({ slug, className, name }: { slug: string; className?: string; name: string }) {
  const t = useTranslations("cta");
  const added = useBasket().some((i) => i.slug === slug);
  return (
    <button
      type="button"
      aria-pressed={added}
      aria-label={`${added ? t("added") : t("add")}: ${name}`}
      onClick={() => (added ? basket.remove(slug) : basket.add(slug))}
      className={cn("btn", added ? "btn-primary" : "btn-outline", className)}
    >
      {added ? <Check size={17} strokeWidth={1.5} /> : <Plus size={17} strokeWidth={1.5} />}
      {added ? t("added") : t("add")}
    </button>
  );
}
