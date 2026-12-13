import { LinkButton } from "@/components/ui/button";
import { Ornament } from "@/components/ui/ornament";
import { Petals } from "@/components/motion/petals";

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-[90svh] place-items-center overflow-hidden bg-ivory px-6 pt-24 text-center">
      <Petals />
      <div className="relative">
        <p className="font-serif text-[clamp(6rem,20vw,14rem)] italic leading-none text-blush-200">404</p>
        <Ornament className="my-6" />
        <h1 className="text-title text-wine-900">This petal drifted away.</h1>
        <p className="mx-auto mt-4 max-w-sm text-ink-soft">The page you&apos;re looking for isn&apos;t here — but the garden is.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <LinkButton href="/">Back home</LinkButton>
          <LinkButton href="/collections" variant="outline">
            Browse collections
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
