"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { GoldButton } from "@/components/ui";
import { superadminAdmins } from "@/lib/mock/superadmin-dashboard";
export default function UsersPage() {
  const rows = superadminAdmins;
  return (
    <>
      <PageHeader eyebrow="Admin Management" title="Platform administrators" action={<GoldButton to="/superadmin/organizations">Add Admin</GoldButton>} />
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ivory/10 text-left text-xs uppercase tracking-widest text-ivory/40">
              {["Admin", "Organization", "Role", "Status", ""].map(h=><th key={h} className="px-6 py-4 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-ivory/5 hover:bg-ivory/[0.03]">
                <td className="px-6 py-4"><div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gold to-sunrise text-xs text-midnight">{r[0].split(" ").slice(-1)[0][0]}</span>{r[0]}</div></td>
                <td className="px-6 py-4 text-ivory/70">{r[1]}</td><td className="px-6 py-4 text-ivory/60">{r[2]}</td>
                <td className="px-6 py-4"><span className={`rounded-full px-2.5 py-1 text-xs ${r[3]==="Active"?"bg-emerald-400/15 text-emerald-300":"bg-ivory/10 text-ivory/60"}`}>{r[3]}</span></td>
                <td className="px-6 py-4 text-right text-ivory/40">⋯</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
