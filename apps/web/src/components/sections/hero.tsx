import React from "react";
import { Button } from "../ui/button";

const Hero = () => {
  return (
    <div className="bg-hero relative h-screen justify-center items-center flex">
      <div className="container -mt-20 mx-auto justify-center items-center p-12">
        <div className="">
          <h1 className="md:text-6xl text-3xl md:leading-14 font-semibold">
            Build Stunning Emails, <br />
            Without Writing <br />a Line of Code
          </h1>
          <p className="py-4 md:text-sm text-xs text-muted-foreground max-w-[500px]">
            Drag, drop, and send professional, responsive emails in minutes. No
            coding. No guesswork. Just beautiful emails that work.
          </p>

          <Button className="text-xs p-6 rounded-full px-9">Get Started for free</Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
