"use client";

import React from "react";

const items = [
  {
    badge: "Developers",
    title: "Ship emails without the HTML headache",
    body: "Export clean HTML, plug into your stack, or hand off to design—no more wrestling with tables and Outlook hacks.",
  },
  {
    badge: "Designers",
    title: "Design in a real canvas, not code",
    body: "Control typography, spacing, and layout visually. What you see is what lands in the inbox—no dev handoff required.",
  },
  {
    badge: "Marketers",
    title: "Send campaigns without waiting on anyone",
    body: "Build, preview, and ship newsletters and campaigns yourself. No tickets, no back-and-forth—just hit send.",
  },
];

const UseCases = () => {
  return (
    <section className="border-t border-[var(--landing-border)] py-16 sm:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-white/55">
            WHO MAILOS IS FOR
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Built for teams who care about the inbox
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75">
            Whether you&apos;re sending a launch email or a weekly newsletter, Mailos keeps
            the hard parts—design, layout, and responsiveness—out of your way.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex h-full flex-col rounded-2xl border border-[var(--landing-border)] bg-[rgba(8,8,8,0.96)] p-5 shadow-[0_14px_30px_rgba(0,0,0,0.6)]"
            >
              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60">
                {item.badge}
              </span>
              <h3 className="mt-3 text-base sm:text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-white/75">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;

