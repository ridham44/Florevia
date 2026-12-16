import type { Metadata } from "next";
import Image from "next/image";
import { Check, Gem, HandHeart, Palette, Truck, X } from "lucide-react";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Parallax } from "@/components/motion/parallax";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { CountUp } from "@/components/motion/count-up";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/button";
import { Ornament } from "@/components/ui/ornament";
import { EnquiryCta } from "@/components/home/enquiry-cta";
import { photos } from "@/lib/images";
import { stats } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Florévia designs and supplies premium artificial flowers and floral décor for weddings and events across India — with uncompromising quality, custom colours and reliable bulk supply.",
};

const pillars = [
  { icon: Gem, title: "Quality you can touch", body: "Real-touch latex, velvet and silk blends, colour-fast dyes and wired stems — selected stem by stem." },
  { icon: Palette, title: "Made to your palette", body: "Swatch-matched colours and arrangements designed around your outfits, invitations or brand." },
  { icon: Truck, title: "Bulk, on time", body: "Warehouse stock for fast dispatch, and production slots reserved for peak wedding season." },
  { icon: HandHeart, title: "Care until the last guest leaves", body: "Setup guidance, packing by venue area and a team that answers on WhatsApp." },
];

const compare = [
  ["Looks perfect for the whole event", true, false],
  ["Survives heat, AC and stage lights", true, false],
  ["Reusable for future occasions", true, false],
  ["Allergy- and pollen-free", true, false],
  ["Exact colour matching", true, false],
  ["Ready weeks in advance", true, false],
] as const;

export default function AboutPage() {
  return (
    <>
      {/* hero */}
      <section className="grain relative overflow-hidden bg-ivory px-6 pb-24 pt-36 md:px-12 md:pb-32 md:pt-48">
        <div className="mx-auto grid max-w-[1440px] items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal y={14}>
              <p className="eyebrow mb-6 text-wine-500">Our story</p>
            </Reveal>
            <SplitText
              as="h1"
              immediate
              delay={0.3}
              text="Rooted in celebration, crafted to last."
              accent={["celebration,"]}
              className="max-w-[12ch] text-display text-wine-900"
            />
          </div>
          <div className="relative lg:col-span-5">
            <ImageReveal immediate preload delay={0.4} photo={photos.flowerAtelier} sizes="(max-width:1024px) 90vw, 40vw" className="arch aspect-[4/5] w-full" />
            <Parallax speed={-30} className="absolute -bottom-8 left-3 w-2/5 md:-bottom-10 md:-left-16">
              <div className="overflow-hidden rounded-full border-[6px] border-ivory shadow-xl">
                <div className="relative aspect-square">
                  <Image src={photos.dahliaBlush.src} alt={photos.dahliaBlush.alt} fill sizes="200px" placeholder="blur" className="object-cover" />
                </div>
              </div>
            </Parallax>
          </div>
        </div>
      </section>

      {/* story */}
      <section className="bg-ivory px-6 pb-28 md:px-12 md:pb-40">
        <div className="mx-auto max-w-[1100px]">
          <Ornament className="mb-14" />
          <div className="grid gap-10 text-lg leading-relaxed text-ink-soft md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-orchid">
                {site.name} began with a simple frustration: wedding flowers that looked breathtaking at the morning
                haldi were tired by the evening reception. Families spent lakhs on blooms that wilted in the heat and
                were thrown away the next day.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                So we set out to build a better garden — artificial florals so finely made they photograph like fresh
                ones, supplied in the quantities Indian celebrations need. Today we work with couples, families,
                decorators and some of the country&apos;s busiest wedding planners, dressing everything from intimate
                home pujas to thousand-guest receptions.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* pillars — bento */}
      <section className="bg-cream px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading eyebrow="What we stand for" title="Four promises, kept every season." accent={["kept"]} />
          <Stagger className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2" gap={0.1}>
            <StaggerItem className="relative min-h-[26rem] overflow-hidden rounded-[2rem] md:col-span-2 lg:row-span-2">
              <Image src={photos.bouquetGarden.src} alt={photos.bouquetGarden.alt} fill sizes="(max-width:1024px) 90vw, 48vw" placeholder="blur" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-wine-900/80 via-wine-900/10 to-transparent" />
              <p className="absolute inset-x-8 bottom-8 max-w-md font-serif text-3xl leading-tight text-ivory md:text-4xl">
                “If it wouldn&apos;t pass for fresh in a close-up photograph, it doesn&apos;t leave our studio.”
              </p>
            </StaggerItem>
            {pillars.map((p) => (
              <StaggerItem key={p.title} className="rounded-[2rem] bg-ivory p-8 transition-transform duration-700 ease-bloom hover:-translate-y-1">
                <span className="grid size-12 place-items-center rounded-full bg-blush-100 text-wine-700">
                  <p.icon className="size-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-wine-900">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* comparison */}
      <section className="bg-ivory px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why artificial"
              title="All of the beauty, none of the wilt."
              accent={["none", "of", "the", "wilt."]}
              intro="Fresh flowers are wonderful — for a few hours. For multi-day Indian weddings under lights and sun, everlasting florals are simply the smarter choice."
            />
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-wine-900/10">
              <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 bg-wine-900 px-6 py-5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory md:px-8">
                <span>Compared</span>
                <span className="w-20 text-center text-champagne-300">{site.name}</span>
                <span className="w-20 text-center text-ivory/60">Fresh</span>
              </div>
              {compare.map(([label, a, b]) => (
                <div key={label} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-t border-wine-900/10 px-6 py-5 md:px-8">
                  <span className="text-wine-900">{label}</span>
                  <span className="grid w-20 place-items-center">
                    {a ? <Check className="size-5 text-sage-700" /> : <X className="size-5 text-wine-300" />}
                  </span>
                  <span className="grid w-20 place-items-center">
                    {b ? <Check className="size-5 text-sage-700" /> : <X className="size-5 text-wine-300" />}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* numbers */}
      <section className="bg-sage-100 px-6 py-24 md:px-12 md:py-28">
        <dl className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-sage-700/20 pl-6">
              <dt className="text-xs uppercase tracking-[0.2em] text-sage-700">{s.label}</dt>
              <dd className="mt-3 font-serif text-6xl text-wine-900 md:text-7xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="mx-auto mt-16 flex max-w-[1440px] justify-center">
          <LinkButton href="/gallery" variant="outline">
            See our work
          </LinkButton>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
