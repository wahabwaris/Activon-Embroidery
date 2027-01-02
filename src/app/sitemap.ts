import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { activeProducts } from "@/lib/catalog";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/products/", 0.9, "weekly"],
    ...activeProducts.map((p) => [`/${p.slug}/`, 0.9, "weekly"] as [string, number, "weekly"]),
    ["/patch-guides/", 0.8, "monthly"],
    ...guides.map((g) => [`/patch-guides/${g.slug}/`, 0.8, "monthly"] as [string, number, "monthly"]),
    ["/services/", 0.8, "monthly"],
    ["/custom-patch-manufacturing/", 0.8, "monthly"],
    ["/industries/", 0.7, "monthly"],
    ["/global-presence/", 0.7, "monthly"],
    ["/oem-private-label/", 0.8, "monthly"],
    ["/get-a-quote/", 0.8, "monthly"],
    ["/gallery/", 0.7, "weekly"],
    ["/catalogue/", 0.7, "monthly"],
    ["/about-us/", 0.6, "monthly"],
    ["/contact-us/", 0.6, "yearly"],
  ];
  return pages.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority }));
}
