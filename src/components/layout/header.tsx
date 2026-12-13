"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ClipboardList, Menu } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { LinkButton } from "@/components/ui/button";
import { MobileMenu } from "./mobile-menu";
import { useEnquiryList } from "@/components/providers/enquiry-list";
import { navLinks } from "@/lib/site";
import { BLOOM } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { items } = useEnquiryList();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 480 && y > prev + 4 && !menuOpen);
    if (y < prev - 4) setHidden(false);
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -120 : 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: BLOOM }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4"
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between gap-4 rounded-full border px-4 transition-[background-color,box-shadow,border-color,height,padding] duration-700 ease-bloom md:px-6",
            scrolled
              ? "h-16 border-wine-900/8 bg-ivory/85 shadow-[0_10px_40px_-18px_rgba(46,13,38,0.35)] backdrop-blur-xl md:h-[4.5rem]"
              : "h-[4.5rem] border-transparent bg-ivory/55 backdrop-blur-md md:h-20",
          )}
        >
          <Logo preload className={cn("transition-[height] duration-700 ease-bloom", scrolled ? "h-10 md:h-12" : "h-11 md:h-14")} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative block rounded-full px-4 py-2 text-[0.82rem] font-medium tracking-wide transition-colors duration-300",
                        active ? "text-wine-900" : "text-ink-soft hover:text-wine-900",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-blush-100"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact#shortlist"
              aria-label={`Enquiry shortlist, ${items.length} item${items.length === 1 ? "" : "s"}`}
              className="relative grid size-11 place-items-center rounded-full text-wine-900 transition-colors hover:bg-blush-100"
            >
              <ClipboardList className="size-5" strokeWidth={1.6} />
              {items.length > 0 && (
                <motion.span
                  key={items.length}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  className="absolute right-1 top-1 grid size-[18px] place-items-center rounded-full bg-orchid text-[10px] font-bold text-ivory"
                >
                  {items.length}
                </motion.span>
              )}
            </Link>
            <LinkButton href="/contact" className="hidden md:inline-flex" icon={false}>
              Get a Quote
            </LinkButton>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid size-11 place-items-center rounded-full bg-wine-900 text-ivory lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
