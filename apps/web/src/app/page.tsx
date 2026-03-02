"use client";

import Footer from "@/components/sections/footer";
import MainHeader from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import Features from "@/components/sections/features";
import UseCases from "@/components/sections/use-cases";
import FinalCta from "@/components/sections/final-cta";

export default function Page() {
  return (
    <main className="landing-page">
      <MainHeader />
      <Hero />
      <Features />
      <UseCases />
      <FinalCta />
      <Footer />
    </main>
  );
}
