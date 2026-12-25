"use client";
import { ArrowRight, ChevronDown, FlaskConical, RotateCcw, Shirt, Waypoints, type LucideIcon } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { categories, fibers, processes } from "@/data/categories";
import { countLabel, products } from "@/data/products";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { pick } from "@/lib/i18n";

type Option = { value: string; label: string; count: number };
type StepProps = {
  icon: LucideIcon;
  label: string;
  placeholder: string;
  options: Option[];
  value: string;
  open: boolean;
  disabled: boolean;
  onOpen: (open: boolean) => void;
  onSelect: (value: string) => void;
};

function Dropdown({ icon: Icon, label, placeholder, options, value, open, disabled, onOpen, onSelect }: StepProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const panel = root.current;
    (panel?.querySelector<HTMLButtonElement>('[aria-pressed="true"]') ?? panel?.querySelector<HTMLButtonElement>("li button"))?.focus();
    const outside = (e: PointerEvent) => {
      if (!panel?.contains(e.target as Node)) onOpen(false);
    };
    addEventListener("pointerdown", outside);
    return () => removeEventListener("pointerdown", outside);
  }, [open, onOpen]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onOpen(false);
      trigger.current?.focus();
    }
    if (open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const items = [...(root.current?.querySelectorAll<HTMLButtonElement>("li button") ?? [])];
      const i = items.indexOf(document.activeElement as HTMLButtonElement);
      items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
    }
  };

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) onOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => onOpen(!open)}
        className={cn(
          "flex w-full flex-col items-start gap-5 border-b-3 px-5 pt-5 pb-4 text-left transition-colors lg:min-h-36 lg:justify-between",
          disabled ? "cursor-not-allowed border-transparent bg-surface" : "bg-bg",
          !disabled && (open ? "border-action" : "border-line hover:border-action"),
        )}
      >
        <Icon size={30} strokeWidth={1.5} className={disabled ? "text-muted opacity-30" : "text-action"} />
        <span className="flex w-full items-center justify-between gap-3">
          <span className="min-w-0">
            <span className="sr-only">{label}: </span>
            <span className={cn("block truncate", disabled ? "text-muted opacity-70" : "text-ink", current && "font-semibold")}>{current?.label ?? placeholder}</span>
          </span>
          <ChevronDown size={18} strokeWidth={1.5} className={cn("shrink-0 transition-transform", disabled ? "text-muted opacity-50" : "text-ink", open && "rotate-180")} />
        </span>
      </button>

      {open && (
        <ul id={id} aria-label={label} className="absolute inset-x-0 top-full z-20 max-h-72 overflow-y-auto overscroll-contain border border-line bg-bg p-1.5 text-ink [&_:focus-visible]:outline-blue">
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                aria-pressed={o.value === value}
                onClick={() => onSelect(o.value)}
                className={cn("flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 text-left hover:bg-surface focus-visible:bg-surface", o.value === value ? "font-semibold text-blue" : "text-ink")}
              >
                {o.label}
                <span className="text-sm text-muted">{o.count}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function HomeFinder() {
  const locale = useLocale();
  const bn = locale === "bn";
  const router = useRouter();
  const [fiber, setFiber] = useState("");
  const [process, setProcess] = useState("");
  const [category, setCategory] = useState("");
  const [open, setOpen] = useState(0);

  // each step only offers choices that still lead to at least one product
  const byFiber = products.filter((p) => p.fibers.includes(fiber as never));
  const byProcess = byFiber.filter((p) => p.processes.includes(process as never));

  const fiberOptions = Object.entries(fibers)
    .map(([value, name]) => ({ value, label: pick(locale, name), count: products.filter((p) => p.fibers.includes(value as never)).length }))
    .filter((o) => o.count);
  const processOptions = Object.entries(processes)
    .map(([value, name]) => ({ value, label: pick(locale, name), count: byFiber.filter((p) => p.processes.includes(value as never)).length }))
    .filter((o) => o.count);
  const categoryOptions = categories
    .map((c) => ({ value: c.slug as string, label: pick(locale, c.name), count: byProcess.filter((p) => p.category === c.slug).length }))
    .filter((o) => o.count);

  const toggle = (step: number) => (next: boolean) => setOpen((now) => (next ? step : now === step ? 0 : now));
  const reset = () => {
    setFiber("");
    setProcess("");
    setCategory("");
    setOpen(0);
  };

  return (
    <div className="mt-10">
      <div className="grid gap-px lg:grid-cols-3">
        <Dropdown
          icon={Shirt}
          label={bn ? "ফাইবার" : "Fiber"}
          placeholder={bn ? "আপনার ফাইবার বেছে নিন" : "Select your fiber"}
          options={fiberOptions}
          value={fiber}
          open={open === 1}
          disabled={false}
          onOpen={toggle(1)}
          onSelect={(v) => {
            setFiber(v);
            setProcess("");
            setCategory("");
            setOpen(2);
          }}
        />
        <Dropdown
          icon={Waypoints}
          label={bn ? "প্রসেস" : "Process"}
          placeholder={bn ? "প্রসেস বেছে নিন" : "Select a process"}
          options={processOptions}
          value={process}
          open={open === 2}
          disabled={!fiber}
          onOpen={toggle(2)}
          onSelect={(v) => {
            setProcess(v);
            setCategory("");
            setOpen(3);
          }}
        />
        <Dropdown
          icon={FlaskConical}
          label={bn ? "পণ্যের ক্যাটাগরি" : "Product category"}
          placeholder={bn ? "ক্যাটাগরি বেছে নিন" : "Select a category"}
          options={categoryOptions}
          value={category}
          open={open === 3}
          disabled={!process}
          onOpen={toggle(3)}
          onSelect={(v) => {
            setCategory(v);
            setOpen(0);
            router.push(`/products?${new URLSearchParams({ fiber, process, category: v })}#finder`);
          }}
        />
      </div>

      <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <p className="opacity-80" aria-live="polite">
          {!fiber
            ? bn ? "প্রথমে ফাইবার বেছে নিন।" : "Start by choosing a fiber."
            : `${countLabel(locale, process ? byProcess.length : byFiber.length)} ${bn ? "মিলেছে" : "match so far"}`}
        </p>
        {fiber && (
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 font-semibold text-bg hover:text-yellow">
              <RotateCcw size={16} strokeWidth={1.5} />
              {bn ? "আবার শুরু" : "Start over"}
            </button>
            <button type="button" className="btn btn-action" onClick={() => router.push(`/products?${new URLSearchParams(process ? { fiber, process } : { fiber })}#finder`)}>
              {bn ? "পণ্য দেখুন" : "Show products"}
              <ArrowRight className="arrow" size={17} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}