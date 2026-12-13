/**
 * Business details live here so they can be changed in one place.
 * Contact values can be overridden with environment variables (see README).
 */
export const site = {
  name: "Florévia",
  tagline: "Every Celebration in Bloom",
  footerLine: "Crafting Beautiful Moments Through Flowers.",
  description:
    "Premium artificial flowers, wedding garlands, mandap florals and event decoration supplied in bulk across India for weddings, receptions, haldi, mehendi, corporate events and every celebration.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://florevia.vercel.app",
  // Digits only, with country code (e.g. 919876543210). Set NEXT_PUBLIC_WHATSAPP_NUMBER.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 00000 00000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@florevia.in",
  city: "India",
  hours: "Mon – Sat · 10:00 am – 7:30 pm",
  instagram: "https://www.instagram.com/",
  developer: {
    name: "OrbitDevStudio",
    url: "https://orbit-dev-studio.vercel.app/",
  },
  year: 2026,
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/decor", label: "Weddings & Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
] as const;
