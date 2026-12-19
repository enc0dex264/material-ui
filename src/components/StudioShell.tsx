"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AppShell, Badge, type NavItem } from "@/components/ui";

const NAV_ITEMS: NavItem[] = [
  { label: "Workspace Demo", href: "/", icon: "space_dashboard" },
  { label: "Components", href: "/components", icon: "widgets", badge: "24" },
  { label: "Tokens & Icons", href: "/tokens", icon: "palette" },
  { label: "App Patterns", href: "/patterns", icon: "auto_awesome_mosaic" },
];

export function StudioShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <AppShell
      appName="Material Studio"
      appSubtitle="Enterprise M3 Design System"
      navItems={NAV_ITEMS}
      primaryAction={{
        label: "AI Studio Pattern",
        icon: "edit_square",
        onClick: () => router.push("/patterns"),
      }}
      topBarSlot={
        <Badge tone="secondary" dot>
          M3 · Blue / Teal
        </Badge>
      }
    >
      {children}
    </AppShell>
  );
}
