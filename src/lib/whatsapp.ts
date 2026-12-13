import { site } from "./site";

/** Build a wa.me deep link with a pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function productWhatsappMessage(productName: string, category: string) {
  return `Hello Florévia! I'd like a quote for "${productName}" (${category}). Could you share pricing, colours and bulk availability?`;
}
