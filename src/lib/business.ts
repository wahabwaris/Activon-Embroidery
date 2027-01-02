import { BadgeCheck, Boxes, Clock, Globe, Layers, PackageOpen, Ruler, Scissors, type LucideIcon } from "lucide-react";

/**
 * Commercial facts shown in the "Ordering & manufacturing information" section.
 * Fill these in as soon as they are confirmed – the cards switch from the general
 * wording to the exact figure automatically. Leave "" while unconfirmed.
 */
export const terms = {
  /** e.g. "50 pieces per design" */
  moq: "",
  /** e.g. "Pre-production samples in 5–7 days" */
  sample: "",
  /** e.g. "10–15 working days after artwork approval" */
  leadTime: "",
};

export type BusinessFact = { icon: LucideIcon; title: string; value: string; text: string };

export const businessFacts: BusinessFact[] = [
  {
    icon: Boxes,
    title: "Minimum order quantity (MOQ)",
    value: terms.moq || "Set per design",
    text: "The minimum depends on patch type, size and backing. Tell us the quantity you need and we confirm the MOQ with your quotation.",
  },
  {
    icon: BadgeCheck,
    title: "Sample availability",
    value: terms.sample || "On request",
    text: "Need to see a patch before bulk production? Ask for a sample in your inquiry and we confirm availability, cost and timing.",
  },
  {
    icon: Clock,
    title: "Production lead time",
    value: terms.leadTime || "Confirmed with your quote",
    text: "Timing depends on quantity, patch type and finishing. Share your deadline and we include an estimated schedule in your quotation.",
  },
  {
    icon: PackageOpen,
    title: "Bulk orders",
    value: "Multi-head production",
    text: "Multi-head machines stitch many pieces at once, for consistent wholesale, OEM and repeat orders.",
  },
  {
    icon: Ruler,
    title: "Custom shapes & sizes",
    value: "Made to your dimensions",
    text: "Round, shield, rectangle, hexagon or a die-cut outline that follows your logo, in inches, cm or mm.",
  },
  {
    icon: Scissors,
    title: "Border options",
    value: "Merrowed · Cut · Folded",
    text: "Merrowed for simple shapes, hot-cut or laser-cut for detailed outlines, and folded edges for woven labels.",
  },
  {
    icon: Layers,
    title: "Backing options",
    value: "Iron-on · Sew-on · Velcro",
    text: "Iron-on for quick application, sew-on for the most permanent hold, Velcro for removable patches.",
  },
  {
    icon: Globe,
    title: "Worldwide shipping",
    value: "International delivery",
    text: "Orders are packed for export and shipped to buyers worldwide. Method and cost are agreed in your quotation.",
  },
];
