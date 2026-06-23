"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { MiniLine, Bars } from "@/components/charts";
import { adminAnalyticsData } from "@/lib/mock/admin-dashboard";
export default function AnalyticsPage() {
  return (
    <>
      <PageHeader eyebrow="Analytics" title="Deep analytics" sub="Behavioral and biological patterns across your organization." />
      <div className="grid gap-6 lg:grid-cols-2">
        {adminAnalyticsData.map((a) => (
          <Card key={a.title}>
            <p className="mb-4 font-serif text-2xl">{a.title}</p>
            {a.color === "#f4b54d" || a.color === "#e7a95b" ? (
              <MiniLine data={a.data as number[]} h={130} color={a.color} />
            ) : (
              <Bars data={a.data as number[]} h={130} color={a.color} />
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
