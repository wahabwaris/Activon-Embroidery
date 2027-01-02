"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { WholeImage } from "@/components/Photo";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { guides } from "@/lib/guides";

/**
 * Patch uses, side by side. On wide screens the section pins and the row moves
 * sideways with the scroll; on phones, tablets and with reduced motion it is a
 * normal swipeable row.
 */
export default function PatchUses() {
  const root = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`, () => {
        const box = view.current!;
        const list = row.current!;
        const distance = () => list.scrollWidth - box.clientWidth;
        gsap.set(box, { overflow: "hidden" });
        box.scrollLeft = 0;
        const slide = gsap.to(list, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
        });
        gsap.fromTo("[data-uses-bar]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: 0.6 } });
        gsap.utils.toArray<HTMLElement>("[data-uses-card]").forEach((card) => {
          gsap.from(card, { rotate: 3, yPercent: 7, ease: "none", scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 105%", end: "left 65%", scrub: true } });
        });

        // Keyboard users: bring the focused card into view by scrolling the page, not the hidden box.
        const onFocus = (e: FocusEvent) => {
          const li = (e.target as HTMLElement).closest<HTMLElement>("li");
          const st = slide.scrollTrigger as ScrollTrigger | undefined;
          if (!li || !st || !(e.target as HTMLElement).matches(":focus-visible")) return;
          box.scrollLeft = 0;
          window.scrollTo({ top: st.start + Math.min(li.offsetLeft, distance()), behavior: "auto" });
        };
        box.addEventListener("focusin", onFocus);
        return () => box.removeEventListener("focusin", onFocus);
      });
    },
    { scope: root }
  );

  return (
    // The wrapper stays put for React; GSAP pins the section inside it.
    <div>
      <section ref={root} className="flex flex-col justify-center overflow-hidden border-t border-white/10 bg-ink-900 py-20 lg:min-h-[100svh] lg:pb-10 lg:pt-24">
        <div className="container flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="eyebrow">Patches By Use</p>
            <h2 className="h-display mt-4 text-4xl text-white md:text-5xl">Custom patches for every job</h2>
          </div>
          <Link href="/patch-guides/" className="btn-ghost">
            All patch guides
          </Link>
        </div>

        <div ref={view} className="mt-10 snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:thin] lg:snap-none">
          <ul ref={row} className="relative flex w-max gap-5 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-1280px)/2+2rem))]">
            {guides.map((g, i) => (
              <li key={g.slug} className="w-[78vw] max-w-[340px] shrink-0 snap-center">
                <Link data-uses-card href={`/patch-guides/${g.slug}/`} className="group card flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-brand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-ink-700">
                    <WholeImage src={g.photo.src} alt={g.photo.alt} sizes="340px" className="transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-display text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-display text-xl uppercase leading-tight text-white">{g.h1}</h3>
                    <span className="mt-3 flex-1 text-sm leading-relaxed text-silver-300">{g.card}</span>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-400">
                      Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="container mt-6 hidden lg:block" aria-hidden>
          <div className="h-[2px] bg-white/10">
            <div data-uses-bar className="h-full origin-left bg-brand" />
          </div>
        </div>
      </section>
    </div>
  );
}
