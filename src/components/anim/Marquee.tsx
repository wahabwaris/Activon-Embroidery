"use client";

import { Shapes } from "lucide-react";
import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Endless keyword band. It speeds up, leans and changes direction with the scroll. */
export default function Marquee({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const loop = gsap.to(track.current, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
        loop.totalTime(400); // room to run backwards
        const skew = gsap.quickTo(track.current, "skewX", { duration: 0.4, ease: "power3" });
        const settle = gsap.delayedCall(0.15, () => skew(0)).pause();
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => loop.paused(!self.isActive),
          onUpdate: (self) => {
            const v = self.getVelocity();
            gsap.to(loop, { timeScale: self.direction * gsap.utils.clamp(1, 6, Math.abs(v) / 300), duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: self.direction, duration: 1.2, delay: 0.25, overwrite: false });
            skew(gsap.utils.clamp(-12, 12, v / -200));
            settle.restart(true);
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative overflow-hidden border-y border-white/10 bg-ink-800 py-5" aria-hidden>
      <div ref={track} className="flex w-max whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 font-display text-xl uppercase tracking-wider text-silver-500">
            {t}
            <Shapes className="h-4 w-4 text-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}
