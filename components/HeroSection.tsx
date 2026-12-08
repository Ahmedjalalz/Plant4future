"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Leaf,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { HERO_IMPACT_METRICS, ImpactMetric } from "@/data/mockData";

function AnimatedNumber({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const [displayValue, setDisplayValue] = useState(target);
  const hasAnimated = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            setDisplayValue(current);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(target);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString("en-US");

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

function MetricCell({ metric }: { metric: ImpactMetric }) {
  return (
    <div className="flex flex-col justify-between p-6 transition-colors hover:bg-[#F8FAFC]/60 sm:p-7">
      <div className="text-xs font-semibold tracking-wider text-[#475569] uppercase">
        {metric.label}
      </div>
      <div className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        <AnimatedNumber
          target={metric.value}
          decimals={metric.decimals ?? 0}
          suffix={metric.suffix ?? ""}
        />
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[#475569]">
        {metric.detail}
      </p>
    </div>
  );
}

const SNAPSHOT_ZONES = [
  { name: "Meridian Avenue Corridor", pct: 100, tag: "Thriving" },
  { name: "Northgate Commons Park", pct: 84, tag: "420 / 500" },
  { name: "Oakridge Secondary Campus", pct: 77, tag: "185 / 240" },
];

export function HeroSection() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle architectural grid & soft radial mint aura */}
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(#E2E8F0 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 -z-0 h-[460px] w-[460px] rounded-full bg-[#ECFDF5] opacity-70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split Asymmetric Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline + CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#15803D]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#15803D] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#15803D]" />
              </span>
              <span>2026 Urban Canopy &amp; Heat-Relief Program</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Cooling our streets,{" "}
              <span className="text-[#15803D]">
                one verified neighborhood tree
              </span>{" "}
              at a time.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Plant4future.social partners with residents and local businesses
              to plant climate-resilient native trees across high-heat urban
              corridors. Every sponsorship funds planting, 24-month arborist
              care, and openly tracked survival data.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#sponsor"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#166534]"
              >
                <span>Sponsor a Tree</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#zones"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
              >
                <BarChart3
                  className="h-4 w-4 text-[#475569]"
                  aria-hidden="true"
                />
                <span>Explore City Data</span>
              </a>
            </div>

            {/* Crisp Trust Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E2E8F0] pt-6 text-xs font-medium text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#15803D]"
                  aria-hidden="true"
                />
                <span>PKR 1,500 per native tree</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#15803D]"
                  aria-hidden="true"
                />
                <span>24-month watering &amp; guard care</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#15803D]"
                  aria-hidden="true"
                />
                <span>GPS-tagged planting proof</span>
              </span>
            </div>
          </div>

          {/* Right Column: Live Canopy Telemetry Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#15803D]">
                    <Leaf className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-tight text-[#0F172A]">
                      2026 City Canopy Goal
                    </div>
                    <div className="text-[11px] text-[#475569]">
                      14 Priority Heat Sectors
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                  <TrendingUp className="h-3 w-3" aria-hidden="true" />
                  <span>+18% YoY</span>
                </span>
              </div>

              {/* Overall Target Progress */}
              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-extrabold tracking-tight text-[#0F172A] tabular-nums">
                      4,820
                    </span>
                    <span className="ml-1.5 text-xs font-medium text-[#475569]">
                      / 6,000 trees planted
                    </span>
                  </div>
                  <span className="text-sm font-bold text-[#15803D] tabular-nums">
                    80.3%
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                  <div
                    className="h-full rounded-full bg-[#15803D]"
                    style={{ width: "80.3%" }}
                  />
                </div>
              </div>

              {/* Minimal SVG Canopy Growth Curve */}
              <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[#475569]">
                  <span>Cumulative Canopy Survival Curve</span>
                  <span className="text-[#15803D]">94.2% Verified</span>
                </div>
                <svg
                  viewBox="0 0 320 76"
                  className="h-16 w-full overflow-visible"
                  role="img"
                  aria-label="Quarterly tree planting growth curve showing steady increase from Q1 to Q4"
                >
                  <defs>
                    <linearGradient
                      id="canopyFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#15803D"
                        stopOpacity="0.18"
                      />
                      <stop
                        offset="100%"
                        stopColor="#15803D"
                        stopOpacity="0.0"
                      />
                    </linearGradient>
                  </defs>
                  {/* Subtle horizontal guide lines */}
                  <line
                    x1="0"
                    y1="20"
                    x2="320"
                    y2="20"
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="48"
                    x2="320"
                    y2="48"
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  {/* Area fill */}
                  <path
                    d="M0 64 C 45 58, 75 52, 110 44 C 150 35, 185 32, 225 22 C 260 14, 290 10, 320 6 L 320 74 L 0 74 Z"
                    fill="url(#canopyFill)"
                  />
                  {/* Main emerald curve */}
                  <path
                    d="M0 64 C 45 58, 75 52, 110 44 C 150 35, 185 32, 225 22 C 260 14, 290 10, 320 6"
                    fill="none"
                    stroke="#15803D"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                  {/* End data point */}
                  <circle
                    cx="320"
                    cy="6"
                    r="4"
                    fill="#15803D"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </svg>
                <div className="mt-1 flex justify-between text-[10px] font-medium text-[#64748B]">
                  <span>Q1 · 1,150</span>
                  <span>Q2 · 2,410</span>
                  <span>Q3 · 3,690</span>
                  <span className="font-semibold text-[#0F172A]">
                    Q4 · 4,820
                  </span>
                </div>
              </div>

              {/* Mini Zone Breakdown */}
              <div className="mt-5 space-y-3">
                {SNAPSHOT_ZONES.map((z) => (
                  <div key={z.name} className="text-xs">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                        <MapPin
                          className="h-3 w-3 text-[#15803D]"
                          aria-hidden="true"
                        />
                        {z.name}
                      </span>
                      <span className="font-semibold text-[#475569] tabular-nums">
                        {z.tag}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div
                        className="h-full rounded-full bg-[#15803D]/85"
                        style={{ width: `${z.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Card Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-[11px] text-[#475569]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Calendar
                    className="h-3.5 w-3.5 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>Next drive: Dec 19 · Sector 14</span>
                </span>
                <a
                  href="#zones"
                  className="font-semibold text-[#15803D] hover:text-[#166534]"
                >
                  All 6 zones →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Live Impact Strip */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {HERO_IMPACT_METRICS.map((metric) => (
              <MetricCell key={metric.id} metric={metric} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
