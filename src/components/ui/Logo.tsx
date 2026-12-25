import { cn } from "@/lib/cn";
import logo from '/brand/logo.png'
import Image from "next/image";

/* Placeholder mark recreated from the written logo description; swap for the official SVG. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M9.74 23.86A48 48 0 0 1 90.26 23.86L71.81 35.84A26 26 0 0 0 28.19 35.84Z" fill="var(--brand-yellow)" />
      <path d="M92.77 28.21A48 48 0 0 1 52.51 97.93L51.36 75.96A26 26 0 0 0 73.17 38.20Z" fill="var(--brand-red)" />
      <path d="M47.49 97.93A48 48 0 0 1 7.23 28.21L26.83 38.20A26 26 0 0 0 48.64 75.96Z" fill="var(--brand-navy)" />
      <path d="M36 37h28v8H54v22h-8V45H36z" fill="var(--brand-navy)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <div>
      <Image src={'/brand/logo.png'} alt="texco tech" width={150}
        height={300}/>
    </div>
  );
}
