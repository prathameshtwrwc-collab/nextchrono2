"use client";

import { PortalLayout, PageHeader, Card, Stat } from "@/components/PortalLayout";
import { MiniLine, Bars } from "@/components/charts";
import { GoldButton } from "@/components/ui";
import { adminNavItems, adminUser } from "@/lib/mock/admin-dashboard";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalLayout
      nav={adminNavItems}
      badge="Admin"
      badgeColor="bg-elegant/40 text-champagne"
      user={adminUser}
      switcher={[{ label: "Member", to: "/member" }, { label: "System", to: "/super" }]}
    >
      {children}
    </PortalLayout>
  );
}
