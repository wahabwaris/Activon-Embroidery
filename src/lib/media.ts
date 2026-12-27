/**
 * Site imagery.
 * - `production`, `heroVideo`: real footage from the factory floor.
 * - `patch`, `close`, `bulk`, `backing`: digital mockups of original designs, rendered thread by
 *   thread. Swap in photographs of your own (or customer-approved) patches whenever you have them.
 */
export type Photo = { src: string; alt: string; w: number; h: number };

const p = (name: string, alt: string, w: number, h: number): Photo => ({ src: `/media/photos/${name}.webp`, alt, w, h });

const patch = (name: string, what: string) => p(`patch-${name}`, `Custom ${what}`, 1500, 1200);
const close = (name: string, what: string) => p(`close-${name}`, `Close-up of ${what} on a custom patch`, 1400, 1120);

export const media = {
  /** 1080p for tablets/desktops, 720p for phones. */
  heroVideo: { hd: "/media/hero-production-1080.mp4", sd: "/media/hero-production-720.mp4" },
  heroPoster: "/media/photos/hero-poster.webp",

  production: {
    line: p("production-f19", "Row of multi-head embroidery machines running a patch production order", 788, 1400),
    lineAlt: p("production-f1", "Multi-head embroidery machines stitching patches on the production floor", 788, 1400),
    lineWide: p("production-f3", "Embroidery production line with multiple heads stitching patches simultaneously", 788, 1400),
    head: p("production-f9", "Close-up of an embroidery machine head stitching a patch in a hoop", 788, 1400),
    headAlt: p("production-f11", "Embroidery needles and thread tensioners stitching a custom patch", 788, 1400),
    hoop: p("production-f15", "Embroidery head with active needle bar over a framed patch", 788, 1400),
  },

  patch: {
    activon: patch("activon", "round embroidered patch in black and gold with a leaf motif"),
    mountain: patch("mountain", "round embroidered patch with a mountain sunset scene"),
    shield: patch("shield", "embroidered team shield patch with a gold star and stripes"),
    anchor: patch("anchor", "round embroidered patch with a navy anchor and gold rope"),
    hexbolt: patch("hexbolt", "hexagon embroidered patch with a gold lightning bolt"),
    rectlogo: patch("rectlogo", "rounded rectangle embroidered patch with raised satin lettering"),
    sunset: patch("sunset", "round sublimation patch with a full-colour sunset gradient"),
    sportsub: patch("sportsub", "sublimation team shield patch with gradients and number print"),
    wovenlabel: patch("wovenlabel", "woven brand label patch with fine small lettering"),
    wovencrest: patch("wovencrest", "round woven badge with fine line detail"),
  },

  close: {
    satin: close("satin-gold", "gold satin stitching and a merrowed border"),
    star: close("star", "a raised gold satin-stitch star"),
    fill: close("fill-stitch", "layered fill stitching"),
    lettering: close("lettering", "raised embroidered lettering"),
    woven: close("woven-text", "fine woven lettering"),
    sublimation: close("sublimation", "full-colour sublimation print on fabric"),
  },

  bulk: {
    one: p("bulk-stack-1", "Rows of matching custom patches from one bulk order", 2000, 1200),
    two: p("bulk-stack-2", "Large mixed spread of custom embroidered, woven and sublimation patches", 2000, 1200),
    three: p("bulk-stack-3", "Stacks of finished custom patches sorted by design", 2000, 1200),
  },

  backing: {
    "iron-on": p("backing-iron-on", "Front of a custom patch beside its glossy iron-on backing", 1500, 1200),
    "sew-on": p("backing-sew-on", "Front of a custom patch beside its plain sew-on back", 1500, 1200),
    velcro: p("backing-velcro", "Front of a custom patch beside its black Velcro hook backing", 1500, 1200),
  },
};

/** Transparent patch picture for any type + shape, e.g. shapeImage("woven", "hexagon"). */
export const shapeImage = (type: string, shape: string) => `/media/shapes/${type}-${shape}.webp`;

/** Ordered photo sets used by slideshows (one image after another). */
export const slides = {
  production: [media.production.head, media.production.headAlt, media.production.hoop, media.production.lineAlt, media.production.line, media.production.lineWide],
  line: [media.production.line, media.production.lineWide, media.production.lineAlt],
  machines: [media.production.headAlt, media.production.hoop, media.production.head],
  embroidered: [media.patch.activon, media.close.star, media.patch.mountain, media.patch.shield, media.close.satin, media.patch.anchor, media.patch.rectlogo, media.close.fill, media.patch.hexbolt],
  sublimation: [media.patch.sunset, media.patch.sportsub, media.close.sublimation],
  woven: [media.patch.wovenlabel, media.patch.wovencrest, media.close.woven],
  patches: [media.patch.mountain, media.patch.wovencrest, media.patch.sunset, media.patch.shield, media.patch.activon, media.patch.sportsub, media.patch.wovenlabel],
  bulk: [media.bulk.two, media.bulk.three, media.bulk.one],
};
