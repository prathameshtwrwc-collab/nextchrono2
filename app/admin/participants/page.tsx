"use client";

import { PageHeader, Card, Stat } from "@/components/PortalLayout";
import { GoldButton } from "@/components/ui";
import { adminUsers } from "@/lib/mock/admin-dashboard";
export default function ParticipantsPage() {
  const rows = adminUsers;
  return (
    <>
      <PageHeader eyebrow="User Management" title="Members" sub="2,418 members · 7 shown" action={<GoldButton to="/admin/results">Invite Members</GoldButton>} />
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ivory/10 text-left text-xs uppercase tracking-widest text-ivory/40">
              {["Member", "Chronotype", "Score", "Status", "Last active", ""].map((h) => <th key={h} className="px-6 py-4 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-ivory/5 transition-colors hover:bg-ivory/[0.03]">
                <td className="px-6 py-4"><div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-royal to-elegant text-xs">{r[0].split(" ").map(n=>n[0]).join("")}</span>{r[0]}</div></td>
                <td className="px-6 py-4 text-ivory/70">{r[1]}</td>
                <td className="px-6 py-4 font-semibold text-gold">{r[2]}</td>
                <td className="px-6 py-4"><span className={`rounded-full px-2.5 py-1 text-xs ${r[3] === "Active" ? "bg-emerald-400/15 text-emerald-300" : "bg-amber-400/15 text-amber-300"}`}>{r[3]}</span></td>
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
