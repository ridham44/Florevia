import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OccasionChapter } from "@/components/decor/occasion-chapter";
import { Process } from "@/components/decor/process";
import { EnquiryCta } from "@/components/home/enquiry-cta";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { Sparkle } from "@/components/ui/ornament";
import { occasions } from "@/lib/data";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Wedding & Event Decoration",
  description:
    "Artificial floral décor for wedding ceremonies, mandaps, engagements, reception stages, haldi & mehendi, birthdays, corporate events and home celebrations.",
};

export default function DecorPage() {
  return (
    <>
      {/* hero */}
      <section className="relative min-h-[100svh] overflow-hidden bg-wine-900 text-ivory">
        <Parallax speed={20} scale className="absolute inset-[-8%_0]">
          <Image
            src={photos.barnReception.src}
            alt={photos.barnReception.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            placeholder="blur"
            className="object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-linear-to-t from-wine-900 via-wine-900/40 to-wine-900/30" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-40 md:px-12 md:pb-24">
          <Reveal y={14}>
            <p className="eyebrow mb-6 flex items-center gap-3 text-champagne-300">
              <Sparkle className="size-3" /> Weddings &amp; events
            </p>
          </Reveal>
          <SplitText
            as="h1"
            immediate
            delay={0.35}
            text="Décor that turns venues into memories."
            accent={["memories."]}
            className="max-w-[14ch] text-display text-ivory [&_.text-champagne-500]:text-champagne-300"
          />
          <Reveal delay={0.7}>
            <nav aria-label="Occasions" className="mt-12 flex flex-wrap gap-2">
              {occasions.map((o) => (
                <Link
                  key={o.slug}
                  href={`#${o.slug}`}
                  className="rounded-full border border-ivory/25 px-4 py-2 text-xs font-medium tracking-wide text-ivory/90 backdrop-blur-sm transition-colors hover:bg-ivory hover:text-wine-900"
                >
                  {o.name}
                </Link>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* lead */}
      <section className="bg-ivory px-6 py-24 md:px-12 md:py-32">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-snug text-wine-900">
            Artificial florals, styled with the eye of a wedding designer — so your décor looks{" "}
            <em className="text-orchid">just-picked</em> in the summer sun, under stage lights and in every photograph,
            and can be used again.
          </p>
        </Reveal>
      </section>

      {occasions.map((o, i) => (
        <OccasionChapter key={o.slug} o={o} index={i} />
      ))}

      <Process />
      <EnquiryCta />
    </>
  );
}
