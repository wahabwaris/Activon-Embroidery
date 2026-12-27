"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { processSteps } from "@/lib/process";

/* ---------- Patch geometry (400 × 400, centre 200,200) ---------- */
const C = 200;
const LEAVES = 8;
const f = (n: number) => n.toFixed(1);
const at = (angle: number, along: number, across: number) => {
  const a = (angle * Math.PI) / 180;
  return `${f(C + along * Math.cos(a) - across * Math.sin(a))} ${f(C + along * Math.sin(a) + across * Math.cos(a))}`;
};

/** One continuous thread: satin zigzag out along each leaf, then back down its vein to the centre. */
function motifThread() {
  let d = `M${C} ${C}`;
  for (let i = 0; i < LEAVES; i++) {
    const angle = -90 + (360 / LEAVES) * i;
    const len = i % 2 ? 88 : 116;
    const rows = i % 2 ? 40 : 52;
    for (let r = 0; r <= rows; r++) {
      const t = r / rows;
      const w = Math.sin(Math.PI * Math.pow(t, 0.8)) * 17;
      d += `L${at(angle, 16 + t * len, r % 2 ? w : -w)}`;
    }
    d += `L${C} ${C}`;
  }
  return d;
}

/** Merrowed border: a thread wrapped over the edge all the way round. */
function borderThread() {
  let d = "";
  const teeth = 330;
  for (let i = 0; i <= teeth; i++) d += `${i ? "L" : "M"}${at(-90 + (360 / teeth) * i, i % 2 ? 176 : 156, 0)}`;
  return d;
}

function leafOutline(i: number) {
  const angle = -90 + (360 / LEAVES) * i;
  const len = (i % 2 ? 88 : 116) + 16;
  return `M${at(angle, 16, 0)}Q${at(angle, len * 0.45, 32)} ${at(angle, len, 0)}Q${at(angle, len * 0.45, -32)} ${at(angle, 16, 0)}Z`;
}

const MOTIF = motifThread();
const BORDER = borderThread();
const OUTLINES = Array.from({ length: LEAVES }, (_, i) => leafOutline(i));

/** Timeline position (0–7) at which each step begins. */
const STARTS = [0, 1, 2, 3, 4, 5.7, 6.35];

/**
 * Pinned scroll scene: a patch goes from sketch to packed order while the seven
 * steps light up beside it. Without JavaScript or with reduced motion it is
 * simply a finished patch next to the full list.
 */
