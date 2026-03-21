"use client";

import React from "react";
import { Users } from "lucide-react";

export default function WorkspacesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Workspaces
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Manage organizations, members, and access to templates, components, and
          analytics.
        </p>
      </div>

      <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--landing-accent-dim)] text-[var(--landing-accent)]">
            <Users className="size-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Mailos</p>
            <p className="text-xs text-white/60">1 member • Owner</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/60">
          Workspace roles and invites will live here once auth is wired up.
        </p>
      </div>
    </div>
  );
}

