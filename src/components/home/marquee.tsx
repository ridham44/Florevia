import { Sparkle } from "@/components/ui/ornament";
import { cn } from "@/lib/utils";

const words = [
  "Weddings",
  "Mandap",
  "Engagements",
  "Receptions",
  "Haldi & Mehendi",
  "Birthdays",
  "Corporate Galas",
  "Home Festivities",
];

/** Endless ribbon of occasions. Duplicated once so the loop is seamless. */
export function Marquee({ className, tone = "wine" }: { className?: string; tone?: "wine" | "blush" }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center">
          <span className="px-8 font-serif text-3xl italic md:px-12 md:text-5xl">{w}</span>
          <Sparkle className={cn("size-4", tone === "wine" ? "text-champagne-300" : "text-orchid")} />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "relative overflow-hidden py-7 md:py-9",
        tone === "wine" ? "bg-wine-900 text-ivory" : "bg-blush-100 text-wine-900",
        className,
      )}
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
