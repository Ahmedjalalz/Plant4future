"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Impact Data", href: "#impact" },
  { label: "City Zones", href: "#zones" },
  { label: "Recent Sponsors", href: "#sponsors" },
  { label: "How It Works", href: "#how-it-works" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: [Your Logo] Slot + Organization Name */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="CanopyCivic Home"
        >
          <div className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-2.5 text-[11px] font-semibold tracking-tight text-[#475569] transition-colors group-hover:border-[#15803D]/50 group-hover:bg-[#ECFDF5] group-hover:text-[#15803D]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#15803D]"
              aria-hidden="true"
            >
              <path d="M12 22v-9" />
              <path d="M12 13c3.5 0 6-2.5 6-6 0-2.5-2-4.5-6-5-4 .5-6 2.5-6 5 0 3.5 2.5 6 6 6Z" />
              <path d="M12 17c-2.5 0-4.5-1.2-5.5-3" />
            </svg>
            <span>[Your Logo]</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
              CanopyCivic
            </span>
            <span className="hidden text-[11px] font-medium text-[#475569] sm:block">
              Urban Reforestation Initiative
            </span>
          </div>
        </a>

        {/* Center: Minimal Anchor Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] md:hidden"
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
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 md:hidden">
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
