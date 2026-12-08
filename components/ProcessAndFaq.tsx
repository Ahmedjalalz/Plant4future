"use client";

import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { FAQ_ITEMS, PROCESS_STEPS } from "@/data/mockData";

export function ProcessAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleFaq(id: string) {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3-Step Horizontal Flow */}
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
            How It Works
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            From sponsorship request to geo-tagged canopy
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#BBF7D0] bg-[#ECFDF5] text-xs font-bold text-[#15803D] tabular-nums">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#94A3B8] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Accordion FAQ */}
        <div className="mt-20 border-t border-[#E2E8F0] pt-16 sm:mt-24 sm:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
                Frequently Asked Questions
              </span>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Clear answers on care, species, and receipts
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Have a specific site request or corporate matching program?
                Include it in the notes field above or reach out directly.
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white lg:col-span-8">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="px-6 py-5">
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[#0F172A] sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#475569] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#15803D]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-6 text-sm leading-relaxed text-[#475569]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
