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
  contain?: boolean;
};

const ph = (id: string, photo: Photo, title: string, tags: GalleryFilter[]): GalleryItem => ({ id, title, alt: photo.alt, tags, src: photo.src, contain: photo.contain });

/**
 * Add more pictures by dropping files into /public/media/photos/ and adding them
 * to src/lib/media.ts – then list them here with the right tags.
 */
const { production: prod, factory, work } = media;
export const galleryItems: GalleryItem[] = [
  ph("w1", work.liberty, "Die-cut statue patch", ["embroidered", "finished"]),
  ph("w2", work.chief, "Detailed portrait patch", ["embroidered", "finished"]),
  ph("v1", work.timberframe, "Woven shield patch", ["woven", "finished"]),
  ph("v2", work.detailRound, "Round woven logo patch", ["woven", "finished"]),
  ph("s1", work.skullEvent, "Full-colour event patch", ["sublimation", "finished"]),
  ph("v3", work.cattle, "Woven patch with fine detail", ["woven", "finished"]),
  ph("v4", work.storageRound, "Round woven badge", ["woven", "finished"]),
  ph("v5", work.metalArch, "Arched company patch", ["woven", "finished"]),
  ph("v6", work.alliance, "Rectangular logo patch", ["woven", "finished"]),
  ph("v7", work.rods, "Custom trapezoid patch", ["woven", "finished"]),
  ph("w3", work.texas, "Veteran organisation patch", ["sublimation", "finished"]),
  ph("w4", work.tailgate, "Full-colour printed patch", ["sublimation", "finished"]),
  ph("w5", work.eventBox, "Event patches, packed", ["sublimation", "finished"]),
  ph("w6", work.eagle, "3D-look eagle badge", ["sublimation", "finished"]),
  ph("w7", work.spreadFlags, "Mixed embroidery run", ["embroidered", "finished"]),
  ph("w8", work.spreadCampus, "Bulk batch by design", ["embroidered", "finished"]),
  ph("w9", work.bull, "Shield crest patch", ["embroidered", "finished"]),
  ph("w10", work.baseball, "Baseball club patch", ["embroidered", "finished"]),
  ph("w11", work.campusBlue, "University crest patch", ["embroidered", "finished"]),
  ph("w12", work.campusRed, "University patch, rope border", ["embroidered", "finished"]),
  ph("w13", work.cannon, "Football crest patch", ["embroidered", "finished"]),
  ph("w14", work.skater, "Hockey patch", ["embroidered", "finished"]),
  ph("w15", work.spreadCrests, "Crest patches, bulk run", ["embroidered", "finished"]),
  ph("p1", factory.hoops, "Stitching in the hoop", ["production"]),
  ph("p2", factory.trimming, "Cutting patches by hand", ["production"]),
  ph("p3", factory.floor, "Multi-head production line", ["production"]),
  ph("p4", factory.heads, "Heads working side by side", ["production"]),
  ph("p5", prod.head, "Embroidery head close-up", ["production"]),
  ph("p6", prod.headAlt, "Needle bar & thread tension", ["production"]),
  ph("p7", prod.line, "Machines in a bulk run", ["production"]),
  ph("p8", prod.hoop, "Embroidery head at work", ["production"]),
];
