"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Settings,
  Layers3,
  BarChart3,
  Users,
  PlusCircle,
} from "lucide-react";
import Logo from "../shared/navbar-components/logo-main";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/templates", label: "Templates", icon: FileText },
  { href: "/dashboard/components", label: "Components", icon: Layers3 },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/workspaces", label: "Workspaces", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-56 flex-col border-r border-[var(--landing-border)] bg-[var(--landing-bg-elevated)]">
      <div className="flex h-14 items-center gap-2 border-b border-[var(--landing-border)] px-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-white hover:text-[var(--landing-accent)] transition-colors"
        >
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-white/10 text-[var(--landing-accent)]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--landing-border)] p-3">
        <Link
          href="/editor"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--landing-accent)] hover:bg-[var(--landing-accent-dim)] transition-colors"
        >
          <PlusCircle className="size-4 shrink-0" />
          New template
        </Link>
      </div>
    </aside>
  );
}
