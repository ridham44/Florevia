import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { CollectionsBrowser, CollectionsSkeleton } from "@/components/collections/collections-browser";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { Marquee } from "@/components/home/marquee";
import { EnquiryCta } from "@/components/home/enquiry-cta";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Artificial roses, orchids, marigolds, jasmine, wedding garlands, bouquets, hanging decorations, floral backdrops and custom arrangements — supplied in bulk across India.",
};

const strip = [photos.roseMacro, photos.orchidBlush, photos.marigoldStrands, photos.peonyPink, photos.jasmineString];

export default function CollectionsPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-ivory px-6 pb-20 pt-36 md:px-12 md:pb-28 md:pt-48">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal y={14}>
                <p className="eyebrow mb-6 text-wine-500">The Florévia catalogue</p>
              </Reveal>
              <SplitText
                as="h1"
                immediate
                delay={0.3}
                text="Collections, cultivated to last."
                accent={["cultivated"]}
                className="max-w-[13ch] text-display text-wine-900"
              />
            </div>
            <Reveal delay={0.5} className="lg:col-span-4">
              <p className="max-w-sm text-ink-soft md:text-lg">
                Every design is available in bulk and most in custom colours. Add pieces to your enquiry and we&apos;ll
                quote them together.
              </p>
            </Reveal>
          </div>

          {/* staggered stem strip */}
          <div className="no-scrollbar -mx-6 mt-12 flex gap-3 overflow-x-auto px-6 md:mx-0 md:mt-16 md:grid md:grid-cols-5 md:gap-5 md:overflow-visible md:px-0">
            {strip.map((p, i) => (
              <Reveal
                key={p.alt}
                delay={0.5 + i * 0.08}
                y={60}
                className={`w-[38vw] shrink-0 md:w-auto ${i % 2 ? "mt-8 md:mt-16" : ""}`}
              >
                <div className="arch relative aspect-[2/3] overflow-hidden">
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 38vw, 20vw" placeholder="blur" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-32">
        <Suspense fallback={<CollectionsSkeleton />}>
          <CollectionsBrowser />
        </Suspense>
      </section>

      <Marquee tone="blush" />
      <EnquiryCta />
    </>
  );
}
