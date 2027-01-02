import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Faq from "@/components/Faq";
import GuideLinks from "@/components/GuideLinks";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { WholeImage } from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { Reveal } from "@/components/motion";
import { CheckList, CtaBanner } from "@/components/sections";
import { getProduct } from "@/lib/catalog";
import { guides } from "@/lib/guides";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  return g ? pageMetadata({ title: g.title, description: g.description, path: `/patch-guides/${g.slug}/`, keywords: g.keywords }) : {};
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const path = `/patch-guides/${g.slug}/`;
  const quote = `/get-a-quote/?product=${g.products[0]}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: `${site.url}${g.photo.src}`,
    mainEntityOfPage: `${site.url}${path}`,
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={[articleLd, faqJsonLd(g.faqs)]} />
      <PageHero
        eyebrow="Patch Guide"
        title={g.h1}
        lead={g.lead}
        crumbs={[
          { name: "Patch Guides", path: "/patch-guides/" },
          { name: g.label, path },
        ]}
        aside={
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-xl bg-ink-700">
              <WholeImage src={g.photo.src} alt={g.photo.alt} sizes="(max-width:1024px) 90vw, 35vw" priority />
            </div>
          </Reveal>
        }
      >
        <Link href={quote} className="btn-primary">
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="section border-t border-white/10 bg-ink-900">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="At A Glance" title="Recommended choices" />
          </div>
          <div data-rows className="overflow-hidden rounded-xl border border-white/10 lg:col-span-8">
            <table className="w-full text-left text-sm sm:text-base">
              <tbody className="divide-y divide-white/10">
                {g.spec.map((s) => (
                  <tr key={s.label} className="bg-ink-800/60">
                    <th scope="row" className="w-1/3 px-5 py-4 align-top font-semibold text-brand-400 sm:px-7 sm:py-5">{s.label}</th>
                    <td className="px-5 py-4 text-silver-200 sm:px-7 sm:py-5">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container space-y-20">
          {g.sections.map((s) => (
            <article key={s.title} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 data-split className="h-display text-3xl text-white md:text-4xl">{s.title}</h2>
                <div aria-hidden data-stitch className="stitch-line mt-6 h-[2px] w-40" />
              </div>
              <div className="space-y-5 text-lg leading-relaxed text-silver-200 lg:col-span-7">
                {s.text.map((t) => (
                  <p key={t} data-fill>{t}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section border-t border-white/10 bg-ink-900">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="For Your Quote" title="What to send us" />
            <div className="mt-8">
              <CheckList items={g.checklist} cols={1} />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Patch Types" title="Made as" />
            <ul className="mt-8 grid gap-3">
              {g.products.map((k) => {
                const p = getProduct(k);
                return (
                  <li key={k}>
                    <Link href={`/${p.slug}/`} className="group card flex items-center justify-between gap-4 p-5 transition-colors duration-300 hover:border-brand/60">
                      <span>
                        <span className="block font-semibold text-white">{p.h1}</span>
                        <span className="mt-1 block text-sm text-silver-300">{p.cardText}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-brand-400 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Common questions" />
          </div>
          <div className="lg:col-span-8">
            <Faq items={g.faqs} />
          </div>
        </div>
      </section>

      <GuideLinks exclude={g.slug} />
      <CtaBanner primary={{ label: "Get a Quote", href: quote }} />
    </>
  );
}
