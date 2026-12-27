"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Oversized footer wordmark whose letters rise as the page ends. */
export default function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("span", {
          yPercent: 100,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 },
        });
      });
    },
    // Page height changes with every route, so measure again.
    { scope: ref, dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div ref={ref} aria-hidden className="pointer-events-none select-none overflow-hidden whitespace-nowrap pb-2 text-center font-display text-[18vw] uppercase leading-none text-white/[0.05]">
      {"Activon".split("").map((c, i) => (
        <span key={i} className="inline-block">{c}</span>
      ))}
    </div>
  );
}
