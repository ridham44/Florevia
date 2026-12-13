import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { Marquee } from "@/components/home/marquee";
import { LinkButton } from "@/components/ui/button";
import { gallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Weddings, mandaps, stage decoration, floral arrangements, parties and custom designs dressed with Florévia artificial florals.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="grain relative bg-ivory px-6 pb-16 pt-36 md:px-12 md:pb-20 md:pt-48">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center text-center">
          <Reveal y={14}>
            <p className="eyebrow text-wine-500">The gallery · {gallery.length} stories</p>
          </Reveal>
          <SplitText
            as="h1"
            immediate
            delay={0.3}
            text="Every frame, in bloom."
            accent={["in", "bloom."]}
            className="mt-6 max-w-[12ch] text-display text-wine-900"
          />
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-lg text-ink-soft md:text-lg">
              A look at the aisles, mandaps, stages and tables we&apos;ve dressed. Tap any photograph to view it full
              screen.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory pb-28">
        <GalleryGrid />
      </section>

      <Marquee />

      <section className="bg-ivory px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="mx-auto max-w-2xl font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight text-wine-900">
            Seen something you love? We can recreate it in <em className="text-orchid">your</em> colours.
          </p>
          <LinkButton href="/contact" size="lg" className="mt-10">
            Recreate a look
          </LinkButton>
        </Reveal>
      </section>
    </>
  );
}
