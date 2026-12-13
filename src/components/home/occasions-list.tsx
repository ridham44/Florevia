"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { occasions } from "@/lib/data";
import { BLOOM } from "@/lib/gsap";
import { pad } from "@/lib/utils";

/** Typographic index of occasions. On desktop a photograph follows the cursor over each row. */
export function OccasionsList() {
  const [hovered, setHovered] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section className="relative bg-ivory px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="Occasions we serve" title="For every ritual, every revelry." accent={["every", "revelry."]} />
          <Reveal className="lg:justify-self-end">
            <p className="max-w-sm text-ink-soft">
              Eight kinds of celebrations, one obsession with detail. Choose an occasion to see how we dress it.
            </p>
          </Reveal>
        </div>

        <div ref={box} className="relative" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          <ul className="border-b border-wine-900/10">
            {occasions.map((o, i) => (
              <li key={o.slug} className="border-t border-wine-900/10">
                <Reveal y={20}>
                  <Link
                    href={`/decor#${o.slug}`}
                    onPointerEnter={() => setHovered(i)}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 md:gap-10 md:py-8"
                  >
                    <span className="w-8 text-xs font-semibold text-champagne-500">{pad(i + 1)}</span>
                    <span className="flex items-center gap-4">
                      <span className="relative size-14 shrink-0 overflow-hidden rounded-full md:hidden">
                        <Image src={o.photo.src} alt="" fill sizes="56px" className="object-cover" />
                      </span>
                      <span className="font-serif text-[1.9rem] leading-none text-wine-900 transition-[translate,color] duration-700 ease-bloom group-hover:translate-x-3 group-hover:italic group-hover:text-orchid sm:text-5xl lg:text-7xl">
                        {o.name}
                      </span>
                    </span>
                    <span className="flex items-center gap-6">
                      <span className="hidden text-sm text-ink-soft lg:block">{o.kicker}</span>
                      <span className="grid size-11 place-items-center rounded-full border border-wine-900/15 text-wine-900 transition-all duration-500 ease-bloom group-hover:rotate-45 group-hover:border-wine-900 group-hover:bg-wine-900 group-hover:text-ivory">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* cursor-following photograph (fine pointers only) */}
          <motion.div
            aria-hidden
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(pointer:fine)]:lg:block"
          >
            <AnimatePresence>
              {hovered !== null && (
                <motion.div
                  key="frame"
                  initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.5, ease: BLOOM }}
                  className="arch relative -ml-[8.5rem] -mt-[11rem] h-[22rem] w-[17rem] overflow-hidden shadow-2xl"
                >
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={hovered}
                      className="absolute inset-0"
                      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                      transition={{ duration: 0.7, ease: BLOOM }}
                    >
                      <Image src={occasions[hovered].photo.src} alt="" fill sizes="272px" loading="eager" className="object-cover" />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
