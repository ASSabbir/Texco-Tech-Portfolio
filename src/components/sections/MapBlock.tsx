"use client";
import { MapPin } from "lucide-react";
import { useState } from "react";

/** The map is third-party, so it loads only after a click. */
export function MapBlock({ query, label, load, address, title }: { query: string; label: string; load: string; address: string; title: string }) {
  const [show, setShow] = useState(false);
  if (show) return <iframe title={title} src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`} className="h-[26rem] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  return (
    <div className="relative grid h-[26rem] place-items-center overflow-hidden bg-surface px-5">
      <span aria-hidden="true" className="absolute inset-0 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:56px_56px]" />
      <span aria-hidden="true" className="absolute top-[38%] -left-10 h-3 w-[120%] -rotate-6 bg-bg" />
      <span aria-hidden="true" className="absolute -top-10 left-[62%] h-[130%] w-3 rotate-12 bg-bg" />
      <div className="relative max-w-md rounded-xl border border-navy bg-bg p-6 text-center">
        <MapPin size={34} strokeWidth={1.4} className="mx-auto text-action" />
        <p className="mt-2 font-semibold">{address}</p>
        <p className="demo mt-2">{label}</p>
        <div><button type="button" onClick={() => setShow(true)} className="btn btn-primary mt-4">{load}</button></div>
      </div>
    </div>
  );
}
