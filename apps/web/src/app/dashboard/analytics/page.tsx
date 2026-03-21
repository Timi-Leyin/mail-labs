"use client";

import React from "react";
import { BarChart3, MousePointerClick, Monitor, Smartphone } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Click analytics for links created in the editor. We automatically wrap
          links on export and redirect to the original URL—no snippet required.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--landing-accent-dim)] text-[var(--landing-accent)]">
              <MousePointerClick className="size-4" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">0</p>
              <p className="text-xs text-white/60">Clicks (7d)</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/70">
              <Monitor className="size-4" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">—</p>
              <p className="text-xs text-white/60">Desktop</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/70">
              <Smartphone className="size-4" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">—</p>
              <p className="text-xs text-white/60">Mobile</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="size-4 text-white/60" />
          <h2 className="text-lg font-semibold text-white">Top links</h2>
        </div>
        <p className="mt-1 text-sm text-white/60">
          This will list the most-clicked links across your exported templates.
        </p>

        <div className="mt-6 overflow-hidden rounded-lg border border-dashed border-white/15">
          <div className="grid grid-cols-[minmax(0,1fr)_110px] bg-black/30 px-4 py-2 text-xs text-white/50">
            <span>Link</span>
            <span className="text-right">Clicks</span>
          </div>
          <div className="px-4 py-10 text-center text-sm text-white/50">
            No data yet
          </div>
        </div>

        <p className="mt-4 text-xs text-white/45">
          We’ll also show device type and email client when available from the
          request headers.
        </p>
      </div>
    </div>
  );
}

