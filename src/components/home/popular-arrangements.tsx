import { ProductCard } from "@/components/collections/product-card";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/button";
import { products } from "@/lib/data";

const pick = (id: string) => products.find((p) => p.id === id)!;

/** Asymmetric editorial grid: three columns drifting at different speeds. */
export function PopularArrangements() {
  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 flex flex-col justify-between gap-10 md:mb-24 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Popular arrangements"
            title="Most-loved by planners & couples."
            accent={["planners", "couples."]}
          />
          <Reveal delay={0.1} className="max-w-sm space-y-6">
            <p className="text-ink-soft">
              Add any design to your enquiry and we&apos;ll quote the full list together — colours, quantities and
              delivery in one reply.
            </p>
            <LinkButton href="/collections" variant="outline">
              Browse every design
            </LinkButton>
          </Reveal>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ProductCard
              product={pick("ivory-phalaenopsis")}
              aspect="aspect-[4/5]"
              variant="editorial"
              sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 38vw"
            />
          </Reveal>

          <Parallax speed={-14} className="lg:col-span-3 lg:pt-40">
            <Reveal delay={0.1} className="space-y-16">
              <ProductCard product={pick("varmala-set")} aspect="aspect-[3/4]" variant="editorial" sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 22vw" />
            </Reveal>
          </Parallax>

          <Parallax speed={10} className="lg:col-span-4">
            <Reveal delay={0.2} className="space-y-16">
              <ProductCard product={pick("peach-bridal-bouquet")} aspect="aspect-[1/1]" variant="editorial" sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw" />
              <ProductCard product={pick("toran-drop-garlands")} aspect="aspect-[5/4]" variant="editorial" sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw" />
            </Reveal>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
