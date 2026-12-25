"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Copy, Mail, PencilLine } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { getProduct, products } from "@/data/products";
import { useBasket } from "@/features/basket/store";
import { mailtoUrl, whatsappUrl } from "@/lib/contact";
import { num, pick } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export type FormKind = "quote" | "sample" | "msds" | "loan" | "contact" | "mini";

type Field = { name: string; type?: "tel" | "email" | "number" | "date" | "textarea" | "product"; optional?: boolean; wide?: boolean };

const company: Field = { name: "company" };
const person: Field = { name: "person" };
const phone: Field = { name: "phone", type: "tel" };
const message: Field = { name: "message", type: "textarea", optional: true, wide: true };

const FIELDS: Record<FormKind, Field[]> = {
  quote: [company, person, phone, { name: "email", type: "email", optional: true }, { name: "product", type: "product", wide: true }, message],
  sample: [company, person, phone, { name: "product", type: "product" }, { name: "fabric" }, { name: "shade", optional: true }, message],
  msds: [company, person, phone, { name: "email", type: "email" }, { name: "product", type: "product", wide: true }, message],
  loan: [company, person, phone, { name: "product", type: "product" }, { name: "qty", type: "number" }, { name: "take", type: "date" }, { name: "ret", type: "date" }, { name: "reason", type: "textarea", wide: true }],
  contact: [person, { name: "company", optional: true }, phone, { name: "email", type: "email", optional: true }, { name: "message", type: "textarea", wide: true }],
  mini: [{ name: "person" }, company, phone],
};

type Values = Record<string, string>;

