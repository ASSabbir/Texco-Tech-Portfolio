"use client";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/** Native <dialog>: focus trap, Escape and inert background come from the browser. */
export function Drawer({ open, onClose, title, side = "right", children, footer }: { open: boolean; onClose: () => void; title: React.ReactNode; side?: "right" | "bottom" | "full"; children: React.ReactNode; footer?: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const t = useTranslations("nav");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={cn(
        "m-0 max-h-none max-w-none flex-col bg-bg p-0 text-ink backdrop:bg-navy/50 open:flex",
        side === "right" && "ml-auto h-dvh w-full sm:w-[28rem]",
        side === "bottom" && "mt-auto h-[85dvh] w-full rounded-t-xl",
        side === "full" && "h-dvh w-full",
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <div className="font-display text-lg font-semibold text-navy">{title}</div>
        <button type="button" onClick={onClose} className="grid size-11 place-items-center rounded-md border border-line hover:border-navy" aria-label={t("close")}>
          <X size={20} strokeWidth={1.5} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">{open && children}</div>
      {footer && <div className="border-t border-line p-4">{footer}</div>}
    </dialog>
  );
}
