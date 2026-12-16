"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/button";
import { categories, products } from "@/lib/data";
import { photos, type Photo } from "@/lib/images";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { pad } from "@/lib/utils";

const featured: { slug: (typeof categories)[number]["slug"]; photo: Photo; note: string }[] = [
  { slug: "roses", photo: photos.roseDark, note: "Velvet, real-touch & rose walls" },
  { slug: "garlands", photo: photos.jasmineMarket, note: "Varmala, toran & jaimala" },
  { slug: "orchids", photo: photos.orchidWhite, note: "Phalaenopsis sprays & cascades" },
  { slug: "marigolds", photo: photos.marigoldTexture, note: "Genda heads, ladis & drops" },
  { slug: "bouquets", photo: photos.bouquetWrapped, note: "Bridal, gifting & tablescape" },
  { slug: "backdrops", photo: photos.gazeboFloral, note: "Flower walls & pavilion fronts" },
];

/** Desktop: the section pins and the collection track glides sideways. Mobile: native swipe with snap. */
export function FeaturedCollections() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    const tr = track.current;
    if (!el || !tr || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const distance = () => tr.scrollWidth - window.innerWidth;
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // inner images counter-drift for depth
      gsap.utils.toArray<HTMLElement>("[data-card-img]").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden bg-cream lg:h-svh">
      {/* mobile & tablet: heading sits above the swipe track */}
      <div className="flex flex-col gap-8 px-6 pt-24 md:px-12 lg:hidden">
        <SectionHeading
          eyebrow="Featured collections"
          title="A garden that never fades."
          accent={["never", "fades."]}
          intro="Ten curated collections of artificial florals — from single real-touch stems to full mandap installations, supplied in any quantity."
        />
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink-soft">
          Swipe to explore <ArrowRight className="size-3.5" />
        </p>
      </div>
      <div
        ref={track}
        className="no-scrollbar flex h-full snap-x snap-mandatory scroll-px-6 items-center gap-4 overflow-x-auto px-6 pb-20 pt-10 md:scroll-px-12 md:gap-8 md:px-12 lg:snap-none lg:overflow-visible lg:py-0"
      >
        <div className="hidden w-[34vw] shrink-0 flex-col justify-center gap-10 pr-10 lg:flex">
          <SectionHeading
            eyebrow="Featured collections"
            title="A garden that never fades."
            accent={["never", "fades."]}
            intro="Ten curated collections of artificial florals — from single real-touch stems to full mandap installations, supplied in any quantity."
          />
          <LinkButton href="/collections" variant="outline" className="w-fit">
            View all collections
          </LinkButton>
        </div>

        {featured.map((f, i) => {
          const cat = categories.find((c) => c.slug === f.slug)!;
          const count = products.filter((p) => p.category === f.slug).length;
          return (
            <Link
              key={f.slug}
              href={`/collections?category=${f.slug}`}
              className={`group relative block w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[26vw] ${i % 2 ? "lg:mt-24" : "lg:-mt-16"}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
                <div data-card-img className="absolute inset-[-6%]">
                  <Image
                    src={f.photo.src}
                    alt={f.photo.alt}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 26vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[1.4s] ease-bloom group-hover:scale-[1.06]"
                  />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-wine-900/70 via-wine-900/0 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.2em] text-wine-900 backdrop-blur">
                  {pad(i + 1)}
                </span>
                <span className="absolute right-5 top-5 grid size-11 scale-75 place-items-center rounded-full bg-ivory text-wine-900 opacity-0 transition-all duration-500 ease-bloom group-hover:scale-100 group-hover:opacity-100">
                  <ArrowUpRight className="size-4" />
                </span>
                <div className="absolute inset-x-5 bottom-5 text-ivory">
                  <h3 className="font-serif text-3xl md:text-4xl">{cat.name.replace("Artificial ", "")}</h3>
                  <p className="mt-1 text-sm text-ivory/80">{f.note}</p>
                </div>
              </div>
              <p className="mt-4 flex justify-between text-xs uppercase tracking-[0.2em] text-ink-soft">
                <span>{cat.name}</span>
                <span>
                  {count} design{count === 1 ? "" : "s"}
                </span>
              </p>
            </Link>
          );
        })}
        <div aria-hidden className="w-2 shrink-0 lg:w-[6vw]" />
      </div>
      <div className="flex justify-center px-6 pb-24 lg:hidden">
        <LinkButton href="/collections" variant="outline">
          View all collections
        </LinkButton>
      </div>
    </section>
  );
}
