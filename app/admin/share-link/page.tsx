"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { GoldButton } from "@/components/ui";
import { adminReports } from "@/lib/mock/admin-dashboard";
export default function ShareLinkPage() {
  return (
    <>
      <PageHeader eyebrow="Reports" title="Generated reports" action={<GoldButton to="/admin/analytics">New Report</GoldButton>} />
      <div className="grid gap-6 md:grid-cols-2">
        {adminReports.map((r) => (
          <Card key={r.title} className="group flex items-center justify-between transition-colors hover:bg-ivory/[0.07]">
            <div>
              <p className="font-serif text-2xl">{r.title}</p>
              <p className="mt-1 text-sm text-ivory/55">{r.desc}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gold/70">{r.date}</p>
            </div>
            <span className="text-2xl text-ivory/30 transition-colors group-hover:text-gold">↓</span>
          </Card>
        ))}
      </div>
    </>
  );
}
