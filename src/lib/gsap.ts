"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });
}

/** Shared motion language — used by Framer Motion and mirrored in CSS (--ease-bloom). */
export const BLOOM = [0.22, 1, 0.36, 1] as const;
export const SILK = [0.65, 0, 0.35, 1] as const;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
