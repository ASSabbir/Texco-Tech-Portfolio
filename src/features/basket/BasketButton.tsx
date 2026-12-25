"use client";
import { ShoppingBasket, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { getProduct } from "@/data/products";
import { Link } from "@/i18n/navigation";
import { num, pick } from "@/lib/i18n";
import { basket, useBasket } from "./store";

export function BasketButton() {
  const t = useTranslations("basket");
  const tc = useTranslations("cta");
  const locale = useLocale();
  const items = useBasket().filter((i) => getProduct(i.slug));
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="relative grid size-11 shrink-0 place-items-center rounded-md border border-line text-navy hover:border-navy" aria-label={`${t("open")} (${items.length})`}>
        <ShoppingBasket size={20} strokeWidth={1.5} />
        {items.length > 0 && (
          <span className="mono absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-action px-1 text-[0.6875rem] text-bg">{num(locale, items.length)}</span>
        )}
      </button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={t("title")}
        footer={
          items.length > 0 && (
            <div className="grid gap-2">
              <Link href="/contact?form=quote" onClick={() => setOpen(false)} className="btn btn-action">{t("send")}</Link>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>{t("saved")}</span>
                <button type="button" onClick={basket.clear} className="font-semibold text-action hover:underline">{t("clear")}</button>
              </div>
            </div>
          )
        }
      >
        {items.length === 0 ? (
          <div className="grid justify-items-center gap-3 px-8 py-16 text-center">
            <ShoppingBasket size={36} strokeWidth={1.2} className="text-navy" />
            <p className="font-semibold">{t("empty")}</p>
            <p className="text-sm text-muted">{t("emptyText")}</p>
            <Link href="/products" onClick={() => setOpen(false)} className="btn btn-outline mt-2">{tc("explore")}</Link>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((item) => {
              const p = getProduct(item.slug)!;
              return (
                <li key={item.slug} className="grid gap-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="mono text-muted">{p.code}</p>
                      <p className="font-semibold">{pick(locale, p.name)}</p>
                    </div>
                    <button type="button" onClick={() => basket.remove(p.slug)} aria-label={`${t("remove")}: ${pick(locale, p.name)}`} className="grid size-10 shrink-0 place-items-center rounded-md border border-line text-action hover:border-action">
                      <Trash2 size={17} strokeWidth={1.5} />
                    </button>
                  </div>
                  <div className="grid grid-cols-[8rem_1fr] gap-2">
                    <label className="field">
                      <span>{t("qty")}</span>
                      <input className="input" type="number" min="0" inputMode="decimal" value={item.qty} onChange={(e) => basket.update(p.slug, { qty: e.target.value })} />
                    </label>
                    <label className="field">
                      <span>{t("note")}</span>
                      <input className="input" value={item.note} maxLength={200} onChange={(e) => basket.update(p.slug, { note: e.target.value })} />
                    </label>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Drawer>
    </>
  );
}

