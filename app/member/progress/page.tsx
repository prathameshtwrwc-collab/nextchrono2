"use client";

import { PageHeader, Card, Stat } from "@/components/PortalLayout";
import { MiniLine, Bars } from "@/components/charts";
import { memberMilestones } from "@/lib/mock/member-dashboard";
export default function ProgressPage() {
  return (
    <>
      <PageHeader eyebrow="Progress Tracking" title="Your journey so far" sub="Three months of aligning to your natural rhythm." />
      <div className="grid gap-6 sm:grid-cols-3">
        <Stat label="Score growth" value="+18" delta="Since you started" />
        <Stat label="Streak" value="24 nights" delta="Consistent timing" color="text-champagne" />
        <Stat label="Best week" value="91 avg" delta="Two weeks ago" color="text-sunrise" />
      </div>
      <Card className="mt-6">
        <p className="mb-4 font-serif text-2xl">Sleep score · 90 days</p>
        <MiniLine data={[68, 70, 67, 72, 74, 71, 76, 78, 75, 80, 82, 79, 84, 83, 86, 88, 85, 89]} h={160} color="#f4b54d" />
      </Card>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <p className="mb-4 font-serif text-2xl">Milestones</p>
          {memberMilestones.map((m) => (
            <div key={m} className="flex items-center gap-3 border-b border-ivory/5 py-3 last:border-0">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/20 text-gold text-xs">✓</span>
              <span className="text-sm text-ivory/75">{m}</span>
            </div>
          ))}
        </Card>
        <Card>
          <p className="mb-4 font-serif text-2xl">Deep sleep trend</p>
          <Bars data={[18, 20, 19, 22, 21, 23, 24, 22, 25]} h={140} color="#354a82" />
        </Card>
      </div>
    </>
  );
}
