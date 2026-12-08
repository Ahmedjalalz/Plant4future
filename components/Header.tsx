"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Impact Data", href: "#impact" },
  { label: "City Zones", href: "#zones" },
  { label: "Recent Sponsors", href: "#sponsors" },
  { label: "Our Team", href: "#team" },
  { label: "How It Works", href: "#how-it-works" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Official Logo + Organization Name */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Plant4future.social Home"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#E2E8F0] bg-white">
            <Image
              src="/images/logo.jpg"
              alt="Plant4future.social logo"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
              Plant4future.social
            </span>
            <span className="hidden text-[11px] font-medium text-[#475569] sm:block">
              Plant Today For a Greener Tomorrow
            </span>
          </div>
        </a>

        {/* Center: Minimal Anchor Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Single High-Contrast Primary Button + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#sponsor"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#15803D] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <span>Sponsor Trees</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
