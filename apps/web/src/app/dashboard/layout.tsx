"use client";

import React from "react";
import { usePathname } from "next/navigation";
import DashboardSidebar from "@/components/dashboard/sidebar";
import UserMenu from "@/components/shared/navbar-components/user-menu";

const ORG_NAME = "Mailos";

function getSectionLabel(pathname: string): string {
  if (pathname.startsWith("/dashboard/templates")) return "Templates";
  if (pathname.startsWith("/dashboard/components")) return "Components";
  if (pathname.startsWith("/dashboard/analytics")) return "Analytics";
  if (pathname.startsWith("/dashboard/workspaces")) return "Workspaces";
  if (pathname.startsWith("/dashboard/settings")) return "Settings";
  return "Overview";
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const section = getSectionLabel(pathname || "");

  return (
    <div className="landing-page flex h-screen overflow-hidden">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] px-6">
          <div className="flex items-center gap-2 text-sm text-white/60">
            <span>Dashboard</span>
            <span className="text-white/30">/</span>
            <span>{ORG_NAME}</span>
            <span className="text-white/30">/</span>
            <span className="text-white/90">{section}</span>
          </div>
          <UserMenu />
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
