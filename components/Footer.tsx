import { Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#CBD5E1] bg-white px-2.5 text-[11px] font-semibold tracking-tight text-[#475569]">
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
              <span className="text-base font-bold tracking-tight text-[#0F172A]">
                CanopyCivic
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#475569]">
              A civic-led urban reforestation initiative cooling neighborhoods,
              restoring native biodiversity, and publishing open canopy data.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#0F172A] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
              <li>
                <a
                  href="#impact"
                  className="transition-colors hover:text-[#0F172A]"
                >
                  Impact Data
                </a>
              </li>
              <li>
                <a
                  href="#zones"
                  className="transition-colors hover:text-[#0F172A]"
                >
                  City Planting Zones
                </a>
              </li>
              <li>
                <a
                  href="#sponsors"
                  className="transition-colors hover:text-[#0F172A]"
                >
                  Recent Sponsors
                </a>
              </li>
              <li>
                <a
                  href="#sponsor"
                  className="font-semibold text-[#15803D] transition-colors hover:text-[#166534]"
                >
                  Sponsor Trees
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#0F172A] uppercase">
              Civic Coordination Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#475569]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <a
                  href="mailto:hello@canopycivic.org"
                  className="transition-colors hover:text-[#0F172A]"
                >
                  hello@canopycivic.org
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>+1 (555) 234-8910 (Mon–Fri, 9am–5pm)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] sm:flex-row sm:items-center">
          <p>
            © 2026 CanopyCivic Urban Reforestation Initiative. All rights
            reserved.
          </p>
          <p>All planting metrics audited quarterly with municipal forestry.</p>
        </div>
      </div>
    </footer>
  );
}
