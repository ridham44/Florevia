"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { reasons, stats } from "@/lib/data";
import { BLOOM } from "@/lib/gsap";
import { cn, pad } from "@/lib/utils";

/** Split screen: the photograph stays pinned while each reason scrolls past and takes the stage. */
export function WhyUs() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative bg-blush-50 px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-2 lg:gap-24">
        {/* sticky visual */}
        <div className="hidden lg:block">
          <div className="sticky top-28 h-[calc(100svh-9rem)]">
            <div className="arch relative h-full overflow-hidden bg-blush-100">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 1.1, ease: BLOOM }}
                >
                  <Image
                    src={reasons[active].photo.src}
                    alt={reasons[active].photo.alt}
                    fill
                    sizes="45vw"
                    loading="eager"
                    placeholder="blur"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
                {reasons.map((r, i) => (
                  <span
                    key={r.title}
                    className={cn(
                      "h-1 rounded-full bg-ivory transition-all duration-700 ease-bloom",
                      i === active ? "w-10" : "w-3 opacity-50",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* reasons */}
        <div>
          <SectionHeading
            eyebrow="Why Florévia"
            title="Beauty that holds its bloom."
            accent={["holds", "its", "bloom."]}
            intro="Planners, decorators and families choose us for one reason: our flowers look as beautiful on the hundredth event as on the first."
          />

          <ol className="mt-16 lg:mt-24">
            {reasons.map((r, i) => (
              <li
                key={r.title}
                ref={(el) => {
                  items.current[i] = el;
                }}
                data-index={i}
                className="border-t border-wine-900/10 py-10 lg:min-h-[48svh] lg:py-14"
              >
                <Reveal>
                  <div className="flex gap-6">
                    <span
                      className={cn(
                        "font-serif text-5xl leading-none transition-colors duration-700 md:text-6xl",
                        i === active ? "text-orchid" : "text-wine-900/20",
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <div>
                      <h3 className="font-serif text-3xl text-wine-900 md:text-4xl">{r.title}</h3>
                      <p className="mt-4 max-w-md leading-relaxed text-ink-soft">{r.body}</p>
                      <div className="arch relative mt-8 aspect-[4/3] max-w-sm overflow-hidden lg:hidden">
                        <Image src={r.photo.src} alt={r.photo.alt} fill sizes="90vw" placeholder="blur" className="object-cover" />
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <dl className="mx-auto mt-20 grid max-w-[1440px] grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-wine-900/10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-blush-50 px-6 py-10 text-center md:py-14">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-serif text-5xl text-wine-900 md:text-7xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </span>
              <span className="mt-3 block text-xs uppercase tracking-[0.2em] text-ink-soft">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
