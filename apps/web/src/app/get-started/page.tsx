"use client";

import React from "react";
import Link from "next/link";
import MainHeader from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function GetStartedPage() {
  return (
    <main className="landing-page min-h-screen flex flex-col">
      <MainHeader />
      <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md rounded-2xl border border-[var(--landing-border)] bg-[rgba(8,8,8,0.96)] p-6 sm:p-8 shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Sign in to MailOS
            </h1>
            <p className="mt-2 text-sm text-white/70">
              Use your existing account to get started in seconds.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <Button
              asChild
              className="w-full justify-center gap-2 text-sm font-medium"
              variant="outline"
            >
              <Link href="#">
                <FaGithub className="h-4 w-4" />
                Continue with GitHub
              </Link>
            </Button>
            <Button
              asChild
              className="w-full justify-center gap-2 text-sm font-medium bg-white text-black hover:bg-white/90"
            >
              <Link href="#">
                <FcGoogle className="h-4 w-4" />
                Continue with Google
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-center text-xs text-white/50">
            By continuing, you agree to the{" "}
            <Link
              href="#"
              className="text-[var(--landing-accent)] hover:underline"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="#"
              className="text-[var(--landing-accent)] hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}

