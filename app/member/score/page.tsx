"use client";

import { PageHeader, Card, Stat } from "@/components/PortalLayout";
import { MiniLine, Bars, Ring } from "@/components/charts";
import { GoldButton } from "@/components/ui";
import { memberScoreBreakdown, memberTrendData } from "@/lib/mock/member-dashboard";
export default function SleepScorePage() {
  return (
    <>
      <PageHeader eyebrow="Sleep Score" title="86 · Excellent" sub="Your composite score blends duration, depth, timing consistency and recovery." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center justify-center"><Ring value={86} size={180} color="#f4b54d" label="Overall" /></Card>
        <Card className="lg:col-span-2">
          <p className="mb-5 font-serif text-2xl">Score breakdown</p>
          <div className="space-y-5">
            {memberScoreBreakdown.map(([l, v, c]) => (
              <div key={l as string}>
                <div className="mb-1.5 flex justify-between text-sm"><span className="text-ivory/70">{l}</span><span className="font-semibold">{v}</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-ivory/10"><div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} /></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card className="mt-6">
        <p className="mb-4 font-serif text-2xl">30-day trend</p>
        <MiniLine data={memberTrendData} h={140} color="#f4b54d" />
      </Card>
    </>
  );
}
