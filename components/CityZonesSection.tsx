"use client";

import { useState } from "react";
import { Calendar, MapPin, Sprout } from "lucide-react";
import { PLANTING_ZONES, PlantingZone, ZoneStatus } from "@/data/mockData";

type FilterTab = "All Zones" | "Active Planting" | "Completed";

const FILTER_TABS: FilterTab[] = ["All Zones", "Active Planting", "Completed"];

function getStatusStyles(status: ZoneStatus): string {
  switch (status) {
    case "Thriving":
      return "border-[#BBF7D0] bg-[#ECFDF5] text-[#15803D]";
    case "Active Planting":
      return "border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1]";
    case "Upcoming":
      return "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]";
  }
}

function ZoneCard({ zone }: { zone: PlantingZone }) {
  const percentage = Math.min(
    100,
    Math.round((zone.planted / zone.target) * 100)
  );

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:border-[#CBD5E1] hover:shadow-[0_4px_16px_rgba(15,23,42,0.04)]">
      <div>
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
            {zone.areaType}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusStyles(
              zone.status
            )}`}
          >
            {zone.status}
          </span>
        </div>

        {/* Title & Sector */}
        <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A]">
          {zone.name}
        </h3>
        <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#475569]">
          <MapPin className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
          <span>{zone.sector}</span>
          <span aria-hidden="true">·</span>
          <span>{zone.coolingImpact}</span>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold text-[#0F172A] tabular-nums">
              {zone.planted.toLocaleString("en-US")} /{" "}
              {zone.target.toLocaleString("en-US")} Trees
            </span>
            <span className="font-semibold text-[#15803D] tabular-nums">
              {percentage}%
            </span>
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9]"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${zone.name} planting progress`}
          >
            <div
              className="h-full rounded-full bg-[#15803D] transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Native Species Pills */}
        <div className="mt-5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#475569] uppercase">
            <Sprout className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
            <span>Native Species</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {zone.species.map((sp) => (
              <span
                key={sp}
                className="rounded-md bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#0F172A] ring-1 ring-[#E2E8F0] ring-inset"
              >
                {sp}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Row */}
      <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-xs text-[#475569]">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{zone.lastDriveDate}</span>
        </div>
        {zone.planted < zone.target && (
          <a
            href="#sponsor"
            className="font-semibold text-[#15803D] transition-colors hover:text-[#166534]"
          >
            Fund trees →
          </a>
        )}
      </div>
    </article>
  );
}

export function CityZonesSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All Zones");

  const filteredZones = PLANTING_ZONES.filter((zone) => {
    if (activeTab === "All Zones") return true;
    if (activeTab === "Active Planting") return zone.status === "Active Planting";
    return zone.status === "Thriving";
  });

  const getTabCount = (tab: FilterTab) => {
    if (tab === "All Zones") return PLANTING_ZONES.length;
    if (tab === "Active Planting")
      return PLANTING_ZONES.filter((z) => z.status === "Active Planting").length;
    return PLANTING_ZONES.filter((z) => z.status === "Thriving").length;
  };

  return (
    <section id="zones" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
              Lahore Canopy Data
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Lahore pilot sites &amp; planting targets
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              We are starting small across Lahore&apos;s high-heat corridors and
              documenting every sapling honestly—no inflated numbers, just
              verifiable local progress.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1"
            role="tablist"
            aria-label="Filter city planting zones"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-white text-[#0F172A] shadow-xs ring-1 ring-[#E2E8F0]"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      isSelected
                        ? "bg-[#ECFDF5] text-[#15803D]"
                        : "bg-[#E2E8F0]/70 text-[#475569]"
                    }`}
                  >
                    {getTabCount(tab)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredZones.map((zone) => (
            <ZoneCard key={zone.id} zone={zone} />
          ))}
        </div>
      </div>
    </section>
  );
}
