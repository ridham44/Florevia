import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Sparkle } from "@/components/ui/ornament";
import { categories } from "@/lib/data";
import { navLinks, site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-lilac text-ink">
      {/* soft orchid glow echoing the logo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70rem] -translate-x-1/2 rounded-full bg-orchid/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 pt-20 md:px-12 md:pt-28">
        {/* closing statement */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-plum/10 pb-16 md:flex-row md:items-end">
          <p className="max-w-[14ch] font-serif text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95] text-plum">
            Let&apos;s make your day <em className="text-plum-soft">bloom.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-plum px-8 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-wine-900"
            >
              Plan your décor
              <ArrowUpRight className="size-4 transition-transform duration-500 ease-bloom group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={whatsappLink("Hello Florévia! I'd like to discuss flowers for my event.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-3 rounded-full border border-plum/20 px-7 text-xs font-semibold uppercase tracking-[0.18em] text-plum transition-colors duration-500 hover:border-plum hover:bg-white/60"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>

        {/* link columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="space-y-6">
            <Logo className="h-20 w-fit" />
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">{site.description}</p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Florévia on Instagram"
              className="inline-grid size-11 place-items-center rounded-full border border-plum/15 text-plum transition-colors hover:bg-plum hover:text-ivory"
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>

          <FooterColumn title="Explore">
            {[...navLinks, { href: "/contact", label: "Get a Quote" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Collections">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/collections?category=${c.slug}`} className="link-underline">
                  {c.name.replace("Artificial ", "")}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Visit & Contact">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-plum-soft" /> Studio & warehouse, {site.city}
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex gap-3 link-underline w-fit">
                <Phone className="mt-0.5 size-4 shrink-0 text-plum-soft" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 link-underline w-fit">
                <Mail className="mt-0.5 size-4 shrink-0 text-plum-soft" /> {site.email}
              </a>
            </li>
            <li className="pt-2 text-xs uppercase tracking-[0.2em] text-plum-soft">{site.hours}</li>
          </FooterColumn>
        </div>
      </div>

      {/* signature block */}
      <div className="relative mx-auto max-w-[1440px] px-4 pb-6 md:px-12 md:pb-10">
        <div className="rounded-[1.75rem] bg-[#f6eefa] px-6 py-10 text-center shadow-[inset_0_0_0_1px_rgba(91,31,110,0.06)] md:py-12">
          <p className="font-serif text-4xl font-semibold text-plum md:text-5xl">{site.name}</p>
          <p className="mt-3 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-plum-soft md:text-sm">
            <Sparkle className="size-3" />
            {site.tagline}
            <Sparkle className="size-3" />
          </p>
          <div className="mx-auto my-7 h-px max-w-4xl bg-linear-to-r from-transparent via-plum/25 to-transparent" />
          <p className="text-sm text-ink-soft md:text-base">{site.footerLine}</p>
          <p className="mt-3 text-sm text-plum-soft/90">
            In India by{" "}
            <a
              href={site.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-plum underline decoration-plum/30 underline-offset-4 transition-colors hover:decoration-plum"
            >
              {site.developer.name}
            </a>
          </p>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-2 pb-16 text-xs text-ink-soft/80 sm:flex-row sm:pb-0 sm:pr-24">
          <p>
            © {site.year} {site.name}. All rights reserved.
          </p>
          <Link href="/credits" className="link-underline">
            Photography credits
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-6 text-plum">{title}</p>
      <ul className="space-y-3 text-sm text-ink-soft">{children}</ul>
    </div>
  );
}
