/**
 * Site imagery: real photographs and footage only.
 * - `production`, `factory`, `hero`: taken on the factory floor.
 * - `work`: product photographs supplied by the client.
 */
export type Photo = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** Always show the whole picture; the frame is filled with a soft blur of it instead of cropping. */
  contain?: boolean;
};

const p = (name: string, alt: string, w: number, h: number): Photo => ({ src: `/media/photos/${name}.webp`, alt, w, h });

const work = (name: string, alt: string, w = 1200, h = 1600) => ({ ...p(`work-${name}`, alt, w, h), contain: true });

export const media = {
  /** Blend of the machine and hand-trimming clips, framed separately for wide and upright screens. */
  hero: {
    landscape: { video: "/media/hero-landscape.mp4", poster: "/media/hero-landscape.webp" },
    portrait: { video: "/media/hero-portrait.mp4", poster: "/media/hero-portrait.webp" },
  },

  production: {
    line: p("production-f19", "Row of multi-head embroidery machines running a patch production order", 788, 1400),
    lineAlt: p("production-f1", "Multi-head embroidery machines stitching patches on the production floor", 788, 1400),
    lineWide: p("production-f3", "Embroidery production line with multiple heads stitching patches simultaneously", 788, 1400),
    head: p("production-f9", "Close-up of an embroidery machine head stitching a patch in a hoop", 788, 1400),
    headAlt: p("production-f11", "Embroidery needles and thread tensioners stitching a custom patch", 788, 1400),
    hoop: p("production-f15", "Embroidery head with active needle bar over a framed patch", 788, 1400),
  },

  work: {
    liberty: work("liberty", "Die-cut embroidered Statue of Liberty patch on a flag background, held in a hand"),
    chief: work("chief", "Round embroidered patch of a chief in a feather headdress with a white border"),
    texas: work("texas", "Round embroidered veteran patches with a Texas map and raised lettering", 736, 736),
    eagle: work("eagle", "Round moulded 3D eagle badge with a chain border, held in a hand", 736, 919),
    tailgate: work("tailgate", "Full-colour printed patches with yellow merrowed borders, laid on grass", 736, 552),
    eventBox: work("event-box", "Box packed with stacks of custom-shaped printed event patches", 736, 981),
    bull: work("bull", "Navy and gold embroidered shield patch with a bull emblem, held in a hand"),
    baseball: work("baseball", "Round embroidered baseball club patch in blue, white and red"),
    campusBlue: work("campus-blue", "Round embroidered university crest patch in blue and gold"),
    campusRed: work("campus-red", "Round embroidered university patch in red and silver with a rope border"),
    cannon: work("cannon", "Embroidered football crest patch in red, blue and gold, held in a hand"),
    skater: work("skater", "Round embroidered hockey patch in green and navy, held in a hand"),
    spreadFlags: work("spread-flags", "Table covered with many designs of finished embroidered patches"),
    spreadCampus: work("spread-campus", "Large batch of finished embroidered patches sorted by design"),
    spreadCrests: work("spread-crests", "Rows of finished embroidered crest patches from several bulk runs"),
  },

  factory: {
    trimming: p("factory-trimming", "Cutting an embroidered patch out of the fabric by hand with a hot knife", 1080, 1920),
    hoops: p("factory-hoops", "Embroidery machine head stitching navy fabric in a round hoop", 1080, 1920),
    heads: p("factory-heads", "Neighbouring embroidery heads stitching the same patch design", 1080, 1920),
    floor: p("factory-floor", "Long row of multi-head embroidery machines on the factory floor", 1080, 1920),
  },
};

/** Fills its frame edge to edge: for wide banners and backgrounds, where a small crop does not matter. */
export const filled = (photo: Photo): Photo => ({ ...photo, contain: false });

const { production, factory, work: w } = media;

/** Ordered photo sets used by slideshows (one image after another). */
export const slides = {
  production: [factory.hoops, production.head, factory.trimming, production.hoop, factory.floor, production.lineAlt],
  line: [factory.floor, production.line, production.lineWide, production.lineAlt],
  machines: [factory.heads, production.headAlt, factory.hoops, production.hoop],
  embroidered: [w.liberty, w.chief, w.texas, w.campusBlue, w.baseball, w.campusRed],
  sublimation: [w.tailgate, w.eventBox],
  // No woven patch photographs supplied yet: factory pictures stand in until there are some.
  woven: [production.lineWide, factory.heads, production.line],
  patches: [w.chief, w.liberty, w.texas, w.eagle, w.tailgate],
  bulk: [filled(w.spreadFlags), filled(w.eventBox), filled(w.spreadCampus)],
};
