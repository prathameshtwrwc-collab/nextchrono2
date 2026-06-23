"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { CircadianOrbit } from "@/components/CircadianOrbit";
import { GoldButton } from "@/components/ui";
import { memberBlueprintCards } from "@/lib/mock/member-dashboard";

export default function BlueprintPage() {
  return (
    <>
      <PageHeader eyebrow="Sleep Blueprint" title="Your personal blueprint" sub="A living document of your biology — updated as you log more nights." />
      <div className="grid gap-6 lg:grid-cols-2">
        {memberBlueprintCards.map((b) => (
          <Card key={b.label}>
            <p className="text-xs uppercase tracking-widest text-ivory/40">{b.label}</p>
            <p className="mt-2 font-serif text-3xl text-gold">{b.value}</p>
            <p className="mt-2 text-sm text-ivory/55">{b.desc}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6 flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
        <CircadianOrbit className="h-32 w-32 flex-none" />
        <div>
          <p className="font-serif text-2xl">Blueprint completeness: 94%</p>
          <p className="mt-2 text-ivory/55">Log 3 more nights to unlock advanced recovery predictions.</p>
        </div>
        <GoldButton to="/member/recommendations" className="md:ml-auto">View Recommendations</GoldButton>
      </Card>
    </>
  );
}
