"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/data";
import { BLOOM } from "@/lib/gsap";
import { Sparkle } from "@/components/ui/ornament";
import { cn, pad } from "@/lib/utils";

const DURATION = 8000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = testimonials[index];

  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => go(1), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative overflow-hidden bg-wine-900 px-6 py-28 text-ivory md:px-12 md:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-orchid/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 -left-40 size-[30rem] rounded-full bg-champagne-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <p className="eyebrow flex items-center gap-3 text-champagne-300">
          <Sparkle className="size-3" /> Kind words
        </p>

        <div className="relative mt-10 min-h-[22rem] md:min-h-[20rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
            >
              <blockquote className="font-serif text-[clamp(1.7rem,3.6vw,3.4rem)] leading-[1.15]">
                <span aria-hidden className="mr-2 align-[-0.35em] font-serif text-[1.8em] leading-none text-champagne-300">
                  &ldquo;
                </span>
                {t.quote.split(" ").map((w, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, ease: BLOOM, delay: i * 0.018 }}
                  >
                    {w}&nbsp;
                  </motion.span>
                ))}
              </blockquote>
              <motion.figcaption
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: BLOOM, delay: 0.4 }}
                className="mt-10 flex items-center gap-4"
              >
                <span className="h-px w-10 bg-champagne-300" />
                <span>
                  <span className="block font-serif text-2xl italic">{t.name}</span>
                  <span className="text-xs uppercase tracking-[0.22em] text-ivory/60">{t.role}</span>
                </span>
              </motion.figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-14 flex items-center gap-6">
          <span className="font-serif text-xl tabular-nums text-ivory/70">
            {pad(index + 1)} <span className="text-ivory/30">/ {pad(testimonials.length)}</span>
          </span>
          <div className="flex flex-1 gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ivory/15"
              >
                <span
                  key={`${index}-${paused}`}
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full bg-champagne-300",
                    i < index && "w-full",
                    i > index && "w-0",
                  )}
                  style={
                    i === index
                      ? reduce || paused
                        ? { width: "100%" }
                        : { animation: `grow ${DURATION}ms linear forwards` }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid size-12 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-wine-900"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid size-12 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-wine-900"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes grow{from{width:0}to{width:100%}}`}</style>
    </section>
  );
}
