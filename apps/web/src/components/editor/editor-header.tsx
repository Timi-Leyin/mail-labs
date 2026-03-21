"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Eye, Download, Monitor, Tablet, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Viewport = "desktop" | "tablet" | "mobile";

const viewportOptions: { id: Viewport; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "tablet", label: "Tablet", icon: Tablet },
  { id: "mobile", label: "Mobile", icon: Smartphone },
];

export default function EditorHeader() {
  const [title, setTitle] = useState("Untitled email");
  const [viewport, setViewport] = useState<Viewport>("desktop");

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] px-4">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="size-4" />
          Dashboard
        </Link>
        <span className="text-white/30">/</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-transparent text-sm font-medium text-white placeholder-white/40 outline-none min-w-[120px] max-w-[260px]"
          placeholder="Untitled email"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-1 py-0.5">
          {viewportOptions.map(({ id, label, icon: Icon }) => {
            const isActive = viewport === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setViewport(id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs",
                  isActive
                    ? "bg-white text-black"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="size-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-white/80 hover:text-white hover:bg-white/10 gap-1.5"
          >
            <Save className="size-4" />
            Save
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white/80 hover:text-white hover:bg-white/10 gap-1.5"
          >
            <Eye className="size-4" />
            Preview
          </Button>
          <Button
            size="sm"
            className="gap-1.5"
            style={{
              backgroundColor: "var(--landing-accent)",
              color: "#000",
            }}
          >
            <Download className="size-4" />
            Export
          </Button>
        </div>
      </div>
    </header>
  );
}
