"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import MainHeader from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  LayoutTemplate,
  Search,
  Palette,
  LayoutGrid,
  Check,
  ArrowRight,
  X,
} from "lucide-react";
import {
  templates,
  TEMPLATE_CATEGORIES,
  type Template,
  type TemplateCategory,
} from "@/data/templates";

function filterTemplates(
  list: Template[],
  query: string,
  category: TemplateCategory | ""
): Template[] {
  const q = query.trim().toLowerCase();
  return list.filter((t) => {
    const matchQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      t.category.toLowerCase().includes(q);
    const matchCategory = !category || t.category === category;
    return matchQuery && matchCategory;
  });
}

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<TemplateCategory | "">("");
  const [selected, setSelected] = useState<Template | null>(null);

  const filtered = useMemo(
    () => filterTemplates(templates, search, category),
    [search, category]
  );

  return (
    <main className="landing-page min-h-screen flex flex-col">
      <MainHeader />
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center mb-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--landing-border)] bg-[rgba(255,255,255,0.02)] px-3 py-1 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-white/55">
            <LayoutTemplate className="h-3.5 w-3.5" />
            Start from a design
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Email templates
          </h1>
          <p className="mt-3 text-base text-white/70 sm:text-lg">
            Search and preview templates. Use any template in the editor to customize and send.
          </p>
        </div>

        {/* Search + category */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-center mb-10">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <input
              type="search"
              placeholder="Search by name, tag, or category…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[var(--landing-border)] bg-[rgba(255,255,255,0.03)] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[var(--landing-accent)]/50"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory((e.target.value || "") as TemplateCategory | "")}
            className="rounded-xl border border-[var(--landing-border)] bg-[rgba(255,255,255,0.03)] px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--landing-accent)]/50"
          >
            <option value="">All categories</option>
            {TEMPLATE_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {/* Results count */}
        <p className="text-sm text-white/50 mb-6">
          {filtered.length} template{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => setSelected(template)}
              className="group text-left rounded-2xl border border-[var(--landing-border)] bg-[rgba(8,8,8,0.8)] overflow-hidden transition duration-200 hover:border-[var(--landing-accent)]/50 hover:bg-[rgba(12,12,12,0.9)]"
            >
              <div className="aspect-[4/3] bg-[rgba(255,255,255,0.04)] flex items-center justify-center">
                {template.previewUrl ? (
                  <img
                    src={template.previewUrl}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <LayoutGrid className="h-12 w-12 text-white/20 group-hover:text-[var(--landing-accent)]/40 transition-colors" />
                )}
              </div>
              <div className="p-4">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--landing-accent)]">
                  {template.category}
                </span>
                <h2 className="mt-1 text-base font-semibold text-white">
                  {template.name}
                </h2>
                <p className="mt-1 text-sm text-white/60 line-clamp-2">
                  {template.description}
                </p>
                <span className="mt-2 inline-flex items-center text-xs text-white/50 group-hover:text-[var(--landing-accent)]">
                  View design details
                  <ArrowRight className="ml-1 h-3 w-3" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[var(--landing-border)] bg-[rgba(255,255,255,0.02)] py-16 text-center">
            <Search className="mx-auto h-10 w-10 text-white/30" />
            <p className="mt-3 text-sm font-medium text-white/70">No templates match your search</p>
            <p className="mt-1 text-xs text-white/50">Try a different query or category.</p>
          </div>
        )}
      </div>

      {/* Detail modal */}
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        className="relative z-50"
      >
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          aria-hidden="true"
          onClick={() => setSelected(null)}
        />
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 pointer-events-none">
          <DialogPanel className="pointer-events-auto flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--landing-border)] bg-[var(--landing-bg-elevated)] shadow-2xl">
            {selected && (
              <>
                <div className="flex items-center justify-between border-b border-[var(--landing-border)] p-4">
                  <DialogTitle className="text-lg font-semibold text-white">
                    {selected.name}
                  </DialogTitle>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                  <p className="text-sm text-white/70">{selected.description}</p>
                  <div className="aspect-[4/3] rounded-xl bg-[rgba(255,255,255,0.04)] flex items-center justify-center">
                    {selected.previewUrl ? (
                      <img
                        src={selected.previewUrl}
                        alt=""
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <LayoutGrid className="h-14 w-14 text-white/20" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60 mb-3">
                      Design details
                    </h3>
                    <dl className="grid gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <LayoutGrid className="h-4 w-4 text-[var(--landing-accent)]" />
                        <dt className="text-white/50">Layout</dt>
                        <dd className="text-white capitalize">
                          {selected.design.layout.replace("-", " ")}
                        </dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <Palette className="h-4 w-4 text-[var(--landing-accent)]" />
                        <dt className="text-white/50">Primary color</dt>
                        <dd className="flex items-center gap-2">
                          <span
                            className="h-4 w-4 rounded border border-white/20"
                            style={{ backgroundColor: selected.design.primaryColor }}
                          />
                          <span className="text-white font-mono text-xs">
                            {selected.design.primaryColor}
                          </span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-white/50 mb-1">Blocks</dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {selected.design.blocks.map((block) => (
                            <span
                              key={block}
                              className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-xs text-white/80"
                            >
                              <Check className="h-3 w-3 text-emerald-400" />
                              {block}
                            </span>
                          ))}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-white/50 mb-1">Best for</dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {selected.design.bestFor.map((use) => (
                            <span
                              key={use}
                              className="rounded-md border border-[var(--landing-border)] bg-[rgba(255,255,255,0.03)] px-2 py-0.5 text-xs text-white/70"
                            >
                              {use}
                            </span>
                          ))}
                        </dd>
                      </div>
                      <div className="text-white/50">
                        <dt>Sections</dt>
                        <dd className="text-white">{selected.design.sections}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
                <div className="border-t border-[var(--landing-border)] p-4 flex justify-end gap-3">
                  <Button
                    variant="outline"
                    className="border-[var(--landing-border)] text-white hover:bg-white/10"
                    onClick={() => setSelected(null)}
                  >
                    Close
                  </Button>
                  <Button
                    asChild
                    className="text-black hover:opacity-95"
                    style={{
                      backgroundColor: "var(--landing-accent)",
                      boxShadow: "0 4px 14px var(--landing-accent-dim)",
                    }}
                  >
                    <Link href={`/editor?template=${selected.id}`}>
                      Use this template
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </DialogPanel>
        </div>
      </Dialog>

      <Footer />
    </main>
  );
}
