import Image from "next/image";
import { Check } from "lucide-react";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { LinkButton } from "@/components/ui/button";
import type { Occasion } from "@/lib/data";
import { cn, pad } from "@/lib/utils";

function Copy({ o, index, tone = "dark" }: { o: Occasion; index: number; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <div>
      <Reveal y={14}>
        <p className={cn("eyebrow flex items-center gap-3", light ? "text-champagne-300" : "text-wine-500")}>
          <span className="font-serif text-base italic tracking-normal">{pad(index + 1)}</span>
          <span aria-hidden className="h-px w-8 bg-current opacity-50" />
          {o.kicker}
        </p>
      </Reveal>
      <SplitText
        text={o.name}
        className={cn("mt-5 text-title md:text-[clamp(2.4rem,4vw,3.8rem)]", light ? "text-ivory" : "text-wine-900")}
      />
      <Reveal delay={0.15}>
        <p className={cn("mt-6 max-w-md leading-relaxed", light ? "text-ivory/80" : "text-ink-soft")}>{o.description}</p>
        <ul className="mt-8 space-y-3">
          {o.highlights.map((h) => (
            <li key={h} className={cn("flex items-center gap-3 text-sm", light ? "text-ivory" : "text-wine-900")}>
              <span className={cn("grid size-6 place-items-center rounded-full", light ? "bg-ivory/15" : "bg-blush-100")}>
                <Check className="size-3.5" />
              </span>
              {h}
            </li>
          ))}
        </ul>
        <LinkButton
          href={`/contact?event=${encodeURIComponent(o.name)}`}
          variant={light ? "gold" : "outline"}
          className="mt-10"
        >
          Plan this occasion
        </LinkButton>
      </Reveal>
    </div>
  );
}

/**
 * Three editorial layouts, assigned so consecutive chapters never look alike and the
 * full-bleed treatment lands on the most saturated photographs (mandap, haldi).
 */
const LAYOUTS = ["split", "full", "flip", "split", "full", "flip", "split", "flip"] as const;

export function OccasionChapter({ o, index }: { o: Occasion; index: number }) {
  const layout = LAYOUTS[index % LAYOUTS.length];

  if (layout === "full") {
    // full-bleed photograph with a floating card
    return (
      <section id={o.slug} className="relative scroll-mt-24 overflow-hidden bg-wine-900">
        <div className="absolute inset-0">
          <Parallax speed={18} scale className="absolute inset-[-10%_0]">
            <Image src={o.photo.src} alt={o.photo.alt} fill sizes="100vw" placeholder="blur" className="object-cover" />
          </Parallax>
          <div className="absolute inset-0 bg-linear-to-r from-wine-900/90 via-wine-900/55 to-wine-900/10" />
        </div>
        <div className="relative mx-auto grid min-h-[95svh] max-w-[1440px] items-center gap-12 px-6 py-24 md:px-12 lg:grid-cols-2">
          <Copy o={o} index={index} tone="light" />
          <Reveal delay={0.25} className="hidden justify-self-end lg:block">
            <div className="rotate-3 rounded-[1.5rem] bg-ivory p-3 shadow-2xl">
              <div className="relative h-[22rem] w-[17rem] overflow-hidden rounded-[1rem]">
                <Image src={o.detail.src} alt={o.detail.alt} fill sizes="272px" placeholder="blur" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  const flip = layout === "flip";
  return (
    <section
      id={o.slug}
      className={cn("relative scroll-mt-24 px-6 py-24 md:px-12 md:py-36", flip ? "bg-cream" : "bg-ivory")}
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className={cn("relative lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
          <ImageReveal
            photo={o.photo}
            from={flip ? "right" : "left"}
            sizes="(max-width: 1024px) 92vw, 56vw"
            className={cn("w-full rounded-[2rem]", flip ? "aspect-[4/5] lg:aspect-[5/6]" : "aspect-[4/3]")}
          />
          <Parallax
            speed={-26}
            className={cn("absolute -bottom-10 w-[38%] max-w-64", flip ? "-left-4 lg:-left-16" : "-right-4 lg:-right-14")}
          >
            <div className="arch overflow-hidden border-[6px] border-ivory shadow-xl">
              <div className="relative aspect-[3/4]">
                <Image src={o.detail.src} alt={o.detail.alt} fill sizes="256px" placeholder="blur" className="object-cover" />
              </div>
            </div>
          </Parallax>
        </div>
        <div className={cn("lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")}>
          <Copy o={o} index={index} />
        </div>
      </div>
    </section>
  );
}
