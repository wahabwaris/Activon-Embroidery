"use client";

import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Page-wide GSAP scroll effects. Components opt in with data attributes, so
 * they can stay server components:
 *
 *  data-split        heading words rise out of a mask
 *  data-img="reveal" photo wipes open, then drifts gently while scrolling
 *  data-img="bg"     background photo: drift only
 *  data-draw         line icons inside draw themselves
 *  data-stitch       dashed seam is sewn from left to right with the scroll
 *  data-rows         table rows slide in one after another
 *  data-fill         paragraph brightens word by word with the scroll
 *  data-shape        patch outline draws itself, then its stitching appears
 *  data-drift="40"   element drifts by that many pixels while scrolling
 *  data-expand       banner opens from a narrow strip to full width
 *
 * Framer Motion owns the fades on wrapper elements; GSAP only touches the
 * elements above, so the two never animate the same node.
 */
export default function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    (_ctx, contextSafe) => {
      // The catalogue is a print document: keep it static so it always prints complete.
      if (pathname?.startsWith("/catalogue")) return;
      const all = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, scope.current);
      const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;
      const cleanups: (() => void)[] = [];
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        all<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "words,lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 115,
                rotate: 4,
                transformOrigin: "0% 100%",
                duration: 0.9,
                ease: "power4.out",
                stagger: 0.05,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });

        all<HTMLElement>("[data-img]").forEach((el) => {
          if (el.dataset.img === "reveal" && below(el)) {
            gsap.fromTo(
              el,
              // 99%, not 100%: a fully clipped photo counts as off-screen and would not lazy-load in time.
              { clipPath: "inset(99% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.2,
                ease: "power4.inOut",
                clearProps: "clipPath",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              }
            );
          }
          const inner = el.querySelector("[data-img-inner]");
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: -5, scale: 1.12 },
              { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
            );
          }
        });

        all<HTMLElement>("[data-draw]").forEach((el) => {
          el.querySelectorAll("svg.lucide").forEach((svg, i) => {
            gsap.from(svg.children, {
              drawSVG: "0%",
              duration: 1.1,
              delay: 0.15 + (i % 8) * 0.09,
              stagger: 0.08,
              ease: "power2.inOut",
              scrollTrigger: { trigger: el, start: "top 82%", once: true },
            });
          });
        });

        all<HTMLElement>("[data-stitch]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 40%", scrub: 0.6 } }
          );
        });

        all<HTMLElement>("[data-fill]").forEach((el) => {
          // aria "none": the text stays readable and links inside keep working for screen readers.
          const split = SplitText.create(el, { type: "words", aria: "none" });
          gsap.fromTo(split.words, { opacity: 0.25 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.4 } });
        });

        all<SVGElement>("[data-shape]").forEach((el, i) => {
          const [edge, seam] = Array.from(el.children);
          gsap
            .timeline({ delay: (i % 6) * 0.1, scrollTrigger: { trigger: el, start: "top 90%", once: true } })
            .from(edge, { drawSVG: "0%", fillOpacity: 0, duration: 1.3, ease: "power2.inOut" })
            .from(seam, { opacity: 0, strokeDashoffset: 60, duration: 0.9, ease: "power2.out" }, "-=0.4");
        });

        all<HTMLElement>("[data-drift]").forEach((el) => {
          const d = Number(el.dataset.drift) || 30;
          gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 } });
        });

        all<HTMLElement>("[data-expand]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(6% 12% 6% 12% round 24px)" },
            { clipPath: "inset(0% 0% 0% 0% round 12px)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.5 } }
          );
        });

        all<HTMLElement>("[data-rows]").forEach((el) => {
          gsap.from(el.querySelectorAll("tbody tr"), {
            autoAlpha: 0,
            x: -30,
            duration: 0.7,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        });
      });

      // Gold buttons lean towards the cursor (mouse only).
      mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
        all<HTMLElement>("a.btn-primary").forEach((btn) => {
          const x = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
          const y = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });
          const move = contextSafe!((e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            x((e.clientX - r.left - r.width / 2) * 0.22);
            y((e.clientY - r.top - r.height / 2) * 0.35);
          });
          const leave = contextSafe!(() => {
            x(0);
            y(0);
          });
          btn.addEventListener("pointermove", move);
          btn.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            btn.removeEventListener("pointermove", move);
            btn.removeEventListener("pointerleave", leave);
          });
        });
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope }
  );

  return <div ref={scope}>{children}</div>;
}
