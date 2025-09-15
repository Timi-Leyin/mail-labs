"use client";
import Footer from "@/components/sections/footer";
// import { Footer } from "@/components/sections/footer";
import MainHeader, { LoggedInHeader } from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import React from "react";

const Page = () => {
  return (
   <main>
    <MainHeader />
    {/* <LoggedInHeader /> */}
    <Hero />
    <Footer />
   </main>
  );
};

export default Page;
