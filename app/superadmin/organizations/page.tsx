"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { GoldButton } from "@/components/ui";
import { superadminOrgs } from "@/lib/mock/superadmin-dashboard";
export default function OrgsPage() {
  const rows = superadminOrgs;
  return (
    <>
      <PageHeader eyebrow="Organizations" title="Client organizations" sub="312 organizations · 6 shown" action={<GoldButton to="/superadmin/users">Onboard Org</GoldButton>} />
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ivory/10 text-left text-xs uppercase tracking-widest text-ivory/40">
              {["Organization", "Plan", "Members", "Health", "Region", ""].map(h=><th key={h} className="px-6 py-4 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-ivory/5 hover:bg-ivory/[0.03]">
                <td className="px-6 py-4 text-ivory/85">{r[0]}</td>
                <td className="px-6 py-4"><span className="rounded-full border border-ivory/15 px-2.5 py-1 text-xs text-ivory/60">{r[1]}</span></td>
                <td className="px-6 py-4 font-semibold text-gold">{r[2]}</td>
                <td className="px-6 py-4"><span className={`rounded-full px-2.5 py-1 text-xs ${r[3]==="Healthy"?"bg-emerald-400/15 text-emerald-300":"bg-amber-400/15 text-amber-300"}`}>{r[3]}</span></td>
                <td className="px-6 py-4 text-ivory/50">{r[4]}</td>
                <td className="px-6 py-4 text-right text-ivory/40">⋯</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
