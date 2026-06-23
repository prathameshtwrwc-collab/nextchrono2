"use client";

import { PageHeader, Card, Stat } from "@/components/PortalLayout";
import { MiniLine } from "@/components/charts";
import { GoldButton } from "@/components/ui";
import { superadminStats, superadminGlobalData, superadminRegions } from "@/lib/mock/superadmin-dashboard";
export default function CommandCenter() {
  return (
    <>
      <PageHeader eyebrow="Platform Command Center" title="The global view" sub="CHRONOTYPE Intelligence operating across 108 countries and 4.5M lifetime members." action={<GoldButton to="/superadmin/reports">Live Metrics</GoldButton>} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {superadminStats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="mb-4 font-serif text-2xl">Global active members · 12 months</p>
          <MiniLine data={superadminGlobalData} h={160} color="#f4b54d" />
        </Card>
        <Card>
          <p className="mb-4 font-serif text-2xl">Regions</p>
          {superadminRegions.map(([l, v, c]) => (
            <div key={l as string} className="mb-3">
              <div className="mb-1 flex justify-between text-sm"><span className="text-ivory/70">{l}</span><span>{v}%</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-ivory/10"><div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} /></div>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}
