"use client";
import MainHeader, { LoggedInHeader } from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import React from "react";

const Page = () => {
  return (
   <main>
    <MainHeader />
    {/* <LoggedInHeader /> */}
    <Hero />
   </main>
  );
};

export default Page;
