"use client";

import React from "react";
import Link from "next/link";
import { Layers3, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ComponentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Components
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Reusable sections you can drop into any template (hero, footer,
            pricing, etc).
          </p>
        </div>
        <Button
          asChild
          style={{ backgroundColor: "var(--landing-accent)", color: "#000" }}
        >
          <Link href="/editor" className="gap-2">
            <PlusCircle className="size-4" />
            New component
          </Link>
        </Button>
      </div>

      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[var(--landing-bg-elevated)] py-16 text-center">
        <Layers3 className="size-12 text-white/30" />
        <p className="mt-4 text-sm font-medium text-white/80">
          No components yet
        </p>
        <p className="mt-1 max-w-md text-xs text-white/50">
          Save a section from the editor to reuse it across templates.
        </p>
        <Button
          asChild
          variant="outline"
          className="mt-4 border-white/20 text-white hover:bg-white/10"
        >
          <Link href="/editor">Open editor</Link>
        </Button>
      </div>
    </div>
  );
}

