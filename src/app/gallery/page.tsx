import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import { CtaBanner } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Custom Patch Gallery – Embroidered & Sublimation Examples",
  description:
    "Browse photos of custom embroidered and printed patches, finished bulk orders and our multi-head embroidery production.",
  path: "/gallery/",
  keywords: ["custom patch examples", "embroidered patch gallery", "custom patch ideas", "bulk patch orders", "patch production photos"],
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Custom patch gallery"
        lead="Filter by patch type or production stage to explore our work. Click any image to view it larger."
        crumbs={[{ name: "Gallery", path: "/gallery/" }]}
      />
      <section className="pb-24">
        <div className="container">
          <Gallery />
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-silver-500">
            Names, logos and crests shown belong to their respective owners; they illustrate workmanship only and do not imply any affiliation or endorsement.
          </p>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
