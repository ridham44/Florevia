import type { Metadata } from "next";
import { commonsCredits, unsplashCount } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Photography Credits",
  description: "Credits and licences for the photography used on the Florévia website.",
};

export default function CreditsPage() {
  return (
    <section className="bg-ivory px-6 pb-28 pt-40 md:px-12 md:pt-48">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-wine-500">Credits</p>
        <h1 className="mt-6 text-headline text-wine-900">Photography credits</h1>
        <p className="mt-8 leading-relaxed text-ink-soft">
          {unsplashCount} photographs on this site are from{" "}
          <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="text-wine-700 underline underline-offset-4">
            Unsplash
          </a>{" "}
          and used under the Unsplash License. The following images are from Wikimedia Commons and are used under the
          Creative Commons licences listed; images marked BY-SA were resized and cropped for this site.
        </p>
        <ul className="mt-12 divide-y divide-wine-900/10 border-y border-wine-900/10">
          {commonsCredits.map((c) => (
            <li key={c.file} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl text-wine-900 hover:text-orchid">
                {c.title}
              </a>
              <span className="shrink-0 text-sm text-ink-soft">
                {c.author} · {c.license}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
