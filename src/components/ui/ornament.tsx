import { cn } from "@/lib/utils";

/** Lotus divider echoing the mark beneath the Florévia wordmark. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-4 text-champagne-500", className)}>
      <span className="h-px w-16 bg-linear-to-r from-transparent to-current md:w-28" />
      <svg width="34" height="20" viewBox="0 0 34 20" fill="none">
        <path d="M17 1C20 5 21 10 17 19C13 10 14 5 17 1Z" fill="currentColor" fillOpacity=".9" />
        <path d="M17 19C12 13 7 10 2 10C5 15 10 19 17 19Z" fill="currentColor" fillOpacity=".55" />
        <path d="M17 19C22 13 27 10 32 10C29 15 24 19 17 19Z" fill="currentColor" fillOpacity=".55" />
        <path d="M17 19C14 12 10 7 6 5C7 12 11 17 17 19Z" fill="currentColor" fillOpacity=".35" />
        <path d="M17 19C20 12 24 7 28 5C27 12 23 17 17 19Z" fill="currentColor" fillOpacity=".35" />
      </svg>
      <span className="h-px w-16 bg-linear-to-l from-transparent to-current md:w-28" />
    </div>
  );
}

/** Four-point sparkle from the logo, used as a small accent. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("size-4", className)} fill="currentColor">
      <path d="M12 0C12.6 6.5 17.5 11.4 24 12C17.5 12.6 12.6 17.5 12 24C11.4 17.5 6.5 12.6 0 12C6.5 11.4 11.4 6.5 12 0Z" />
    </svg>
  );
}
