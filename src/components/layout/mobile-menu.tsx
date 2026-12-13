"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useLenis } from "@/components/providers/smooth-scroll";
import { WhatsAppIcon } from "@/components/ui/icons";
import { navLinks, site } from "@/lib/site";
import { photos } from "@/lib/images";
import { whatsappLink } from "@/lib/whatsapp";
import { BLOOM, SILK } from "@/lib/gsap";
import { pad } from "@/lib/utils";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const lenis = useLenis();
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Close when the route is hidden by Activity (Next.js keeps visited routes mounted).
  useLayoutEffect(() => () => onCloseRef.current(), []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ivory grain lg:hidden"
          initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
          transition={{ duration: 0.9, ease: SILK }}
        >
          <div className="flex items-center justify-between px-6 pt-6">
            <p className="eyebrow text-wine-500">Menu</p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full bg-wine-900 text-ivory"
            >
              <X className="size-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 px-6 pt-10">
            <ul className="flex flex-col">
              {[...navLinks, { href: "/contact", label: "Get a Quote" } as const].map((link, i) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href} className="overflow-hidden border-b border-wine-900/10">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%", transition: { duration: 0.3 } }}
                      transition={{ duration: 0.9, ease: BLOOM, delay: 0.25 + i * 0.06 }}
                    >
                      <Link
                        href={link.href}
                        onNavigate={onClose}
                        onClick={() => link.href === pathname && onClose()}
                        className="flex items-baseline gap-4 py-4"
                      >
                        <span className="w-6 text-xs font-semibold text-champagne-500">{pad(i + 1)}</span>
                        <span
                          className={
                            "font-serif text-[2.6rem] leading-none sm:text-6xl " +
                            (active ? "italic text-orchid" : "text-wine-900")
                          }
                        >
                          {link.label}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: BLOOM, delay: 0.7 }}
            className="mt-10 flex items-end justify-between gap-6 px-6 pb-8"
          >
            <div className="space-y-3 text-sm text-ink-soft">
              <a
                href={whatsappLink("Hello Florévia! I'd like to discuss flowers for my event.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-wine-900"
              >
                <WhatsAppIcon className="size-5 text-[#25D366]" /> Chat on WhatsApp
              </a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="block">
                {site.email}
              </a>
            </div>
            <div className="arch relative h-36 w-24 shrink-0 overflow-hidden">
              <Image src={photos.peonyPink.src} alt="" fill sizes="96px" className="object-cover" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
