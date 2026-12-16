"use client";

import { motion } from "motion/react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappLink } from "@/lib/whatsapp";
import { BLOOM } from "@/lib/gsap";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappLink("Hello Florévia! I'd like to enquire about flowers for my event.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: BLOOM, delay: 2.2 }}
      className="group fixed bottom-4 right-4 z-40 flex items-center gap-0 rounded-full bg-[#1f9e55] p-3 text-white md:p-3.5 shadow-[0_14px_40px_-10px_rgba(31,158,85,0.6)] md:bottom-8 md:right-8"
    >
      <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/30 [animation-duration:2.8s]" />
      <WhatsAppIcon className="size-6 md:size-7" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width,margin] duration-500 ease-bloom group-hover:ml-2 group-hover:mr-1 group-hover:max-w-40">
        Chat with us
      </span>
    </motion.a>
  );
}
