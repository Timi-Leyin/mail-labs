"use client";

import React from "react";
import Link from "next/link";
import { Github } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "../shared/navbar-components/logo-main";

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#" },
    { label: "Templates", href: "/templates" },
    { label: "Changelog", href: "#" },
  ],
  resource: [
    { label: "Docs", href: "#" },
    { label: "Help", href: "#" },
    { label: "Templates", href: "/templates" },
    { label: "Changelog", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};

const socialLinks = [
  {
    icon: FaXTwitter,
    href: "https://x.com/originaltimi",
    label: "X (Twitter)",
  },
  { icon: Github, href: "#", label: "GitHub" },
];

const Footer = () => {
  return (
    <footer className="border-t border-[var(--landing-border)] bg-[var(--landing-bg)]">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block text-white hover:text-[var(--landing-accent)] transition-colors"
            >
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Build and send beautiful, responsive emails without code. For
              marketers, founders, and teams who care about design.
            </p>
            <p className="text-sm mt-4 font-bold text-white/50">
              © {new Date().getFullYear()} MailOS. All rights reserved.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 hover:text-[var(--landing-accent)] hover:border-[var(--landing-accent)]">
                    <Icon className="size-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Product</h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.product.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-[var(--landing-accent)] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Resource</h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.resource.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-[var(--landing-accent)] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Legal</h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-[var(--landing-accent)] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
