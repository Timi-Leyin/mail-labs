"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Play, Pause, Plus } from "lucide-react";

const RULER_TICKS = [0, 25, 50, 75, 100];
const TRACKS = [
  { id: "opacity", label: "Opacity" },
  { id: "transform", label: "Transform" },
];
// Placeholder keyframes: trackId -> list of percentages
const PLACEHOLDER_KEYFRAMES: Record<string, number[]> = {
  opacity: [0, 50, 100],
  transform: [25, 75],
};

export default function AnimationKeyframePanel() {
  const [isOpen, setIsOpen] = useState(true);
  const [playhead, setPlayhead] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex shrink-0 flex-col border-t border-[var(--landing-border)] bg-[var(--landing-bg-elevated)]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-9 items-center justify-between gap-2 px-4 text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
          Animation timeline
        </span>
        {isOpen ? (
          <ChevronDown className="size-4 text-white/50" />
        ) : (
          <ChevronUp className="size-4 text-white/50" />
        )}
      </button>

      {isOpen && (
        <div className="flex flex-col border-t border-[var(--landing-border)]">
          {/* Toolbar: duration + playback */}
          <div className="flex items-center gap-3 border-b border-[var(--landing-border)] px-3 py-2">
            <button
              type="button"
              className="flex items-center justify-center rounded p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              title="Play"
            >
              {isPlaying ? (
                <Pause className="size-4" />
              ) : (
                <Play className="size-4" />
              )}
            </button>
            <span className="text-[11px] tabular-nums text-white/50">
              {playhead}%
            </span>
            <div className="h-1 flex-1 max-w-[80px] rounded-full bg-white/15" />
            <span className="text-[11px] text-white/45">1s</span>
            <button
              type="button"
              className="flex items-center gap-1 rounded border border-[var(--landing-border)] bg-black/40 px-2 py-1 text-[11px] text-white/70 hover:bg-white/5 transition-colors"
            >
              <Plus className="size-3" />
              Keyframe
            </button>
          </div>

          {/* Timeline grid: ruler + tracks */}
          <div className="flex min-h-0">
            {/* Track labels */}
            <div className="flex w-24 shrink-0 flex-col border-r border-[var(--landing-border)] bg-black/20">
              <div className="h-6 shrink-0" />
              {TRACKS.map((track) => (
                <div
                  key={track.id}
                  className="flex h-8 items-center border-t border-[var(--landing-border)] px-2"
                >
                  <span className="truncate text-[11px] text-white/60">
                    {track.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Ruler + track area */}
            <div className="relative flex-1 overflow-x-auto overflow-y-hidden">
              {/* Time ruler */}
              <div className="relative flex h-6 shrink-0 items-end border-b border-[var(--landing-border)] bg-black/30">
                {RULER_TICKS.map((t) => (
                  <div
                    key={t}
                    className="absolute top-0 flex flex-col items-center"
                    style={{ left: `${t}%` }}
                  >
                    <div className="h-2 w-px bg-white/35" />
                    <span className="mt-0.5 text-[10px] tabular-nums text-white/45">
                      {t}%
                    </span>
                  </div>
                ))}
              </div>

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 z-10 w-px bg-[var(--landing-accent)] pointer-events-none"
                style={{ left: `${playhead}%` }}
              >
                <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[var(--landing-accent)]" />
              </div>

              {/* Tracks with keyframes */}
              {TRACKS.map((track) => (
                <div
                  key={track.id}
                  className="relative flex h-8 items-center border-t border-[var(--landing-border)] bg-black/20"
                >
                  {RULER_TICKS.filter((t) => t > 0 && t < 100).map((t) => (
                    <div
                      key={t}
                      className="absolute top-0 h-full w-px bg-white/10"
                      style={{ left: `${t}%` }}
                    />
                  ))}
                  {(PLACEHOLDER_KEYFRAMES[track.id] ?? []).map((percent) => (
                    <div
                      key={`${track.id}-${percent}`}
                      className="absolute z-[1] -translate-x-1/2 cursor-pointer rounded-sm border border-[var(--landing-accent)] bg-[var(--landing-accent)]/20 p-0.5 hover:bg-[var(--landing-accent)]/30 transition-colors"
                      style={{ left: `${percent}%` }}
                      title={`${percent}%`}
                    >
                      <div className="size-1.5 rotate-45 bg-[var(--landing-accent)]" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
