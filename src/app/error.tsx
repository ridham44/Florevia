"use client";

import { useEffect } from "react";
import { Ornament } from "@/components/ui/ornament";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="grid min-h-[80svh] place-items-center bg-ivory px-6 pt-24 text-center">
      <div>
        <Ornament className="mb-8" />
        <h1 className="text-title text-wine-900">Something wilted on our side.</h1>
        <p className="mx-auto mt-4 max-w-sm text-ink-soft">Please try again — if it keeps happening, reach us on WhatsApp.</p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-8 rounded-full bg-wine-900 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
