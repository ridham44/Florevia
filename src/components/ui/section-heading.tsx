import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  accent?: string[];
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2";
};

/** Eyebrow + editorial serif headline + optional lead paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  align = "left",
  tone = "dark",
  className,
  as = "h2",
}: Props) {
  const center = align === "center";
  return (
    <div className={cn("flex flex-col gap-6", center && "items-center text-center", className)}>
      <Reveal y={14}>
        <p
          className={cn(
            "eyebrow flex items-center gap-3",
            tone === "dark" ? "text-wine-500" : "text-champagne-300",
          )}
        >
          <span aria-hidden className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
          {center && <span aria-hidden className="h-px w-8 bg-current opacity-60" />}
        </p>
      </Reveal>
      <SplitText
        as={as}
        text={title}
        accent={accent}
        className={cn(
          "max-w-[16ch] text-headline",
          tone === "dark" ? "text-wine-900" : "text-ivory",
          center && "mx-auto",
        )}
      />
      {intro && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              "max-w-xl text-base leading-relaxed md:text-lg",
              tone === "dark" ? "text-ink-soft" : "text-ivory/75",
              center && "mx-auto",
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
