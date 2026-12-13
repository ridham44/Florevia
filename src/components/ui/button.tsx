import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "light" | "gold";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-sans text-[0.8rem] font-semibold uppercase tracking-[0.18em] transition-[color,border-color,transform] duration-500 ease-bloom active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, { root: string; fill: string }> = {
  solid: { root: "bg-wine-900 text-ivory hover:text-wine-900", fill: "bg-blush-200" },
  outline: { root: "border border-wine-900/25 text-wine-900 hover:text-ivory hover:border-wine-900", fill: "bg-wine-900" },
  light: { root: "border border-ivory/40 text-ivory hover:text-wine-900 backdrop-blur-sm", fill: "bg-ivory" },
  gold: { root: "bg-champagne-300 text-wine-900 hover:text-ivory", fill: "bg-wine-900" },
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6",
  lg: "h-14 px-8 md:h-16 md:px-10",
};

function Inner({ children, fill, icon }: { children: ReactNode; fill: string; icon: boolean }) {
  return (
    <>
      {/* fill rises like a petal opening */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-[101%] rounded-[50%_50%_0_0] transition-[translate,border-radius] duration-700 ease-bloom group-hover/btn:translate-y-0 group-hover/btn:rounded-none",
          fill,
        )}
      />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {icon && (
          <span className="relative block size-4 overflow-hidden">
            <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-500 ease-bloom group-hover/btn:-translate-y-full group-hover/btn:translate-x-full" />
            <ArrowUpRight className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-500 ease-bloom group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
          </span>
        )}
      </span>
    </>
  );
}

type Common = { variant?: Variant; size?: Size; icon?: boolean; className?: string; children: ReactNode };

export function LinkButton({
  variant = "solid",
  size = "md",
  icon = true,
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const v = variants[variant];
  return (
    <Link className={cn(base, sizes[size], v.root, className)} {...props}>
      <Inner fill={v.fill} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function AnchorButton({
  variant = "solid",
  size = "md",
  icon = true,
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<"a">, "className" | "children">) {
  const v = variants[variant];
  return (
    <a className={cn(base, sizes[size], v.root, className)} {...props}>
      <Inner fill={v.fill} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}

export function Button({
  variant = "solid",
  size = "md",
  icon = true,
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  const v = variants[variant];
  return (
    <button className={cn(base, sizes[size], v.root, className)} {...props}>
      <Inner fill={v.fill} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
