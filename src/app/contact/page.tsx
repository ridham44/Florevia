import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { Petals } from "@/components/motion/petals";
import { AnchorButton } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a quote for artificial flowers and floral décor for your wedding or event. Bulk orders, custom colours and pan-India delivery. WhatsApp or call Florévia.",
};

const contacts = [
  { icon: Phone, label: "Call", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Studio", value: `Pan-India delivery from ${site.city}` },
  { icon: Clock, label: "Hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <section className="grain relative overflow-hidden bg-ivory px-6 pb-28 pt-36 md:px-12 md:pb-40 md:pt-48">
      <Petals count={5} className="opacity-70" />
      <div className="relative mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-12 lg:gap-20">
        {/* left: invitation & direct contact */}
        <div className="lg:col-span-5">
          <Reveal y={14}>
            <p className="eyebrow mb-6 text-wine-500">Get a quote</p>
          </Reveal>
          <SplitText
            as="h1"
            immediate
            delay={0.3}
            text="Tell us about your celebration."
            accent={["celebration."]}
            className="max-w-[11ch] text-headline text-wine-900 lg:text-[clamp(3rem,5.4vw,5.6rem)]"
          />
          <Reveal delay={0.5}>
            <p className="mt-8 max-w-md text-ink-soft md:text-lg">
              Share a few details and we&apos;ll send a curated quote — with photos, colour options and bulk pricing —
              within one working day.
            </p>
          </Reveal>

          <Reveal delay={0.6} className="mt-10">
            <div className="rounded-[2rem] bg-wine-900 p-7 text-ivory">
              <p className="font-serif text-2xl">Prefer to chat?</p>
              <p className="mt-2 text-sm text-ivory/70">
                Send photos, mood boards or voice notes — most enquiries are answered within the hour.
              </p>
              <AnchorButton
                href={whatsappLink("Hello Florévia! I'd like a quote for my event.")}
                target="_blank"
                rel="noopener noreferrer"
                variant="gold"
                className="mt-6"
                icon={false}
              >
                <WhatsAppIcon className="size-5" /> WhatsApp enquiry
              </AnchorButton>
            </div>
          </Reveal>

          <Reveal delay={0.7}>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {contacts.map((c) => (
                <li key={c.label} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blush-100 text-wine-700">
                    <c.icon className="size-4" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="eyebrow block text-[0.6rem] text-ink-soft">{c.label}</span>
                    {c.href ? (
                      <a href={c.href} className="link-underline mt-1 block text-sm text-wine-900">
                        {c.value}
                      </a>
                    ) : (
                      <span className="mt-1 block text-sm text-wine-900">{c.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.8} className="mt-12 hidden lg:block">
            <div className="arch relative aspect-[4/3] max-w-sm overflow-hidden">
              <Image src={photos.bouquetBridePink.src} alt={photos.bouquetBridePink.alt} fill sizes="380px" placeholder="blur" className="object-cover" />
            </div>
          </Reveal>
        </div>

        {/* right: form */}
        <Reveal delay={0.4} className="lg:col-span-7">
          <div className="rounded-[2.25rem] bg-white/70 p-6 shadow-[0_40px_100px_-50px_rgba(46,13,38,0.35)] ring-1 ring-wine-900/5 backdrop-blur-sm sm:p-10 md:p-14">
            <Suspense fallback={<div className="h-[38rem] animate-pulse rounded-3xl bg-linen/60" />}>
              <EnquiryForm />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
