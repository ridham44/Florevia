"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { SplitText } from "@/components/motion/split-text";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Petals } from "@/components/motion/petals";
import { LinkButton } from "@/components/ui/button";
import { Sparkle } from "@/components/ui/ornament";
import { photos } from "@/lib/images";
import { BLOOM, gsap, prefersReducedMotion } from "@/lib/gsap";

const intro = { duration: 1.1, ease: BLOOM };

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Scroll: composition drifts apart gently as the hero leaves.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      tl.to("[data-hero-main]", { yPercent: 10, ease: "none" }, 0)
        .to("[data-hero-circle]", { yPercent: -35, ease: "none" }, 0)
        .to("[data-hero-card]", { yPercent: -60, ease: "none" }, 0)
        .to("[data-hero-copy]", { yPercent: 18, opacity: 0.2, ease: "none" }, 0);

      // Pointer: layers respond at different depths (desktop only).
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (min-width: 1024px)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]");
        const setters = layers.map((l) => ({
          x: gsap.quickTo(l, "x", { duration: 1.4, ease: "power3.out" }),
          y: gsap.quickTo(l, "y", { duration: 1.4, ease: "power3.out" }),
          d: Number(l.dataset.depth),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          setters.forEach((s) => {
            s.x(nx * s.d);
            s.y(ny * s.d);
          });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="grain relative isolate overflow-hidden bg-[radial-gradient(120%_80%_at_85%_10%,var(--color-blush-100)_0%,transparent_55%),radial-gradient(80%_60%_at_0%_100%,var(--color-champagne-100)_0%,transparent_60%)]"
    >
      <Petals className="z-20" />

      <div className="mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pb-16 pt-32 md:px-12 lg:grid-cols-12 lg:gap-6 lg:pb-12 lg:pt-36">
        {/* copy */}
        <div data-hero-copy className="relative z-10 lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...intro, delay: 0.5 }}
            className="eyebrow mb-8 flex items-center gap-3 text-wine-500"
          >
            <Sparkle className="size-3 text-champagne-500" />
            Artificial florals for weddings &amp; events
          </motion.p>

          <SplitText
            as="h1"
            immediate
            delay={0.6}
            stagger={0.07}
            text="Flowers That Make Every Celebration Unforgettable."
            accent={["Unforgettable."]}
            className="max-w-[12ch] text-display text-wine-900"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...intro, delay: 1.3 }}
            className="mt-8 max-w-md text-base leading-relaxed text-ink-soft md:text-lg"
          >
            Beautiful artificial floral arrangements and decorative collections crafted for weddings, celebrations
            and extraordinary moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...intro, delay: 1.45 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="/collections" size="lg">
              Explore Collections
            </LinkButton>
            <LinkButton href="/contact" size="lg" variant="outline">
              Plan Your Decoration
            </LinkButton>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...intro, delay: 1.7 }}
            className="mt-14 hidden max-w-lg grid-cols-3 gap-6 border-t border-wine-900/10 pt-6 sm:grid"
          >
            {[
              ["50 – 50k", "stems per order"],
              ["Pan-India", "delivery"],
              ["Reusable", "for years"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-serif text-2xl text-wine-900">{k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-soft">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* layered composition */}
        <div className="relative mx-auto h-[68svh] min-h-[460px] w-full max-w-[520px] lg:col-span-5 lg:h-[78svh] lg:max-w-none">
          {/* thin champagne halo */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: BLOOM, delay: 0.4 }}
            className="absolute -inset-6 -z-10 rounded-[999px_999px_2rem_2rem] border border-champagne-300/60"
          />

          <div data-depth="14" className="absolute inset-x-[8%] inset-y-0 lg:inset-x-[10%]">
            <div data-hero-main className="h-full w-full">
              <ImageReveal
                immediate
                preload
                photo={photos.aisleFloral}
                sizes="(max-width: 1024px) 90vw, 40vw"
                delay={0.35}
                className="arch h-full w-full shadow-[0_40px_80px_-40px_rgba(46,13,38,0.55)]"
                imgClassName="object-[50%_40%]"
              />
            </div>
          </div>

          <div data-depth="-26" className="absolute -left-2 bottom-[8%] w-[38%] sm:-left-6 lg:-left-[12%]">
            <motion.div
              data-hero-circle
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: BLOOM, delay: 1.1 }}
              className="relative aspect-square overflow-hidden rounded-full border-[6px] border-ivory shadow-2xl"
            >
              <Image src={photos.peonyPink.src} alt={photos.peonyPink.alt} fill sizes="220px" placeholder="blur" className="object-cover" />
            </motion.div>
          </div>

          <div data-depth="32" className="absolute -right-1 top-[10%] w-[34%] lg:-right-[6%]">
            <motion.figure
              data-hero-card
              initial={{ opacity: 0, y: 40, rotate: 8 }}
              animate={{ opacity: 1, y: 0, rotate: 4 }}
              transition={{ duration: 1.4, ease: BLOOM, delay: 1.3 }}
              className="rounded-2xl bg-ivory p-2 pb-3 shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image src={photos.ringsRoses.src} alt={photos.ringsRoses.alt} fill sizes="200px" placeholder="blur" className="object-cover" />
              </div>
              <figcaption className="mt-2 px-1 font-serif text-sm italic text-wine-700 md:text-base">Real-touch roses</figcaption>
            </motion.figure>
          </div>

          {/* rotating seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: BLOOM, delay: 1.6 }}
            className="absolute -bottom-4 right-[4%] grid size-28 place-items-center rounded-full bg-wine-900 text-ivory shadow-xl md:size-32"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden>
              <defs>
                <path id="seal" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-champagne-300 text-[9.5px] uppercase tracking-[0.28em]">
                <textPath href="#seal">Every celebration in bloom • Florévia •</textPath>
              </text>
            </svg>
            <Sparkle className="size-5 text-blush-200" />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#story"
        aria-label="Scroll to discover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-ink-soft lg:flex"
      >
        Scroll
        <span className="grid size-9 place-items-center rounded-full border border-wine-900/15">
          <ArrowDown className="size-3.5 animate-bounce [animation-duration:2.4s]" />
        </span>
      </motion.a>
    </section>
  );
}
