"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked drift. `speed` is the travel in percent of the element's own height
 * (positive = moves up slower than the page, giving depth). Wrap images that are
 * slightly oversized (e.g. `scale-110` or `h-[115%]`) so no edges show.
 */
export function Parallax({
  children,
  speed = 12,
  className,
  scale = false,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  scale?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        el,
        { yPercent: -speed / 2, scale: scale ? 1.12 : 1 },
        {
          yPercent: speed / 2,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [speed, scale]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
