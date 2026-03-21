"use client";

import React from "react";
import { FileText } from "lucide-react";

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Templates
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Reusable email templates to start from.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[var(--landing-bg-elevated)] py-16 text-center">
        <FileText className="size-12 text-white/30" />
        <p className="mt-4 text-sm font-medium text-white/80">No templates yet</p>
        <p className="mt-1 text-xs text-white/50">
          Templates you save will appear here.
        </p>
      </div>
    </div>
  );
}
