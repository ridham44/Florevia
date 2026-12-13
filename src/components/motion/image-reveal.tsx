"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Photo } from "@/lib/images";
import { BLOOM } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  photo: Photo;
  className?: string;
  imgClassName?: string;
  sizes: string;
  delay?: number;
  /** Direction the curtain opens towards. */
  from?: "bottom" | "top" | "left" | "right";
  preload?: boolean;
  immediate?: boolean;
};

const hidden = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/** A photograph that unveils with a clip-path curtain while settling from a gentle zoom. */
export function ImageReveal({
  photo,
  className,
  imgClassName,
  sizes,
  delay = 0,
  from = "bottom",
  preload,
  immediate,
}: Props) {
  const reduce = useReducedMotion();
  const shown = { clipPath: "inset(0% 0% 0% 0%)" };
  const trigger = immediate
    ? { animate: shown }
    : { whileInView: shown, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={reduce ? false : { clipPath: hidden[from] }}
      {...trigger}
      transition={{ duration: 1.4, ease: BLOOM, delay }}
    >
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.18 }}
        {...(immediate ? { animate: { scale: 1 } } : { whileInView: { scale: 1 }, viewport: { once: true } })}
        transition={{ duration: 1.9, ease: BLOOM, delay }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className={cn("object-cover", imgClassName)}
        />
      </motion.div>
    </motion.div>
  );
}
