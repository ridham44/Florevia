"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { ProductCard } from "./product-card";
import { categories, products, type CategorySlug } from "@/lib/data";
import { BLOOM } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Filter = CategorySlug | "all";

export function CollectionsBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const [query, setQuery] = useState("");

  const param = params.get("category");
  const active: Filter = categories.some((c) => c.slug === param) ? (param as CategorySlug) : "all";

  const setFilter = (f: Filter) => {
    const next = new URLSearchParams(params.toString());
    if (f === "all") next.delete("category");
    else next.set("category", f);
    startTransition(() => router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false }));
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (active === "all" || p.category === active) &&
        (!q || `${p.name} ${p.description} ${p.details.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [active, query]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    products.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return m;
  }, []);

  const activeCategory = categories.find((c) => c.slug === active);

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-12">
      {/* filter bar */}
      <div className="z-30 -mx-6 mb-10 bg-ivory/90 px-6 py-4 backdrop-blur-xl md:-mx-12 md:px-12 lg:sticky lg:top-24 lg:mb-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <LayoutGroup id="collection-filters">
            <div
              role="tablist"
              aria-label="Filter collections"
              className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 lg:mx-0 lg:flex-wrap lg:px-0"
            >
              {[{ slug: "all" as const, short: "All designs" }, ...categories].map((c) => {
                const selected = active === c.slug;
                const count = c.slug === "all" ? products.length : counts.get(c.slug) ?? 0;
                return (
                  <button
                    key={c.slug}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(c.slug)}
                    className={cn(
                      "relative shrink-0 rounded-full px-4 py-2.5 text-[0.8rem] font-medium transition-colors duration-300",
                      selected ? "text-ivory" : "text-ink-soft hover:text-wine-900",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-wine-900"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">
                      {c.short}
                      <sup className={cn("ml-1 text-[0.6rem]", selected ? "text-champagne-300" : "text-champagne-500")}>
                        {count}
                      </sup>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <label className="relative block lg:w-72">
            <span className="sr-only">Search designs</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roses, garlands, orchids…"
              className="h-11 w-full rounded-full border border-wine-900/15 bg-white/60 pl-11 pr-10 text-sm outline-none transition-colors placeholder:text-ink-soft/60 focus:border-wine-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-blush-100"
              >
                <X className="size-3.5" />
              </button>
            )}
          </label>
        </div>
      </div>

      {/* category lead */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease: BLOOM }}
          className="mb-10 flex items-baseline justify-between gap-6 border-b border-wine-900/10 pb-6 md:mb-12"
        >
          <h2 className="font-serif text-4xl text-wine-900 md:text-5xl">
            {activeCategory ? activeCategory.name : <>All <em className="text-orchid">designs</em></>}
          </h2>
          <p className="shrink-0 text-sm text-ink-soft" aria-live="polite">
            {visible.length} design{visible.length === 1 ? "" : "s"}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* grid */}
      <motion.ul layout className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
              transition={{ duration: 0.8, ease: BLOOM, delay: Math.min(i, 8) * 0.05 }}
              className={cn(i % 3 === 1 && "lg:translate-y-14")}
            >
              <ProductCard product={p} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-serif text-3xl text-wine-900">Nothing blooming here — yet.</p>
          <p className="mt-3 text-ink-soft">
            We source custom stems all the time. Tell us what you need and we&apos;ll find it.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-6 text-sm font-semibold text-wine-500 underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

export function CollectionsSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-8 px-6 pt-24 sm:grid-cols-2 md:px-12 lg:grid-cols-3" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="aspect-[4/5] animate-pulse rounded-[1.75rem] bg-linen" />
      ))}
    </div>
  );
}
