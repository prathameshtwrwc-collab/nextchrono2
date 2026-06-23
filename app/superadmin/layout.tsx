"use client";

import { PortalLayout } from "@/components/PortalLayout";
import { superadminNavItems, superadminUser } from "@/lib/mock/superadmin-dashboard";

export default function SuperadminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalLayout
      nav={superadminNavItems}
      badge="Super"
      badgeColor="bg-gradient-to-r from-gold to-sunrise text-midnight"
      user={superadminUser}
      switcher={[{ label: "Member", to: "/member" }, { label: "Admin", to: "/admin" }]}
    >
      {children}
    </PortalLayout>
  );
}
