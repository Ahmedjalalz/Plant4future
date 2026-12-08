import { Building2, HeartHandshake, Trees, User } from "lucide-react";
import { RECENT_SPONSORSHIPS, SponsorshipEntry } from "@/data/mockData";

function SponsorBadge({ type }: { type: SponsorshipEntry["sponsorType"] }) {
  const Icon =
    type === "Local Business"
      ? Building2
      : type === "Community Group"
        ? HeartHandshake
        : User;

  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569]">
      <Icon className="h-3 w-3 text-[#475569]" aria-hidden="true" />
      <span>{type}</span>
    </span>
  );
}

export function SponsorshipLedger() {
  return (
    <section
      id="sponsors"
      className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
              Public Transparency Ledger
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Recent Community Contributions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Every verified tree sponsorship is logged below with its assigned
              neighborhood zone and public dedication.
            </p>
          </div>
          <a
            href="#sponsor"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] transition-colors hover:text-[#166534]"
          >
            <Trees className="h-4 w-4" aria-hidden="true" />
            <span>Add your contribution →</span>
          </a>
        </div>

        {/* Desktop Table */}
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold tracking-wider text-[#475569] uppercase">
                <th className="px-6 py-4">Sponsor</th>
                <th className="px-6 py-4">Trees</th>
                <th className="px-6 py-4">Assigned Zone</th>
                <th className="px-6 py-4">Dedication Note</th>
                <th className="px-6 py-4 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {RECENT_SPONSORSHIPS.map((entry) => (
                <tr
                  key={entry.id}
                  className="transition-colors hover:bg-[#F8FAFC]/70"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-[#0F172A]">
                      {entry.sponsorName}
                    </div>
                    <div className="mt-1">
                      <SponsorBadge type={entry.sponsorType} />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#15803D] tabular-nums">
                      {entry.treesSponsored}{" "}
                      {entry.treesSponsored === 1 ? "Tree" : "Trees"}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#0F172A]">
                    {entry.assignedZone}
                  </td>
                  <td className="max-w-xs px-6 py-4 text-[#475569]">
                    &ldquo;{entry.dedicationNote}&rdquo;
                  </td>
                  <td className="px-6 py-4 text-right text-xs font-medium text-[#475569] tabular-nums">
                    {entry.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Feed */}
        <div className="mt-8 space-y-3 md:hidden">
          {RECENT_SPONSORSHIPS.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-[#0F172A]">
                    {entry.sponsorName}
                  </div>
                  <div className="mt-1">
                    <SponsorBadge type={entry.sponsorType} />
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#15803D] tabular-nums">
                  {entry.treesSponsored} Trees
                </span>
              </div>
              <p className="mt-3 text-sm text-[#475569]">
                &ldquo;{entry.dedicationNote}&rdquo;
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-2.5 text-xs text-[#475569]">
                <span className="font-medium text-[#0F172A]">
                  {entry.assignedZone}
                </span>
                <span className="tabular-nums">{entry.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
