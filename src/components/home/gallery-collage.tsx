import Image from "next/image";
import { Parallax } from "@/components/motion/parallax";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { LinkButton } from "@/components/ui/button";
import { Ornament } from "@/components/ui/ornament";
import { photos, type Photo } from "@/lib/images";
import { cn } from "@/lib/utils";

function Frame({ photo, className, speed, sizes }: { photo: Photo; className: string; speed: number; sizes: string }) {
  return (
    <div className={cn("absolute", className)}>
      <Parallax speed={speed} className="h-full w-full">
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-30px_rgba(46,13,38,0.5)]">
          <Image src={photo.src} alt={photo.alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
        </div>
      </Parallax>
    </div>
  );
}

/** Floating collage: photographs scattered around the headline, each drifting at its own depth. */
export function GalleryCollage() {
  return (
    <section className="grain relative overflow-hidden bg-cream">
      {/* desktop collage */}
      <div className="relative mx-auto hidden h-[150svh] max-w-[1440px] md:block">
        <Frame photo={photos.coupleConfetti} speed={-30} sizes="20vw" className="left-[3%] top-[3%] h-[38%] w-[20%]" />
        <Frame photo={photos.jasmineString} speed={16} sizes="11vw" className="left-[29%] top-[5%] h-[18%] w-[11%]" />
        <Frame photo={photos.mehendiHands} speed={-12} sizes="18vw" className="right-[26%] top-[9%] h-[14%] w-[18%]" />
        <Frame photo={photos.receptionTable} speed={20} sizes="17vw" className="right-[4%] top-[4%] h-[32%] w-[17%]" />
        <Frame photo={photos.bouquetMoody} speed={34} sizes="19vw" className="bottom-[4%] left-[9%] h-[32%] w-[19%]" />
        <Frame photo={photos.couplePoolside} speed={-22} sizes="24vw" className="bottom-[7%] right-[6%] h-[24%] w-[24%]" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <Ornament className="mb-8" />
          <SplitText
            text="Moments, in full bloom."
            accent={["full", "bloom."]}
            className="max-w-[10ch] text-display text-wine-900"
          />
          <Reveal delay={0.2} className="mt-10">
            <LinkButton href="/gallery" size="lg">
              Enter the gallery
            </LinkButton>
          </Reveal>
        </div>
      </div>

      {/* mobile: stacked mosaic */}
      <div className="px-6 py-24 md:hidden">
        <Ornament className="mb-8" />
        <SplitText text="Moments, in full bloom." accent={["full", "bloom."]} className="text-center text-headline text-wine-900" />
        <div className="mt-12 grid grid-cols-2 gap-3">
          {[photos.coupleConfetti, photos.mehendiHands, photos.bouquetMoody, photos.receptionTable].map((p, i) => (
            <Reveal key={p.alt} delay={i * 0.08} className={i === 0 ? "row-span-2" : ""}>
              <div className={cn("relative overflow-hidden rounded-2xl", i === 0 ? "h-full min-h-72" : "aspect-square")}>
                <Image src={p.src} alt={p.alt} fill sizes="50vw" placeholder="blur" className="object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <LinkButton href="/gallery">Enter the gallery</LinkButton>
        </div>
      </div>
    </section>
  );
}
