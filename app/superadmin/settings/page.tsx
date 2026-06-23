"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { GoldButton } from "@/components/ui";
import { superadminSettings } from "@/lib/mock/superadmin-dashboard";
export default function SettingsPage() {
  return (
    <>
      <PageHeader eyebrow="Settings" title="Platform settings" />
      <Card>
        <div className="grid gap-6 sm:grid-cols-2">
          {superadminSettings.map(([l, v]) => (
            <div key={l}>
              <p className="text-xs uppercase tracking-widest text-ivory/40">{l}</p>
              <p className="mt-1 text-ivory/85">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-8"><GoldButton to="/superadmin">Save Changes</GoldButton></div>
      </Card>
    </>
  );
}
