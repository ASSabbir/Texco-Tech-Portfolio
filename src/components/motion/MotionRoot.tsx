"use client";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * One animator for the whole site, so pages stay server components.
 * data-split · data-reveal · data-stagger · data-clip · data-draw · data-wheel
 */
export function MotionRoot() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const once = (el: Element) => ({ trigger: el, start: "top 88%", once: true });

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            aria: "none",
            onSplit: (split) => {
              // room for Bangla marks and descenders inside the line masks
              gsap.set(split.masks, { paddingBlock: "0.1em", marginBlock: "-0.1em" });
              return gsap.from(split.lines, { yPercent: 110, duration: 0.7, stagger: 0.08, ease: "power3.out", scrollTrigger: once(el) });
            },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, { y: 24, autoAlpha: 0, duration: 0.6, ease: "power2.out", clearProps: "all", scrollTrigger: once(el) });
        });
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
          gsap.from(el.children, { y: 24, autoAlpha: 0, duration: 0.5, stagger: 0.06, ease: "power2.out", clearProps: "all", scrollTrigger: once(el) });
        });
        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          gsap.from(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: once(el) });
        });
        gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
          const vertical = el.dataset.draw === "y";
          gsap.from(el, {
            [vertical ? "scaleY" : "scaleX"]: 0,
            transformOrigin: vertical ? "top" : "left",
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top 80%", end: "bottom 65%", scrub: true },
          });
        });
        const wheel = document.querySelector("[data-wheel]");
        if (wheel) {
          const spin = { duration: 1.6, delay: 0.3, ease: "power3.inOut" };
          gsap.fromTo(wheel, { rotation: -120 }, { rotation: 0, ...spin });
          gsap.fromTo("[data-wheel-counter]", { rotation: 120 }, { rotation: 0, ...spin });
        }
      });
      // fonts and images can move trigger points
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );
  return null;
}
