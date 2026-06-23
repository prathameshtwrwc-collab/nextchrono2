"use client";

import { PageHeader, Card, Stat } from "@/components/PortalLayout";
import { MiniLine } from "@/components/charts";
import { GoldButton } from "@/components/ui";
import { adminOverviewStats, adminChronotypeMix, adminOrgScoreData } from "@/lib/mock/admin-dashboard";
export default function AdminOverview() {
  return (
    <>
      <PageHeader eyebrow="Organization · Helios Group" title="Wellbeing overview" sub="2,418 active members across 14 teams. Collective sleep health is trending positive." action={<GoldButton to="/admin/reports">Generate Report</GoldButton>} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {adminOverviewStats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="mb-4 font-serif text-2xl">Org sleep score · 6 months</p>
          <MiniLine data={adminOrgScoreData} h={150} color="#f4b54d" />
        </Card>
        <Card>
          <p className="mb-4 font-serif text-2xl">Chronotype mix</p>
          {adminChronotypeMix.map(([l, v, c]) => (
            <div key={l as string} className="mb-4">
              <div className="mb-1 flex justify-between text-sm"><span className="text-ivory/70">{l}</span><span>{v}%</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-ivory/10"><div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} /></div>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}
