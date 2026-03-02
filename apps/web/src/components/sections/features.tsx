"use client";

import React from "react";
import GradientText from "../anims/gradient-text";
import {
  LayoutTemplate,
  MousePointerClick,
  Send,
  Palette,
  Smartphone,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: LayoutTemplate,
    title: "Drag & drop builder",
    description:
      "Arrange blocks visually. Add text, images, buttons, and dividers with a single click—no HTML or CSS.",
  },
  {
    icon: Palette,
    title: "Beautiful templates",
    description:
      "Start from polished templates and customize colors, fonts, and spacing to match your brand.",
  },
  {
    icon: Smartphone,
    title: "Responsive by default",
    description:
      "Every email looks great on desktop, tablet, and mobile. We handle breakpoints so you don’t have to.",
  },
  {
    icon: MousePointerClick,
    title: "One-click send",
    description:
      "Connect your SMTP or use our delivery. Schedule or send immediately to your list.",
  },
  {
    icon: Zap,
    title: "Fast delivery",
    description:
      "Optimized for inbox placement. Track opens and clicks so you know what works.",
  },
  {
    icon: Send,
    title: "No lock-in",
    description:
      "Export HTML anytime. Your designs and lists stay yours. No vendor lock-in.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative border-t border-[var(--landing-border)] py-20 sm:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center lg:max-w-none lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--landing-border)] bg-[rgba(255,255,255,0.02)] px-3 py-1 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--landing-accent)]" />
            Builder, delivery & insights
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything about email,
            <GradientText
              className="ml-1 -mb-2 inline-block"
              colors={["#fbbf77", "#d4a574", "#f97316", "#e5c08a"]}
              animationSpeed={5}
              direction="diagonal"
              pauseOnHover={true}
            >
              beautifully designed
            </GradientText>
          </h2>
          <p className="mt-4 max-w-2xl text-balance text-base text-white/75 sm:text-lg">
            Design, preview, and send production-ready emails in one place. No
            HTML. No broken layouts. Just a calm, visual workspace built for
            teams that ship fast.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
          <div className="space-y-8">
            <h3 className="text-base sm:text-lg font-semibold uppercase tracking-[0.2em] text-white/50">
              How it fits into your day
            </h3>
            <ol className="relative space-y-6 before:absolute before:left-[0.9rem] before:top-0 before:h-full before:w-px before:bg-white/10">
              {features.map((feature, index) => (
                <li
                  key={feature.title}
                  className="relative flex gap-4 pl-12"
                >
                  <div className="absolute left-0 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--landing-accent)]/70 bg-[rgba(10,10,10,0.95)] text-[10px] font-semibold text-[var(--landing-accent)] shadow-[0_0_0_1px_rgba(0,0,0,0.6)]">
                    0{index + 1}
                  </div>
                  <div className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[var(--landing-accent-dim)] text-[var(--landing-accent)]">
                    <feature.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-white/50">
                      {index === 0 && "Design"}
                      {index === 1 && "Start fast"}
                      {index === 2 && "Stay consistent"}
                      {index === 3 && "Send"}
                      {index === 4 && "Deliver"}
                      {index === 5 && "Own your work"}
                    </p>
                    <h3 className="mt-1 text-base sm:text-lg font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base leading-relaxed text-white/80">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="space-y-6 rounded-2xl border border-[var(--landing-border)] bg-[rgba(8,8,8,0.96)] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
            <div>
              <h3 className="text-base sm:text-lg font-semibold uppercase tracking-[0.2em] text-white/50">
                Built for teams
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/80">
                Mailos keeps design, content, and delivery in one calm surface,
                so everyone can work in the same place instead of passing HTML
                files around.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">
                  Time to first send
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  &lt; 10 min
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Start from a template, hit send same session.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">
                  Design debt
                </p>
                <p className="mt-1 text-lg font-semibold text-white">0 diffs</p>
                <p className="mt-1 text-xs text-white/70">
                  What you see in the builder is what lands in the inbox.
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-xs text-white/70">
              <li className="flex items-center gap-2">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Immediate visual feedback for every change.
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--landing-accent)]" />
                Safe to share with anyone on your team.
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-sky-400" />
                Ready to plug into your existing sending stack.
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
