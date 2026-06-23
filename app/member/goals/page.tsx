"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { GoldButton } from "@/components/ui";
import { memberGoals } from "@/lib/mock/member-dashboard";
export default function GoalsPage() {
  return (
    <>
      <PageHeader eyebrow="Goals" title="Where you're headed" sub="Small, rhythm-aligned commitments compound into transformation." action={<GoldButton to="/member/recommendations">Add Goal</GoldButton>} />
      <div className="grid gap-6 md:grid-cols-2">
        {memberGoals.map((g) => (
          <Card key={g.title}>
            <div className="flex items-center justify-between"><p className="font-serif text-2xl">{g.title}</p><span className="text-gold font-semibold">{g.progress}%</span></div>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-ivory/10"><div className="h-full rounded-full bg-gradient-to-r from-gold to-sunrise" style={{ width: `${g.progress}%` }} /></div>
            <p className="mt-3 text-sm text-ivory/50">{g.detail}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
