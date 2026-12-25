"use client";
import { useLocale, useTranslations } from "next-intl";
import { InquiryForm, type FormKind } from "./InquiryForm";
import { cn } from "@/lib/cn";
import { setQuery, useQuery } from "@/lib/url";

const KINDS: FormKind[] = ["quote", "sample", "msds", "contact"];

export function ContactForms() {
  const t = useTranslations("form");
  const locale = useLocale();
  const query = useQuery();
  const asked = query.get("form") as FormKind | null;
  const kind = asked && KINDS.includes(asked) ? asked : "contact";
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("type")}>
        {KINDS.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} className={cn("btn", kind === k ? "bg-navy text-bg" : "border-line text-navy hover:border-navy")}
            onClick={() => {
              const next = new URLSearchParams(location.search);
              next.set("form", k);
              setQuery(next);
            }}>
            {t(k)}
          </button>
        ))}
      </div>
      <div className="mt-6" key={`${kind}-${locale}`}>
        <InquiryForm kind={kind} defaultProduct={query.get("product") ?? undefined} />
      </div>
    </div>
  );
}
