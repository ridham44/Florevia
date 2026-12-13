"use client";

import { motion, useReducedMotion } from "motion/react";
import { SILK } from "@/lib/gsap";

/**
 * Page transition: a blush curtain sweeps up and away while the new page settles in.
 * template.tsx re-mounts on every navigation, so this plays on each route change.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] bg-blush-100"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease: SILK, delay: 0.05 }}
        >
          <div className="grid h-full place-items-center">
            <motion.span
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="font-serif text-3xl italic text-wine-500"
            >
              Florévia
            </motion.span>
          </div>
        </motion.div>
      )}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        {children}
      </motion.div>
    </>
  );
}
