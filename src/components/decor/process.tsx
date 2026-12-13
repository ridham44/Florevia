"use client";

import { useEffect, useRef } from "react";
import { MessageCircle, Palette, PackageCheck, Truck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const steps = [
  { icon: MessageCircle, title: "Consult", body: "A call or WhatsApp chat about your venue, rituals, palette and budget." },
  { icon: Palette, title: "Design", body: "We propose arrangements, colours and quantities — with photos or samples." },
  { icon: PackageCheck, title: "Craft & pack", body: "Florals are prepared, quality-checked and packed by area of the venue." },
  { icon: Truck, title: "Deliver & dress", body: "Pan-India dispatch, with optional on-site setup for larger installations." },
];

export function Process() {
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = line.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: true } },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-blush-50 px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="How we work"
          title="From first message to final petal."
          accent={["final", "petal."]}
          align="center"
        />
        <div className="relative mt-20">
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-wine-900/10 lg:block">
            <div ref={line} className="h-full origin-left bg-champagne-500" />
          </div>
          <Stagger className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4" gap={0.15}>
            {steps.map((s, i) => (
              <StaggerItem key={s.title} className="relative text-center">
                <div className="relative mx-auto grid size-16 place-items-center rounded-full border border-champagne-300 bg-ivory text-wine-700">
                  <s.icon className="size-6" strokeWidth={1.4} />
                  <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-wine-900 text-[0.65rem] font-bold text-ivory">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-3xl text-wine-900">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
