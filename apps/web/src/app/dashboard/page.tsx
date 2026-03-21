"use client";

import React from "react";
import Link from "next/link";
import { FileText, Layers3, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Templates", value: "0", icon: FileText },
  { label: "Components", value: "0", icon: Layers3 },
  { label: "Clicks (7d)", value: "0", icon: BarChart3 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Overview
        </h1>
        <p className="mt-1 text-sm text-white/60">
          See your templates, reusable components, and link analytics at a glance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--landing-accent-dim)] text-[var(--landing-accent)]">
                <Icon className="size-4" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">{value}</p>
                <p className="text-xs text-white/60">{label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-6">
          <h2 className="text-lg font-semibold text-white">Recent templates</h2>
          <p className="mt-1 text-sm text-white/60">
            Templates you’re editing or exporting will show up here.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-white/15 py-10 text-center">
            <FileText className="size-10 text-white/30" />
            <p className="mt-3 text-sm font-medium text-white/80">
              No templates yet
            </p>
            <p className="mt-1 text-xs text-white/50">
              Create your first template in the editor.
            </p>
            <Button
              asChild
              className="mt-4"
              style={{
                backgroundColor: "var(--landing-accent)",
                color: "#000",
              }}
            >
              <Link href="/editor">
                New template
                <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-6">
          <h2 className="text-lg font-semibold text-white">Link analytics</h2>
          <p className="mt-1 text-sm text-white/60">
            We track clicks automatically by wrapping links created in the editor
            with Mailos tracking links on export—no snippet required.
          </p>
          <div className="mt-5 space-y-2 text-xs text-white/55">
            <p className="text-white/70">Coming soon:</p>
            <ul className="list-disc space-y-1 pl-4">
              <li>Top links by clicks (7 days)</li>
              <li>Device type + email client breakdown (when available)</li>
              <li>Per‑template clicks over time</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
