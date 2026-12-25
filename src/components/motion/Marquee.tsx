import { cn } from "@/lib/cn";

/** CSS marquee: pauses on hover, focus and touch; becomes a static wrap for reduced motion. */
export function Marquee({ children, reverse, speed = 45, label }: { children: React.ReactNode; reverse?: boolean; speed?: number; label: string }) {
  return (
    <div className={cn("marquee", reverse && "reverse")} role="group" aria-label={label}>
      <div className="marquee-track" style={{ "--speed": `${speed}s` } as React.CSSProperties}>
        <div className="flex shrink-0 flex-wrap items-center justify-center motion-safe:flex-nowrap">{children}</div>
        <div className="marquee-copy flex shrink-0 items-center" aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  );
}
