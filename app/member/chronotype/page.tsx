"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { CircadianOrbit } from "@/components/CircadianOrbit";

export default function ChronotypePage() {
  return (
    <>
      <PageHeader eyebrow="Chronotype Result" title="You are an Eagle" sub="Balanced daylight energy with remarkable adaptability. Confidence: 94%." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="relative overflow-hidden lg:col-span-1">
          <CircadianOrbit className="mx-auto h-48 w-48" />
          <p className="mt-4 text-center font-serif text-3xl text-gold">The Eagle</p>
          <p className="text-center text-sm text-ivory/50">Balanced · Adaptable</p>
        </Card>
        <Card className="lg:col-span-2">
          <p className="mb-4 font-serif text-2xl">What this means for you</p>
          <p className="leading-relaxed text-ivory/65">You glide between morning and evening with steady performance. Your sweet spot for deep work is mid-morning, with a secondary creative window in early evening. Recovery is most efficient when your sleep window stays consistent.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[["Peak Focus", "9–11 AM"], ["Creative Window", "5–7 PM"], ["Ideal Sleep", "10:45 PM"]].map(([l, v]) => (
              <div key={l} className="rounded-xl border border-ivory/10 bg-ivory/[0.03] p-4">
                <p className="text-xs uppercase tracking-widest text-ivory/40">{l}</p>
                <p className="mt-1 font-serif text-2xl text-champagne">{v}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