export function InquiryForm({ kind, defaultProduct, dark }: { kind: FormKind; defaultProduct?: string; dark?: boolean }) {
  const t = useTranslations("form");
  const locale = useLocale();
  const items = useBasket().filter((i) => getProduct(i.slug));
  const useItems = kind === "quote" && items.length > 0;
  const fields = FIELDS[kind].filter((f) => !(useItems && f.name === "product"));
  const [ready, setReady] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const readyRef = useRef<HTMLDivElement>(null);

  const schema = z
    .object(
      Object.fromEntries(
        fields.map((f) => {
          let s = z.string().trim().max(1000);
          if (!f.optional) s = s.min(1, t("required"));
          if (f.type === "tel") s = s.refine((v) => !v || /^\+?[\d\s-]{7,20}$/.test(v), t("badPhone"));
          if (f.type === "email") s = s.refine((v) => !v || z.email().safeParse(v).success, t("badEmail"));
          if (f.type === "number") s = s.refine((v) => !v || Number(v) > 0, t("badQty"));
          return [f.name, s];
        }),
      ),
    )
    .refine((v) => kind !== "loan" || !v.take || !v.ret || v.ret > v.take, { message: t("badDate"), path: ["ret"] });

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema) as never,
    defaultValues: Object.fromEntries(FIELDS[kind].map((f) => [f.name, ""])),
  });

  useEffect(() => {
    if (defaultProduct && getProduct(defaultProduct)) setValue("product", defaultProduct);
  }, [defaultProduct, setValue]);

  useEffect(() => {
    if (ready) readyRef.current?.focus();
  }, [ready]);

  const productLabel = (slug: string) => {
    const p = getProduct(slug);
    return p ? `${pick(locale, p.name)} (${p.code})` : slug;
  };

  const onSubmit = (values: Values) => {
    const title = t(kind === "mini" ? "quote" : kind);
    const lines = [`TeXco Tech: ${title}`, ""];
    for (const f of fields) {
      const v = values[f.name]?.trim();
      if (v) lines.push(`${t(f.name)}: ${f.type === "product" ? productLabel(v) : v}`);
    }
    if (useItems) {
      lines.push("", `${t("basket")}:`);
      items.forEach((i, n) => lines.push(`${n + 1}. ${productLabel(i.slug)}${i.qty ? ` | ${i.qty} kg` : ""}${i.note ? ` | ${i.note}` : ""}`));
    }
    if (kind === "loan") lines.push("", locale === "bn" ? "অনুমোদন ও স্টক থাকা সাপেক্ষে।" : "Subject to approval and stock availability.");
    setCopied(false);
    setReady({ subject: `${title}: ${values.company || values.person}`, body: lines.join("\n") });
  };

  if (ready) {
    return (
      <div ref={readyRef} tabIndex={-1} role="status" className={cn("rounded-xl border p-5 outline-none md:p-6", dark ? "border-bg/30" : "border-line bg-bg")}>
        <p className="flex items-center gap-2 font-display text-xl font-semibold"><Check size={22} strokeWidth={2} />{t("ready")}</p>
        <p className="mt-1 text-sm opacity-80">{t("readyText")}</p>
        <pre className="mono mt-4 max-h-56 overflow-auto rounded-md border border-line bg-surface p-4 whitespace-pre-wrap text-ink" tabIndex={0}>{ready.body}</pre>
        <div className="mt-4 flex flex-wrap gap-2">
          <a className="btn btn-action" href={whatsappUrl(ready.body)} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={18} />{t("openWa")}</a>
          <a className={cn("btn", dark ? "btn-light" : "btn-primary")} href={mailtoUrl(ready.subject, ready.body)}><Mail size={17} strokeWidth={1.5} />{t("openMail")}</a>
          <button type="button" className={cn("btn", dark ? "btn-ghost-dark" : "btn-outline")} onClick={() => navigator.clipboard?.writeText(ready.body).then(() => setCopied(true), () => {})}>
            <Copy size={17} strokeWidth={1.5} />{copied ? t("copied") : t("copy")}
          </button>
          <button type="button" className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold underline underline-offset-4" onClick={() => setReady(null)}>
            <PencilLine size={15} strokeWidth={1.5} />{t("edit")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("grid gap-4", kind !== "mini" && "sm:grid-cols-2")}>
      {useItems && (
        <div className="rounded-md border border-line bg-surface p-4 text-ink sm:col-span-2">
          <p className="text-sm font-semibold">{t("basket")} ({num(locale, items.length)})</p>
          <ul className="mt-2 grid gap-1 text-sm">
            {items.map((i) => <li key={i.slug}>{productLabel(i.slug)}{i.qty && <span className="text-muted">, {i.qty} kg</span>}</li>)}
          </ul>
        </div>
      )}
      {fields.map((f) => {
        const id = `${kind}-${f.name}`;
        const error = errors[f.name]?.message as string | undefined;
        const common = { id, className: "input", "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined, "aria-required": !f.optional, ...register(f.name) };
        return (
          <div key={f.name} className={cn("field", f.wide && "sm:col-span-2")}>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
              {t(f.name)}{f.optional && <span className="font-normal opacity-70"> ({t("optional")})</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={4} />
            ) : f.type === "product" ? (
              <select {...common}>
                <option value="">—</option>
                {products.map((p) => <option key={p.slug} value={p.slug}>{pick(locale, p.name)} ({p.code})</option>)}
              </select>
            ) : (
              <input {...common} type={f.type ?? "text"} inputMode={f.type === "number" ? "decimal" : undefined} autoComplete={{ person: "name", company: "organization", phone: "tel", email: "email" }[f.name] ?? "off"} />
            )}
            {error && <p id={`${id}-error`} className={cn("mt-1 text-sm font-semibold", dark ? "text-yellow" : "text-action")}>{error}</p>}
          </div>
        );
      })}
      <div className={cn(kind !== "mini" && "sm:col-span-2")}>
        <button type="submit" className={cn("btn btn-action", kind === "mini" && "w-full")}>{t("prepare")}</button>
        <p className="mt-2 text-sm opacity-75">{t("privacy")}</p>
      </div>
    </form>
  );
}
