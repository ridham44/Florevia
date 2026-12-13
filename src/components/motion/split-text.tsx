"use client";

import { Fragment, type ElementType } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BLOOM } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Words to render in italic champagne accent, e.g. ["Unforgettable."] */
  accent?: string[];
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of on scroll (used in heroes). */
  immediate?: boolean;
};

/**
 * Editorial headline reveal: every word rises out of its own mask.
 * The full sentence is exposed to assistive tech once via aria-label.
 */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  accent = [],
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const animate = { y: "0%", rotate: 0, opacity: 1 };

  return (
    <Tag className={cn("text-balance", className)} aria-label={text}>
      {words.map((word, i) => {
        const isAccent = accent.includes(word);
        return (
          <Fragment key={`${word}-${i}`}>
            <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span
                className={cn("inline-block will-change-transform", isAccent && "italic text-champagne-500")}
                initial={reduce ? { opacity: 0 } : { y: "105%", rotate: 4, opacity: 0 }}
                {...(immediate
                  ? { animate }
                  : { whileInView: animate, viewport: { once: true, margin: "0px 0px -8% 0px" } })}
                transition={{ duration: 1.25, ease: BLOOM, delay: delay + i * stagger }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </Tag>
  );
}
