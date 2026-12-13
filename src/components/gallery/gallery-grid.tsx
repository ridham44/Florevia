"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Expand } from "lucide-react";
import { Lightbox } from "./lightbox";
import { gallery, galleryFilters, type GalleryFilter } from "@/lib/data";
import { BLOOM } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Repeating rhythm of frame shapes keeps the masonry feeling composed rather than random. */
const shapes = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[4/3]", "aspect-[2/3]", "aspect-[5/4]"];

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All" ? gallery : gallery.filter((g) => g.tags.includes(filter as Exclude<GalleryFilter, "All">))),
    [filter],
  );

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <LayoutGroup id="gallery-filters">
          <div role="tablist" aria-label="Filter gallery" className="no-scrollbar -mx-6 mb-14 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:justify-center md:px-0">
            {galleryFilters.map((f) => {
              const selected = f === filter;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors duration-300",
                    selected ? "border-transparent text-ivory" : "border-wine-900/15 text-ink-soft hover:border-wine-900/40 hover:text-wine-900",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="gallery-pill"
                      className="absolute inset-0 rounded-full bg-wine-900"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <AnimatePresence mode="wait">
          <motion.ul
            key={filter}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5"
          >
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 50, clipPath: "inset(12% 0% 0% 0%)" },
                  show: { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1, ease: BLOOM } },
                }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden rounded-[1.5rem] text-left"
                  aria-label={`Open ${item.title} in ${item.place}`}
                >
                  <div className={cn("relative w-full", shapes[i % shapes.length])}>
                    <Image
                      src={item.photo.src}
                      alt={item.photo.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[1.4s] ease-bloom group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-wine-900/75 via-wine-900/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <div className="absolute inset-x-5 bottom-5 flex translate-y-3 items-end justify-between text-ivory opacity-0 transition-all duration-500 ease-bloom group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <div>
                      <p className="font-serif text-2xl">{item.title}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-ivory/70">{item.place}</p>
                    </div>
                    <span className="grid size-10 place-items-center rounded-full bg-ivory text-wine-900">
                      <Expand className="size-4" />
                    </span>
                  </div>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
