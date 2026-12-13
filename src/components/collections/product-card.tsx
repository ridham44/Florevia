"use client";

import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useEnquiryList } from "@/components/providers/enquiry-list";
import { WhatsAppIcon } from "@/components/ui/icons";
import { categories, type Product } from "@/lib/data";
import { productWhatsappMessage, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  /** Tailwind aspect class for the image frame — lets editorial layouts vary card shapes. */
  aspect?: string;
  sizes: string;
  className?: string;
  variant?: "default" | "editorial";
};

export function ProductCard({ product, aspect = "aspect-[4/5]", sizes, className, variant = "default" }: Props) {
  const { has, toggle } = useEnquiryList();
  const router = useRouter();
  const added = has(product.id);
  const category = categories.find((c) => c.slug === product.category)!;

  const onToggle = () => {
    const nowAdded = toggle({ id: product.id, name: product.name, category: category.name });
    if (nowAdded) {
      toast.success(`${product.name} added to your enquiry`, {
        description: "We'll include it when you request a quote.",
        action: { label: "Get quote", onClick: () => router.push("/contact#shortlist") },
      });
    } else {
      toast(`${product.name} removed from your enquiry`);
    }
  };

  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden rounded-[1.75rem] bg-linen", aspect)}>
        <Image
          src={product.photo.src}
          alt={product.photo.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover transition-transform duration-[1.6s] ease-bloom group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-wine-900/55 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />

        {product.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-wine-700 backdrop-blur">
            {product.tag}
          </span>
        )}

        {/* actions slide up on hover (always visible on touch) */}
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 transition-all duration-700 ease-bloom [@media(hover:hover)]:translate-y-4 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={added}
            className={cn(
              "flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-[0.72rem] font-semibold uppercase tracking-[0.16em] backdrop-blur transition-colors duration-300",
              added ? "bg-wine-900 text-ivory" : "bg-ivory/95 text-wine-900 hover:bg-blush-100",
            )}
          >
            {added ? <Check className="size-4" /> : <Plus className="size-4" />}
            {added ? "In enquiry" : "Add to enquiry"}
          </button>
          <a
            href={whatsappLink(productWhatsappMessage(product.name, category.name))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${product.name} on WhatsApp`}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#1f9e55] text-white transition-transform duration-300 hover:scale-105"
          >
            <WhatsAppIcon className="size-5" />
          </a>
        </div>
      </div>

      <div className={cn("mt-5 flex items-start justify-between gap-4", variant === "editorial" && "mt-4")}>
        <div>
          <p className="eyebrow text-[0.62rem] text-wine-500">{category.name}</p>
          <h3 className="mt-2 font-serif text-2xl leading-tight text-wine-900 md:text-[1.7rem]">{product.name}</h3>
          {variant === "default" && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.description}</p>}
        </div>
        <span className="mt-1 shrink-0 rounded-full border border-champagne-300 px-3 py-1 text-[0.68rem] font-medium text-champagne-700">
          {product.moq}
        </span>
      </div>
      {variant === "default" && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {product.details.map((d) => (
            <li key={d} className="rounded-full bg-cream px-3 py-1 text-[0.7rem] text-ink-soft">
              {d}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
