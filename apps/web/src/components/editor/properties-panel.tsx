"use client";

import React from "react";

export default function PropertiesPanel() {
  return (
    <aside className="flex w-96 shrink-0 flex-col border-l border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-4">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">
        Properties
      </h2>
      <p className="mt-4 text-sm text-white/40">
        Select a block in the canvas to edit its content and styles.
      </p>
      <div className="mt-6 space-y-4">
        <div>
          <label className="block text-xs font-medium text-white/60">
            Block type
          </label>
          <p className="mt-1 text-sm text-white/80">—</p>
        </div>
        <div>
          <label className="block text-xs font-medium text-white/60">
            Content
          </label>
          <p className="mt-1 text-sm text-white/80">—</p>
        </div>
      </div>
    </aside>
  );
}
