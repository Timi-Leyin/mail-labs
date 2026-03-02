"use client";

import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import ShinyText from "../anims/shiny-text";
import GradientText from "../anims/gradient-text";

const Hero = () => {
  return (
    <section className="bg-hero relative flex flex-col justify-center items-center overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 flex flex-col items-center text-center">
        <div className="max-w-3xl flex flex-col items-center">
          <div className="inline-flex font-bold items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm mb-6">
            <ShinyText text="No-code email builder for modern teams" />
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.1]">
            Build stunning emails,
            <br />
            <GradientText
              className="inline-block"
              colors={["#fbbf77", "#d4a574", "#f97316", "#e5c08a"]}
              animationSpeed={5}
              direction="diagonal"
              pauseOnHover={true}
            >
              without writing code
            </GradientText>
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/80 sm:text-lg mx-auto">
            Drag, drop, and send professional, responsive emails in minutes. No
            coding. No guesswork. Just beautiful emails that work everywhere.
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
              <Link href="/get-started">
                Get started free
                <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="#features">See how it works</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-white/60">No credit card required</p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--landing-bg)] to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
