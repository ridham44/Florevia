import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** The official Florévia wordmark (transparent PNG generated from the brand logo). */
export function Logo({ className, preload }: { className?: string; preload?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} — home`} className={cn("relative block", className)}>
      <Image
        src="/brand/florevia-logo.png"
        alt={`${site.name} — ${site.tagline}`}
        width={1400}
        height={595}
        sizes="(max-width: 768px) 140px, 180px"
        preload={preload}
        className="h-full w-auto object-contain"
      />
    </Link>
  );
}
