import { media, type Photo } from "./media";

export type GalleryFilter =
  | "embroidered"
  | "sublimation"
  | "woven"
  | "iron-on"
  | "sew-on"
  | "velcro"
  | "production"
  | "finished";

export const galleryFilters: { key: GalleryFilter | "all"; label: string; group: "type" | "backing" | "other" | "all" }[] = [
  { key: "all", label: "All", group: "all" },
  { key: "embroidered", label: "Embroidered Patches", group: "type" },
  { key: "sublimation", label: "Sublimation Patches", group: "type" },
  { key: "woven", label: "Woven Patches", group: "type" },
  { key: "iron-on", label: "Iron-On Backing", group: "backing" },
  { key: "sew-on", label: "Sew-On Backing", group: "backing" },
  { key: "velcro", label: "Velcro Backing", group: "backing" },
  { key: "production", label: "Production Process", group: "other" },
  { key: "finished", label: "Finished Orders", group: "other" },
];

export type GalleryItem = {
  id: string;
  title: string;
  alt: string;
  tags: GalleryFilter[];
  src: string;
};

const ph = (id: string, photo: Photo, title: string, tags: GalleryFilter[]): GalleryItem => ({ id, title, alt: photo.alt, tags, src: photo.src });

/**
 * Add more pictures by dropping files into /public/media/photos/ and adding them
 * to src/lib/media.ts – then list them here with the right tags.
 */
const { production: prod, patch, close, bulk, backing } = media;
export const galleryItems: GalleryItem[] = [
  ph("p1", patch.mountain, "Embroidered scene patch", ["embroidered", "finished"]),
  ph("p2", patch.sunset, "Full-colour sublimation patch", ["sublimation", "finished"]),
  ph("p3", prod.line, "Multi-head embroidery production", ["production"]),
  ph("p4", patch.wovencrest, "Fine-detail woven badge", ["woven", "finished"]),
  ph("p5", bulk.three, "Bulk stacks by design", ["finished"]),
  ph("p6", patch.shield, "Embroidered team shield", ["embroidered", "finished"]),
  ph("p7", close.satin, "Satin stitch & merrowed border", ["embroidered"]),
  ph("p8", patch.sportsub, "Sublimation team patch", ["sublimation", "finished"]),
  ph("p9", patch.activon, "Black & gold embroidery", ["embroidered", "finished"]),
  ph("p10", prod.head, "Stitching in the hoop", ["production"]),
  ph("p11", patch.wovenlabel, "Woven brand label", ["woven", "finished"]),
  ph("p12", patch.anchor, "Embroidered crew badge", ["embroidered", "finished"]),
  ph("p13", backing["iron-on"], "Iron-on backing", ["iron-on", "embroidered"]),
  ph("p14", backing["sew-on"], "Sew-on backing", ["sew-on", "embroidered"]),
  ph("p15", backing.velcro, "Velcro backing", ["velcro", "embroidered"]),
  ph("p16", close.star, "Raised satin star", ["embroidered"]),
  ph("p17", close.sublimation, "Printed colour close-up", ["sublimation"]),
  ph("p18", prod.headAlt, "Needle bar & thread tension", ["production"]),
  ph("p19", patch.hexbolt, "Hexagon patch", ["embroidered", "finished"]),
  ph("p20", close.woven, "Woven small lettering", ["woven"]),
  ph("p21", bulk.two, "Mixed bulk order", ["finished"]),
  ph("p22", patch.rectlogo, "Raised satin lettering", ["embroidered", "finished"]),
  ph("p23", close.fill, "Layered fill stitching", ["embroidered"]),
  ph("p24", prod.hoop, "Embroidery head at work", ["production"]),
  ph("p25", bulk.one, "One design, full run", ["finished"]),
];