export default function StitchScene({ heading }: { heading: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<number | null>(null); // null = static, show everything

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const motif = q("#sc-motif")[0] as unknown as SVGPathElement;
        const border = q("#sc-border")[0] as unknown as SVGPathElement;
        const lengths = { motif: motif.getTotalLength(), border: border.getTotalLength() };
        const needle = q("#sc-needle")[0];
        const follow = (path: SVGPathElement, total: number, p: number) => {
          const pt = path.getPointAtLength(total * p);
          gsap.set(needle, { x: pt.x, y: pt.y });
        };
        let current = 0;
        setStep(0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 3.6}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const t = tl.time();
            const next = STARTS.reduce((acc, s, i) => (t >= s - 0.02 ? i : acc), 0);
            if (next !== current) setStep((current = next));
          },
        });

        // 1 · sketch
        tl.set(q("#sc-sketch"), { opacity: 1 }, 0)
          .fromTo(q("#sc-sketch > *"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7, stagger: 0.03 }, 0)
          // 2 · fabric
          .fromTo(q("#sc-fabric"), { scale: 0, rotate: -40, svgOrigin: "200 200" }, { scale: 1, rotate: 0, duration: 0.7, ease: "back.out(1.4)" }, 1.05)
          // 3 · size, shape, backing
          .set(q("#sc-dims"), { opacity: 1 }, 2)
          .fromTo(q("#sc-dims line"), { drawSVG: "50% 50%" }, { drawSVG: "0% 100%", duration: 0.5, stagger: 0.08 }, 2)
          .fromTo(q("#sc-dims text"), { opacity: 0 }, { opacity: 1, duration: 0.15 }, 2.15)
          .to(q("#sc-dims"), { opacity: 0, duration: 0.25 }, 3)
          // 4 · artwork proof
          .fromTo(q("#sc-flat"), { opacity: 0 }, { opacity: 0.45, duration: 0.4 }, 3.1)
          .fromTo(q("#sc-proof"), { opacity: 0, scale: 0.5, svgOrigin: "318 82" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.5)" }, 3.4)
          .to(q("#sc-proof"), { opacity: 0, duration: 0.2 }, 3.95)
          // 5 · stitching: the needle really follows the thread
          .fromTo(needle, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 4)
          .fromTo(motif, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, onUpdate() { follow(motif, lengths.motif, this.progress()); } }, 4.05)
          .to(q("#sc-flat, #sc-sketch"), { opacity: 0, duration: 0.3 }, 4.8)
          .fromTo(border, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.55, onUpdate() { follow(border, lengths.border, this.progress()); } }, 5.08)
          .to(needle, { opacity: 0, duration: 0.05 }, 5.64)
          // 6 · inspection
          .fromTo(q("#sc-scan"), { opacity: 0, y: -210 }, { opacity: 1, duration: 0.05 }, 5.72)
          .to(q("#sc-scan"), { y: 210, duration: 0.5 }, 5.75)
          .to(q("#sc-scan"), { opacity: 0, duration: 0.05 }, 6.25)
          // 7 · packed
          .to(q("#sc-patch"), { scale: 0.7, y: 34, svgOrigin: "200 200", duration: 0.45, ease: "power2.out" }, 6.4)
          .set(q(".sc-copy"), { opacity: 1 }, 6.4)
          .fromTo(q(".sc-copy"), { scale: 0.7, y: 34, x: 0, rotate: 0, svgOrigin: "200 200" }, { x: (i) => [-74, 74, 0][i], y: (i) => [-10, -10, -46][i], rotate: (i) => [-14, 14, 0][i], scale: 0.62, duration: 0.45, ease: "power2.out" }, 6.42)
          .to({}, { duration: 0.12 }, 6.88);

        return () => setStep(null);
      });
    },
    { scope: root }
  );

  const live = step !== null;

  // Switching to the pinned layout changes this section's height: re-measure every trigger.
  useEffect(() => {
    if (live) ScrollTrigger.refresh();
  }, [live]);

  return (
    // The outer element stays put for React; GSAP pins the inner one.
    <div>
      <div ref={root} className={live ? "flex h-[100svh] flex-col overflow-hidden pb-4 pt-24 lg:pt-20" : "py-20 md:py-28"}>
        <div className={`container grid min-h-0 flex-1 gap-x-14 gap-y-4 lg:grid-cols-2 ${live ? "grid-rows-[auto_minmax(0,1fr)_auto] lg:grid-rows-[minmax(auto,1fr)_auto_minmax(0,0.6fr)]" : ""}`}>
          <div className="lg:self-end">{heading}</div>

          <div className="flex min-h-0 items-center justify-center lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <svg viewBox="0 0 400 400" className={live ? "h-full max-h-[620px] w-full overflow-visible" : "w-full max-w-[520px]"} role="img" aria-label="A custom patch being made, from sketch to finished embroidery">
              <defs>
                <pattern id="sc-twill" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="6" height="6" fill="#202124" />
                  <path d="M0 0H6" stroke="#383838" strokeWidth="2.4" />
                </pattern>
                <clipPath id="sc-clip"><circle cx="200" cy="200" r="176" /></clipPath>
              </defs>

              {[0, 1, 2].map((i) => (
                <use key={i} href="#sc-patch-art" className="sc-copy" opacity="0" />
              ))}

              <g id="sc-patch">
                <g id="sc-patch-art">
                  <circle id="sc-fabric" cx="200" cy="200" r="166" fill="url(#sc-twill)" />
                  <g id="sc-flat" fill="#d4af72" opacity="0">{OUTLINES.map((d) => <path key={d} d={d} />)}</g>
                  <path id="sc-motif" d={MOTIF} fill="none" stroke="#d4af72" strokeWidth="2.6" strokeLinejoin="round" />
                  <path id="sc-border" d={BORDER} fill="none" stroke="#d4af72" strokeWidth="3" strokeLinejoin="round" />
                </g>
                <g id="sc-sketch" fill="none" stroke="#c5c5c5" strokeWidth="1.6" opacity="0">
                  <circle cx="200" cy="200" r="166" />
                  {OUTLINES.map((d) => <path key={d} d={d} />)}
                </g>
                <g clipPath="url(#sc-clip)">
                  <g id="sc-scan" opacity="0">
                    <rect x="0" y="150" width="400" height="50" fill="#f5f5f3" opacity="0.14" />
                    <rect x="0" y="198" width="400" height="3" fill="#f5f5f3" />
                  </g>
                </g>
              </g>

              <g id="sc-dims" opacity="0" stroke="#f5f5f3" strokeWidth="1.4">
                <line x1="34" y1="390" x2="366" y2="390" />
                <line x1="34" y1="382" x2="34" y2="398" />
                <line x1="366" y1="382" x2="366" y2="398" />
                <line x1="390" y1="34" x2="390" y2="366" />
                <line x1="382" y1="34" x2="398" y2="34" />
                <line x1="382" y1="366" x2="398" y2="366" />
                <g fill="#f5f5f3" stroke="#1c1c1e" strokeWidth="8" paintOrder="stroke" fontSize="15" fontWeight="600" textAnchor="middle" className="font-sans">
                  <text x="200" y="395">Width</text>
                  <text x="386" y="205" transform="rotate(-90 386 200)">Height</text>
                </g>
              </g>

              <g id="sc-proof" opacity="0">
                <circle cx="318" cy="82" r="34" fill="#d4af72" />
                <path d="M303 83l11 11 20-23" fill="none" stroke="#101010" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              <g id="sc-needle" opacity="0">
                {/* Tip at 0,0 */}
                <path d="M0 0 14 -46 26 -84a5 5 0 0 1 9 3L22 -43Z" fill="#f5f5f3" stroke="#101010" strokeWidth="1" />
                <path d="M26 -72 31 -84" stroke="#101010" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            </svg>
          </div>

          <ol className={live ? "relative min-h-[8.5rem] lg:min-h-0" : "mt-6 grid gap-5"}>
            {processSteps.map((s, i) => {
              const on = !live || step === i;
              return (
                <li key={s.title} className={live ? `transition-opacity duration-300 max-lg:absolute max-lg:inset-x-0 max-lg:top-0 ${on ? "" : "max-lg:opacity-0"}` : ""}>
                  <div className={`flex gap-4 ${live ? "lg:py-2" : ""}`}>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md border font-display transition-colors duration-300 ${on ? "border-brand bg-brand text-ink" : live && step! > i ? "border-brand/50 text-brand" : "border-white/15 text-silver-500"}`}>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className={`pt-1.5 font-semibold transition-colors duration-300 ${on ? "text-white" : "text-silver-500"}`}>{s.title}</h3>
                      <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0"}`}>
                        <p className="overflow-hidden text-sm leading-relaxed text-silver-300">{s.text}</p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
