import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion";
import { SocialGlyph, WhatsAppIcon, socialProfiles } from "./SocialIcons";
import { site, whatsappLink } from "@/lib/site";

/** "Connect With Us": one card per official profile, plus WhatsApp. */
export default function ConnectSection() {
  const cards = [
    ...socialProfiles().map((s) => ({ key: s.key, label: s.label, handle: s.handle, url: s.url, icon: <SocialGlyph name={s.key} className="h-6 w-6" /> })),
    { key: "whatsapp", label: "WhatsApp", handle: site.whatsappDisplay, url: whatsappLink(), icon: <WhatsAppIcon className="h-6 w-6" /> },
  ];
  return (
    <section id="connect" className="section scroll-mt-20 border-t border-white/10">
      <div className="container">
        <SectionHeading eyebrow="Follow Us" title="Connect with us" text="See new patch work on our official profiles, or message us directly on WhatsApp." center />
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <StaggerItem key={c.key} className="h-full">
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group card flex h-full items-center gap-4 p-5 transition-colors duration-300 hover:border-brand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand/10 text-brand-400 ring-1 ring-brand/30 transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                  {c.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white">{c.label}</span>
                  <span className="block truncate text-sm text-silver-300">{c.handle}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-silver-500 transition group-hover:text-brand-400" aria-hidden />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
