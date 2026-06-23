"use client";

import { PageHeader, Card } from "@/components/PortalLayout";
import { memberProfileDetails } from "@/lib/mock/member-dashboard";

export default function ProfilePage() {
  return (
    <>
      <PageHeader eyebrow="Profile" title="Account & preferences" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-gold to-sunrise font-serif text-4xl text-midnight">AV</div>
          <p className="mt-4 font-serif text-2xl">Amara Veil</p>
          <p className="text-sm text-ivory/50">Eagle · Member since 2025</p>
        </Card>
        <Card className="lg:col-span-2">
          <p className="mb-5 font-serif text-2xl">Details</p>
          <div className="grid gap-5 sm:grid-cols-2">
            {memberProfileDetails.map(([l, v]) => (
              <div key={l}>
                <p className="text-xs uppercase tracking-widest text-ivory/40">{l}</p>
                <p className="mt-1 text-ivory/85">{v}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
