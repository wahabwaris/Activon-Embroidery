import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { businessFacts } from "@/lib/business";

/** MOQ, samples, lead time, bulk, shapes, borders, backing and shipping at a glance. */
export default function BusinessInfo() {
  return (
    <section id="ordering" className="section scroll-mt-20 border-t border-white/10">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Ordering Information"
            title="What B2B buyers need to know"
            text="Order quantities, samples, timelines and options for brands, wholesalers and distributors."
          />
          <Reveal>
            <Link href="/get-a-quote/" className="btn-primary">
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <Stagger draw className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {businessFacts.map((f) => (
            <StaggerItem key={f.title} className="h-full">
              <div className="card flex h-full flex-col p-6 transition-colors duration-500 hover:border-brand/50">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand/10 text-brand-400 ring-1 ring-brand/30">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-sm font-semibold text-silver-300">{f.title}</h3>
                <p className="mt-1 font-display text-xl uppercase leading-tight text-white">{f.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-silver-300">{f.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
