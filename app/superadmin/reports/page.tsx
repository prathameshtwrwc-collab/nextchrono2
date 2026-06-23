"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { Bars, MiniLine } from "@/components/charts";
import { superadminAnalyticsData } from "@/lib/mock/superadmin-dashboard";
export default function ReportsPage() {
  return (
    <>
      <PageHeader eyebrow="Global Analytics" title="Worldwide intelligence" sub="Aggregate, anonymized patterns across the entire CHRONOTYPE network." />
      <div className="grid gap-6 lg:grid-cols-2">
        {superadminAnalyticsData.map((a) => (
          <Card key={a.title}>
            <p className="mb-4 font-serif text-2xl">{a.title}</p>
            {a.type === "bars" ? (
              <Bars data={a.data as number[]} h={130} color={a.color} />
            ) : (
              <MiniLine data={a.data as number[]} h={130} color={a.color} />
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
