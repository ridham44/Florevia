import { ImageReveal } from "@/components/motion/image-reveal";
import { Parallax } from "@/components/motion/parallax";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { AnchorButton, LinkButton } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { photos } from "@/lib/images";
import { whatsappLink } from "@/lib/whatsapp";

const steps = [
  { title: "Share your brief", body: "Event, date, palette and quantities — a mood board helps." },
  { title: "Receive a curated quote", body: "Within 24 hours, with samples or photos on request." },
  { title: "Delivered, ready to dress", body: "Packed by area, labelled, and shipped pan-India." },
];

/** Bulk-order invitation: split composition, marigold drops on one side, the three-step promise on the other. */
export function EnquiryCta() {
  return (
    <section className="relative overflow-hidden bg-champagne-100 px-6 py-24 md:px-12 md:py-36">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-5">
          <ImageReveal
            photo={photos.marigoldHanging}
            sizes="(max-width: 1024px) 90vw, 38vw"
            className="arch aspect-[3/4] w-full"
          />
          <Parallax speed={-30} className="absolute -bottom-8 -right-4 w-[42%] md:-right-10">
            <div className="rounded-full bg-champagne-100 p-2">
              <ImageReveal photo={photos.jasmineString} sizes="200px" className="aspect-square rounded-full" from="left" delay={0.3} />
            </div>
          </Parallax>
        </div>

        <div className="lg:col-span-7">
          <Reveal y={14}>
            <p className="eyebrow text-wine-500">Bulk & event orders</p>
          </Reveal>
          <SplitText
            text="Planning something grand? Let's talk bulk."
            accent={["grand?", "bulk."]}
            className="mt-6 max-w-[14ch] text-headline text-wine-900"
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-3" gap={0.12}>
            {steps.map((s, i) => (
              <StaggerItem key={s.title} className="rounded-3xl bg-ivory/70 p-6">
                <span className="font-serif text-4xl italic text-orchid">{i + 1}.</span>
                <h3 className="mt-4 font-serif text-2xl text-wine-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-12 flex flex-wrap gap-3">
            <LinkButton href="/contact" size="lg">
              Request a bulk quote
            </LinkButton>
            <AnchorButton
              href={whatsappLink("Hello Florévia! I'm planning an event and need flowers in bulk.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              icon={false}
            >
              <WhatsAppIcon className="size-5 text-[#1f9e55] group-hover/btn:text-ivory" /> WhatsApp us
            </AnchorButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
