"use client";

import React, { useState } from "react";
import {
  Type,
  AlignLeft,
  Image,
  MousePointerClick,
  Minus,
  Space,
  LayoutTemplate,
  Palette,
  Smartphone,
  Send,
  List,
  Quote,
  BarChart3,
  Info,
  Code,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

type LibraryGroup = "blocks" | "components" | "templates";

const libraryItems: {
  type: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group: LibraryGroup;
}[] = [
  // Primitive blocks
  { type: "heading", label: "Heading", icon: Type, group: "blocks" },
  { type: "text", label: "Text", icon: AlignLeft, group: "blocks" },
  { type: "image", label: "Image", icon: Image, group: "blocks" },
  { type: "button", label: "Button", icon: MousePointerClick, group: "blocks" },
  { type: "divider", label: "Divider", icon: Minus, group: "blocks" },
  { type: "spacer", label: "Spacer", icon: Space, group: "blocks" },
  { type: "list", label: "List", icon: List, group: "blocks" },
  { type: "code", label: "Code block", icon: Code, group: "blocks" },

  // Higher-level components
  { type: "hero", label: "Hero", icon: LayoutTemplate, group: "components" },
  { type: "columns", label: "Columns", icon: Smartphone, group: "components" },
  { type: "logo", label: "Logo", icon: Palette, group: "components" },
  { type: "social", label: "Social links", icon: Send, group: "components" },
  { type: "badge-row", label: "Badges", icon: Info, group: "components" },
  { type: "stats", label: "Stats", icon: BarChart3, group: "components" },
  { type: "testimonial", label: "Testimonial", icon: Quote, group: "components" },
  // Templates will be wired later – UI placeholder only for now
];

export default function BlockPalette() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<LibraryGroup>("blocks");

  const filteredItems = libraryItems.filter(
    (item) =>
      item.group === group &&
      item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <aside className="flex w-[26rem] flex-col border-r border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] p-4 gap-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-white/50">
            Library
          </h2>
          <div className="flex gap-1 rounded-full border border-white/10 bg-black/40 p-0.5 text-[11px] text-white/60">
            <button
              type="button"
              onClick={() => setGroup("blocks")}
              className={cn(
                "rounded-full px-2 py-0.5",
                group === "blocks" && "bg-white text-black"
              )}
            >
              Blocks
            </button>
            <button
              type="button"
              onClick={() => setGroup("components")}
              className={cn(
                "rounded-full px-2 py-0.5",
                group === "components" && "bg-white text-black"
              )}
            >
              Components
            </button>
            <button
              type="button"
              onClick={() => setGroup("templates")}
              className={cn(
                "rounded-full px-2 py-0.5",
                group === "templates" && "bg-white text-black"
              )}
            >
              Templates
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/12 bg-black/55 px-3 py-2 text-sm text-white/70">
          <Search className="size-4 text-white/45" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blocks…"
            className="w-full bg-transparent text-[13px] text-white placeholder:text-white/35 outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        {group === "templates" ? (
          <div className="mt-6 px-1 text-xs text-white/45">
            No templates yet. Saved templates will appear here.
          </div>
        ) : (
        <div className="grid grid-cols-2 gap-2">
          {filteredItems.map(({ type, label, icon: Icon }) => (
          <button
            key={type}
            type="button"
            className={cn(
              "group w-full rounded-xl border border-[var(--landing-border)] bg-[rgba(8,8,8,0.96)] px-3 py-3 text-left text-xs text-white/70",
              "hover:border-[var(--landing-accent)] hover:bg-white/5 hover:text-white transition-colors"
            )}
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/5 text-white/75">
                <Icon className="size-3.5 shrink-0" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em]">
                {label}
              </span>
            </div>

            {/* Preview box */}
            <div className="rounded-md border border-white/10 bg-black/40 p-2">
              {type === "heading" && (
                <div className="space-y-1.5">
                  <div className="h-2.5 w-3/4 rounded-sm bg-white/70" />
                  <div className="h-1.5 w-1/2 rounded-sm bg-white/20" />
                </div>
              )}
              {type === "text" && (
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded-sm bg-white/30" />
                  <div className="h-1.5 w-11/12 rounded-sm bg-white/20" />
                  <div className="h-1.5 w-10/12 rounded-sm bg-white/10" />
                </div>
              )}
              {type === "image" && (
                <div className="flex h-16 items-center justify-center rounded-md border border-dashed border-white/25 bg-black/40 text-[10px] text-white/50">
                  IMG
                </div>
              )}
              {type === "button" && (
                <div className="flex justify-center">
                  <span className="inline-flex items-center rounded-full bg-white text-[10px] font-medium text-black px-3 py-1">
                    Button
                  </span>
                </div>
              )}
              {type === "divider" && (
                <div className="flex items-center justify-center">
                  <div className="h-px w-5/6 bg-white/40" />
                </div>
              )}
              {type === "spacer" && (
                <div className="flex flex-col items-center gap-1 text-[10px] text-white/40">
                  <div className="h-2 w-2 rounded-sm bg-white/25" />
                  <span>Space</span>
                </div>
              )}
              {type === "hero" && (
                <div className="space-y-2">
                  <div className="h-10 w-full rounded-sm bg-white/15" />
                  <div className="space-y-1">
                    <div className="h-1.5 w-4/5 rounded-sm bg-white/40" />
                    <div className="h-1.5 w-3/5 rounded-sm bg-white/20" />
                  </div>
                </div>
              )}
              {type === "columns" && (
                <div className="flex gap-1.5">
                  <div className="h-10 w-1/2 rounded-sm bg-white/15" />
                  <div className="h-10 w-1/2 rounded-sm bg-white/10" />
                </div>
              )}
              {type === "logo" && (
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-black">
                    @
                  </div>
                  <div className="h-2 w-12 rounded-sm bg-white/50" />
                </div>
              )}
              {type === "social" && (
                <div className="flex gap-1.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/70 text-[9px] font-medium text-black">
                    X
                  </span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[9px] font-medium text-white/80">
                    in
                  </span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[9px] font-medium text-white/70">
                    @
                  </span>
                </div>
              )}
              {type === "list" && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-white/60" />
                    <div className="h-1.5 w-4/5 rounded-sm bg-white/35" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-white/40" />
                    <div className="h-1.5 w-3/5 rounded-sm bg-white/25" />
                  </div>
                </div>
              )}
              {type === "badge-row" && (
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium text-white/80">
                    New
                  </span>
                  <span className="rounded-full bg-white/8 px-2 py-0.5 text-[9px] font-medium text-white/70">
                    Update
                  </span>
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[9px] font-medium text-white/60">
                    Sale
                  </span>
                </div>
              )}
              {type === "stats" && (
                <div className="grid grid-cols-2 gap-1.5 text-[9px] text-white/80">
                  <div className="rounded-md bg-white/5 p-1.5">
                    <div className="text-xs font-semibold text-white">45%</div>
                    <div className="mt-0.5 h-1 w-6 rounded-sm bg-white/25" />
                  </div>
                  <div className="rounded-md bg-white/5 p-1.5">
                    <div className="text-xs font-semibold text-white">12%</div>
                    <div className="mt-0.5 h-1 w-6 rounded-sm bg-white/15" />
                  </div>
                </div>
              )}
              {type === "testimonial" && (
                <div className="space-y-1 text-[9px] text-white/70">
                  <div className="h-1.5 w-5/6 rounded-sm bg-white/30" />
                  <div className="h-1.5 w-4/6 rounded-sm bg-white/20" />
                  <div className="mt-1 h-1.5 w-2/6 rounded-sm bg-white/35" />
                </div>
              )}
              {type === "code" && (
                <div className="rounded-md bg-black/70 p-1.5 text-[9px] font-mono text-emerald-200">
                  {"<Section>"}
                  <span className="text-emerald-400">…</span>
                  {"</Section>"}
                </div>
              )}
            </div>
          </button>
        ))}
        </div>
        )}
      </div>
    </aside>
  );
}
