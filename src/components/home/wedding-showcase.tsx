"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { LinkButton } from "@/components/ui/button";
import { Sparkle } from "@/components/ui/ornament";
import { photos } from "@/lib/images";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const notes = [
  { title: "Canopy florals", body: "Ivory rose & orchid canopies built to your mandap's size." },
  { title: "Jasmine curtains", body: "Floor-length mogra strings that sway, never wilt." },
  { title: "Pillar wraps", body: "Gold-accented rose columns for the pheras." },
];

/** Full-bleed mandap: the frame opens from an inset card to edge-to-edge as you scroll in. */
export function WeddingShowcase() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-frame]",
        { clipPath: "inset(10% 6% 10% 6% round 2.5rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0rem)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 85%", end: "top 10%", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-frame-img]",
        { yPercent: -8, scale: 1.2 },
        {
          yPercent: 8,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative bg-ivory">
      <div data-frame className="relative min-h-[110svh] overflow-hidden bg-wine-900">
        <div data-frame-img className="absolute inset-0">
          <Image src={photos.mandapGold.src} alt={photos.mandapGold.alt} fill sizes="100vw" placeholder="blur" quality={80} className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-wine-900/70 via-wine-900/30 to-wine-900/85" />

        <div className="relative mx-auto flex min-h-[110svh] max-w-[1440px] flex-col justify-between px-6 py-24 md:px-12 md:py-32">
          <div className="max-w-4xl">
            <Reveal y={14}>
              <p className="eyebrow mb-6 flex items-center gap-3 text-champagne-300">
                <Sparkle className="size-3" /> Wedding & mandap décor
              </p>
            </Reveal>
            <SplitText
              text="The mandap, reimagined in everlasting bloom."
              accent={["everlasting", "bloom."]}
              className="text-headline text-ivory [&_.text-champagne-500]:text-champagne-300"
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-lg text-base leading-relaxed text-ivory/80 md:text-lg">
                Traditional or contemporary, intimate or grand — we design and supply every floral element of your
                ceremony, ready to install and beautiful from the first ritual to the last photograph.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/decor" variant="gold" size="lg">
                Wedding & event décor
              </LinkButton>
              <LinkButton href="/gallery" variant="light" size="lg">
                See real setups
              </LinkButton>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {notes.map((n, i) => (
              <Reveal key={n.title} delay={0.1 * i}>
                <div className="h-full rounded-3xl border border-ivory/15 bg-ivory/10 p-6 text-ivory backdrop-blur-md transition-colors duration-500 hover:bg-ivory/15">
                  <p className="text-xs font-semibold tracking-[0.25em] text-champagne-300">0{i + 1}</p>
                  <h3 className="mt-3 font-serif text-2xl">{n.title}</h3>
                  <p className="mt-2 text-sm text-ivory/75">{n.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
