"use client";

import { PortalLayout, PageHeader, Card, Stat } from "@/components/PortalLayout";
import { MiniLine, Bars, Ring } from "@/components/charts";
import { CircadianOrbit } from "@/components/CircadianOrbit";
import { GoldButton } from "@/components/ui";
import { memberNavItems, memberUser } from "@/lib/mock/member-dashboard";

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalLayout
      nav={memberNavItems}
      badge="Member"
      badgeColor="bg-gold/20 text-gold"
      user={memberUser}
      switcher={[{ label: "Admin", to: "/admin" }, { label: "System", to: "/super" }]}
    >
      {children}
    </PortalLayout>
  );
}
