"use client";

import React from "react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Manage your account and preferences.
        </p>
      </div>

      <div className="rounded-xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-6">
        <h2 className="text-sm font-medium text-white">Account</h2>
        <p className="mt-2 text-sm text-white/60">
          Account settings and connected providers (GitHub, Google) will be
          configurable here once auth is wired up.
        </p>
      </div>
    </div>
  );
}
