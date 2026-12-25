"use client";
import { useSyncExternalStore } from "react";

export type BasketItem = { slug: string; qty: string; note: string };

const KEY = "texco.basket";
const EMPTY: BasketItem[] = [];
let cache: BasketItem[] | null = null;
const listeners = new Set<() => void>();

function read(): BasketItem[] {
  if (cache) return cache;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(raw) ? raw.filter((i): i is BasketItem => typeof i?.slug === "string") : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: BasketItem[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: keep the basket in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    removeEventListener("storage", onStorage);
  };
}

export const basket = {
  add: (slug: string) => {
    if (!read().some((i) => i.slug === slug)) write([...read(), { slug, qty: "", note: "" }]);
  },
  remove: (slug: string) => write(read().filter((i) => i.slug !== slug)),
  update: (slug: string, patch: Partial<BasketItem>) => write(read().map((i) => (i.slug === slug ? { ...i, ...patch } : i))),
  clear: () => write([]),
};

export const useBasket = () => useSyncExternalStore(subscribe, read, () => EMPTY);
