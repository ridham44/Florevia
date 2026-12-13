"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";
import { Ornament } from "@/components/ui/ornament";
import { photos, type Photo } from "@/lib/images";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type Token = string | { photo: Photo };

const statement: Token[] = [
  "We", "craft", "everlasting", { photo: photos.orchidWhite }, "florals", "for", "the", "moments", "you'll",
  "remember", "forever", "—", "weddings,", "mandaps,", { photo: photos.marigoldStrands }, "receptions", "and",
  "every", "celebration", "in", "between.", "Lush", "as", "fresh", "blooms,", { photo: photos.bouquetPeach },
  "made", "to", "last", "for", "years.",
];

/** A statement that "inks in" word by word as you scroll, with petals of photography set into the line. */
export function Story() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from(el.querySelectorAll("[data-inline-img]"), {
        width: 0,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: { trigger: el, start: "top 75%", end: "center 50%", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="relative bg-ivory px-6 py-28 md:px-12 md:py-44">
      <Ornament className="mb-14" />
      <p
        ref={ref}
        className="mx-auto max-w-6xl text-center font-serif text-[clamp(1.9rem,4.4vw,4.2rem)] leading-[1.12] text-wine-900"
      >
        {statement.map((t, i) =>
          typeof t === "string" ? (
            <Fragment key={i}>
              <span data-word className={t === "everlasting" || t === "forever" ? "italic text-orchid" : undefined}>
                {t}
              </span>{" "}
            </Fragment>
          ) : (
            <Fragment key={i}>
              <span
                data-inline-img
                aria-hidden
                className="relative mx-1 inline-block h-[0.82em] w-[1.9em] overflow-hidden rounded-full align-[-0.08em]"
              >
                <Image src={t.photo.src} alt="" fill sizes="140px" className="object-cover" />
              </span>{" "}
            </Fragment>
          ),
        )}
      </p>
    </section>
  );
}
