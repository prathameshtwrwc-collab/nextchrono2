"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { adminContentItems } from "@/lib/mock/admin-dashboard";
export default function SettingsPage() {
  return (
    <>
      <PageHeader eyebrow="Content Management" title="Editorial library" />
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ivory/10 text-left text-xs uppercase tracking-widest text-ivory/40">
              {["Title", "Type", "Status", "Updated"].map(h=><th key={h} className="px-6 py-4 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {adminContentItems.map((r, i) => (
              <tr key={i} className="border-b border-ivory/5 hover:bg-ivory/[0.03]">
                <td className="px-6 py-4 text-ivory/85">{r[0]}</td><td className="px-6 py-4 text-ivory/60">{r[1]}</td>
                <td className="px-6 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs ${r[2]==="Published"?"bg-emerald-400/15 text-emerald-300":r[2]==="Draft"?"bg-ivory/10 text-ivory/60":"bg-amber-400/15 text-amber-300"}`}>{r[2]}</span>
                </td>
                <td className="px-6 py-4 text-ivory/50">{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
