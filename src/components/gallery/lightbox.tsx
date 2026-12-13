"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLenis } from "@/components/providers/smooth-scroll";
import type { GalleryItem } from "@/lib/data";
import { BLOOM } from "@/lib/gsap";
import { pad } from "@/lib/utils";

type Props = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [direction, setDirection] = useState(1);
  const open = index !== null;
  const latest = useRef({ index, items, onClose, onIndex });
  useEffect(() => {
    latest.current = { index, items, onClose, onIndex };
  });

  // Close when this route is hidden by Activity.
  useLayoutEffect(() => () => latest.current.onClose(), []);

  const step = (dir: 1 | -1) => {
    const { index: i, items: list, onIndex: set } = latest.current;
    if (i === null) return;
    setDirection(dir);
    set((i + dir + list.length) % list.length);
  };

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") latest.current.onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, lenis]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -400) step(1);
    else if (info.offset.x > 80 || info.velocity.x > 400) step(-1);
  };

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title}, image ${index! + 1} of ${items.length}`}
          className="fixed inset-0 z-[80] flex flex-col bg-wine-900/95 text-ivory backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: BLOOM }}
        >
          <div className="flex items-center justify-between px-5 py-5 md:px-10">
            <p className="font-serif text-xl tabular-nums">
              {pad(index! + 1)} <span className="text-ivory/40">/ {pad(items.length)}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="grid size-12 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-wine-900"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={item.id}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ x: `${d * 30}%`, opacity: 0, scale: 0.96 }),
                  center: { x: "0%", opacity: 1, scale: 1 },
                  exit: (d: number) => ({ x: `${d * -30}%`, opacity: 0, scale: 0.96 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: BLOOM }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={onDragEnd}
                className="absolute inset-x-4 inset-y-2 cursor-grab active:cursor-grabbing md:inset-x-28"
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 85vw"
                  quality={80}
                  loading="eager"
                  fetchPriority="high"
                  draggable={false}
                  className="pointer-events-none select-none object-contain"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 hidden size-14 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-wine-900/40 transition-colors hover:bg-ivory hover:text-wine-900 md:grid"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 hidden size-14 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-wine-900/40 transition-colors hover:bg-ivory hover:text-wine-900 md:grid"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="flex items-end justify-between gap-6 px-5 py-6 md:px-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease: BLOOM }}
              >
                <p className="font-serif text-3xl">{item.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-ivory/60">
                  {item.place} · {item.tags.join(" · ")}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="flex gap-2 md:hidden">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="grid size-12 place-items-center rounded-full border border-ivory/20">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="grid size-12 place-items-center rounded-full border border-ivory/20">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
