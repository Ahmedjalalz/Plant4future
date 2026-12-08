import Image from "next/image";
import { Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#E2E8F0] bg-white">
                <Image
                  src="/images/logo.jpg"
                  alt="Plant4future.social logo"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-base font-bold tracking-tight text-[#0F172A]">
                  Plant4future.social
                </div>
                <div className="text-xs font-medium text-[#15803D]">
                  Plant Today For a Greener Tomorrow
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#475569]">
              A community-led urban reforestation initiative cooling
              neighborhoods, restoring native biodiversity, and publishing open
              canopy data.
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
                  href="#team"
                  className="transition-colors hover:text-[#0F172A]"
                >
                  Our Team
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
              Community Coordination Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#475569]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <a
                  href="mailto:hello@plant4future.social"
                  className="transition-colors hover:text-[#0F172A]"
                >
                  hello@plant4future.social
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
            © 2026 Plant4future.social Urban Reforestation Initiative. All
            rights reserved.
          </p>
          <p>All planting metrics audited quarterly with municipal forestry.</p>
        </div>
      </div>
    </footer>
  );
}
