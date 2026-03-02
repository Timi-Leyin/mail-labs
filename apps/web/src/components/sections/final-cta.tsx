"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

const FinalCta = () => {
  return (
    <section className="border-t border-[var(--landing-border)] py-16 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-white/55">
          READY WHEN YOU ARE
        </p>
        <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
          Start designing emails your team is proud to send
        </h2>
        <p className="mt-3 text-sm sm:text-base text-white/75">
          Open the editor, drag a few blocks, and hit send on something that feels
          like your brand. No setup, no credit card.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            className="text-black shadow-lg hover:opacity-95 transition-opacity"
            style={{
              backgroundColor: "var(--landing-accent)",
              boxShadow: "0 4px 20px var(--landing-accent-dim)",
            }}
          >
            <Link href="/editor">
              Open the editor
              <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="#features">See everything Mailos can do</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;

