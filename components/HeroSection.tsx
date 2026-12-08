"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, BarChart3, Leaf } from "lucide-react";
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
            // Ease-out cubic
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
    <div className="flex flex-col justify-between p-6 sm:p-7">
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

export function HeroSection() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-white pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle architectural botanical line art (no stock photos) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 flex justify-center overflow-hidden opacity-45"
        aria-hidden="true"
      >
        <svg
          width="1120"
          height="420"
          viewBox="0 0 1120 420"
          fill="none"
          className="h-auto w-full max-w-6xl text-[#E2E8F0]"
        >
          <path
            d="M0 360H1120"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx="960" cy="140" r="110" stroke="currentColor" strokeWidth="1" />
          <circle cx="960" cy="140" r="72" stroke="#DCFCE7" strokeWidth="1.5" />
          <path
            d="M960 250V95M960 175L995 142M960 150L928 118"
            stroke="#15803D"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="150" cy="120" r="64" stroke="currentColor" strokeWidth="1" />
          <path
            d="M150 184V88M150 142L174 118M150 124L128 102"
            stroke="#15803D"
            strokeOpacity="0.18"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#15803D]">
            <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
            <span>2026 Municipal Canopy &amp; Heat-Relief Program</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Cooling our streets, one verified neighborhood tree at a time.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Plant4future.social partners with residents and local businesses to
            plant climate-resilient native trees across high-heat urban
            corridors. Every sponsorship funds planting, 24-month arborist care,
            and openly tracked survival data.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#sponsor"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#166534] sm:w-auto"
            >
              <span>Sponsor a Tree</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#zones"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] sm:w-auto"
            >
              <BarChart3 className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              <span>Explore City Data</span>
            </a>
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
