import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { WholeImage } from "@/components/Photo";
import { Stagger, StaggerItem, Tilt } from "@/components/motion";
import { CtaBanner } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { guides } from "@/lib/guides";

export const metadata: Metadata = pageMetadata({
  title: "Custom Patch Guides – Types, Backing & Uses",
  description: "Practical guides to buying custom patches: clothing brands, uniforms, sports teams, hats, jackets, events, bulk orders, iron-on and Velcro.",
  path: "/patch-guides/",
  keywords: ["custom patch guide", "which patch type should I choose", "best backing for custom patches", ...guides.map((g) => g.keywords[1])],
});

export default function PatchGuides() {
  return (
    <>
      <PageHero
        eyebrow="Patch Guides"
        title="Which custom patch do you need?"
        lead="Start with how the patch will be used. Each guide covers the patch type, backing, border and size that suit the job."
        crumbs={[{ name: "Patch Guides", path: "/patch-guides/" }]}
      >
        <Link href="/get-a-quote/" className="btn-primary">
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>
      <section className="section border-t border-white/10 bg-ink-900">
        <div className="container">
          <SectionHeading eyebrow="By Use And Backing" title="Find your guide" />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <StaggerItem key={g.slug}>
                <Tilt className="h-full">
                  <Link href={`/patch-guides/${g.slug}/`} className="group card flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-brand/60">
                    <div className="relative aspect-[4/3] overflow-hidden bg-ink-700">
                      <WholeImage src={g.photo.src} alt={g.photo.alt} sizes="(max-width:640px) 100vw, 33vw" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl uppercase leading-tight text-white">{g.h1}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-silver-300">{g.card}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-400">
                        Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </Link>
                </Tilt>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
