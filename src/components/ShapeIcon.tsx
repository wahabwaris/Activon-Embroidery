import type { ShapeKey } from "@/lib/catalog";

const paths: Record<ShapeKey, string> = {
  circle: "M50 8a42 42 0 1 1 0 84a42 42 0 1 1 0-84Z",
  shield: "M50 7C60 14 74 17 88 16C90 50 80 79 50 94C20 79 10 50 12 16C26 17 40 14 50 7Z",
  rectangle: "M7 22H93V78H7Z",
  rounded: "M21 22H79A14 14 0 0 1 93 36V64A14 14 0 0 1 79 78H21A14 14 0 0 1 7 64V36A14 14 0 0 1 21 22Z",
  hexagon: "M50 6L88 28V72L50 94L12 72V28Z",
  custom: "M50 8C58 22 66 26 82 22C80 38 84 46 94 54C80 60 76 68 78 84C64 80 58 84 50 94C42 84 36 80 22 84C24 68 20 60 6 54C16 46 20 38 18 22C34 26 42 22 50 8Z",
};

/** Line drawing of a patch outline: solid edge with a row of stitching inside it. */
export default function ShapeIcon({ shape, title, className = "" }: { shape: ShapeKey; title?: string; className?: string }) {
  return (
    <svg data-shape viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d={paths[shape]} fill="#d4af72" fillOpacity="0.08" stroke="#d4af72" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={paths[shape]} transform="translate(50 50) scale(0.84) translate(-50 -50)" fill="none" stroke="#e3c896" strokeWidth="1.4" strokeDasharray="4 3" strokeLinejoin="round" />
    </svg>
  );
}
