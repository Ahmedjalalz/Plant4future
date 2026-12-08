import Image from "next/image";
import { CheckCircle2, MapPin, Users } from "lucide-react";

const TEAM_HIGHLIGHTS = [
  "Grassroots weekend planting drives across Lahore neighborhoods",
  "Focused on native Lahore shade trees (Neem, Amaltas, Sukhchain, Pilkan)",
  "Direct 24-month tree guard, watering, and photo check-in accountability",
];

export function TeamSection() {
  return (
    <section
      id="team"
      className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Team Photo */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-[0_2px_12px_rgba(15,23,42,0.04)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F1F5F9]">
                <Image
                  src="/images/team.jpg"
                  alt="Plant4future.social volunteer and field planting team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                  <Users
                    className="h-3.5 w-3.5 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>Plant4future.social Field Crew</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>Lahore Planting Crew</span>
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
              The People Behind the Canopy
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Grounded by local stewards and volunteers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Plant4future.social is a small, dedicated crew of Lahore
              residents and volunteers who started planting because our city
              needs real shade—not empty pledges. We show up in person to plant,
              guard, and water every sapling we log.
            </p>

            <ul className="mt-6 space-y-3">
              {TEAM_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#sponsor"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#166534]"
              >
                Back Our Next Planting Drive
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
