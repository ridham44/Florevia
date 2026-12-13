import { cn } from "@/lib/utils";

/**
 * Drifting petals. Pure CSS animation on a handful of SVG petals — cheap on mobile,
 * fully disabled by the reduced-motion media query in globals.css.
 * Positions are fixed (not random) so server and client render identically.
 */
const PETALS = [
  { left: "6%", size: 18, duration: 17, delay: -2, drift: 90, spin: 260, tone: "#efc9cd" },
  { left: "18%", size: 12, duration: 21, delay: -11, drift: -40, spin: 340, tone: "#dcc49a" },
  { left: "31%", size: 16, duration: 19, delay: -6, drift: 70, spin: 300, tone: "#e3a8b1" },
  { left: "47%", size: 10, duration: 24, delay: -15, drift: -60, spin: 420, tone: "#f7e1e2" },
  { left: "58%", size: 20, duration: 18, delay: -3, drift: 50, spin: 280, tone: "#efc9cd" },
  { left: "71%", size: 13, duration: 22, delay: -9, drift: -80, spin: 360, tone: "#b07a9c" },
  { left: "83%", size: 17, duration: 20, delay: -13, drift: 40, spin: 310, tone: "#e3a8b1" },
  { left: "93%", size: 11, duration: 23, delay: -5, drift: -50, spin: 390, tone: "#dcc49a" },
];

export function Petals({ className, count = PETALS.length }: { className?: string; count?: number }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {PETALS.slice(0, count).map((p, i) => (
        <span
          key={i}
          className="absolute -top-10 animate-petal max-md:[&:nth-child(n+5)]:hidden"
          style={
            {
              left: p.left,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--petal-drift": `${p.drift}px`,
              "--petal-spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          <svg width={p.size} height={p.size * 1.3} viewBox="0 0 20 26" fill="none">
            <path
              d="M10 0C15 5 20 11 18 18C16.5 23 13 26 10 26C7 26 3.5 23 2 18C0 11 5 5 10 0Z"
              fill={p.tone}
              fillOpacity="0.85"
            />
            <path d="M10 3C10 10 10 18 10 25" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.8" />
          </svg>
        </span>
      ))}
    </div>
  );
}
