import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion";
import { guides } from "@/lib/guides";
import type { ProductKey } from "@/lib/catalog";

/** Links to the buying guides: those about one patch type, or all except the current one. */
export default function GuideLinks({ product, exclude }: { product?: ProductKey; exclude?: string }) {
  const list = guides.filter((g) => g.slug !== exclude && (!product || g.products.includes(product)));
  return (
    <section className="section border-t border-white/10">
      <div className="container">
        <SectionHeading eyebrow="Patch Guides" title="Choose patches by use" text="Short guides to the patch type, backing, border and size that suit each job." />
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((g) => (
            <StaggerItem key={g.slug} className="h-full">
              <Link href={`/patch-guides/${g.slug}/`} className="group card flex h-full items-start justify-between gap-4 p-6 transition-colors duration-300 hover:border-brand/60">
                <div>
                  <h3 className="font-semibold text-white">{g.h1}</h3>
                  <span className="mt-2 block text-sm leading-relaxed text-silver-300">{g.card}</span>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-brand-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
