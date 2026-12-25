"use client";
import { useSyncExternalStore } from "react";

const EVENT = "texco:url";
function subscribe(cb: () => void) {
  addEventListener("popstate", cb);
  addEventListener(EVENT, cb);
  return () => {
    removeEventListener("popstate", cb);
    removeEventListener(EVENT, cb);
  };
}

/** Query string that stays static-friendly: empty on the server, live in the browser. */
export function useQuery() {
  const search = useSyncExternalStore(subscribe, () => location.search, () => "");
  return new URLSearchParams(search);
}

export function setQuery(params: URLSearchParams) {
  const q = params.toString();
  history.replaceState(null, "", `${location.pathname}${q ? `?${q}` : ""}`);
  dispatchEvent(new Event(EVENT));
}
