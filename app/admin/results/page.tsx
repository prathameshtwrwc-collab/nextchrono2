"use client";

import { PageHeader, Card, Stat } from "@/components/PortalLayout";
import { Bars } from "@/components/charts";
import { adminAssessmentStats, adminCompletionData, adminRecentSubmissions } from "@/lib/mock/admin-dashboard";
export default function ResultsPage() {
  return (
    <>
      <PageHeader eyebrow="Assessments" title="Assessment pipeline" sub="Track completion across your organization." />
      <div className="grid gap-6 sm:grid-cols-3">
        {adminAssessmentStats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
      <Card className="mt-6">
        <p className="mb-4 font-serif text-2xl">Completions per week</p>
        <Bars data={adminCompletionData} h={150} color="#354a82" />
      </Card>
      <Card className="mt-6">
        <p className="mb-4 font-serif text-2xl">Recent submissions</p>
        {adminRecentSubmissions.map((r) => (
          <div key={r[0]} className="flex items-center justify-between border-b border-ivory/5 py-3 last:border-0">
            <span className="text-ivory/80">{r[0]}</span><span className="text-sm text-ivory/55">{r[1]}</span><span className="text-xs text-gold">{r[2]}</span>
          </div>
        ))}
      </Card>
    </>
  );
}
