"use client";

import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Droplets,
  Loader2,
  ShieldCheck,
  Sprout,
  Trees,
  Wind,
} from "lucide-react";
import {
  CO2_KG_PER_TREE_10YR,
  COST_PER_TREE_PKR,
  PLANTING_ZONES,
  SponsorshipRequestPayload,
  TREE_PRESETS,
} from "@/data/mockData";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function SponsorshipModule() {
  const [treeCount, setTreeCount] = useState<number>(5);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dedicationOrOrg, setDedicationOrOrg] = useState("");
  const [preferredZoneId, setPreferredZoneId] = useState("wherever-needed");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] =
    useState<SponsorshipRequestPayload | null>(null);

  const estimatedCost = treeCount * COST_PER_TREE_PKR;
  const projectedCo2Kg = treeCount * CO2_KG_PER_TREE_10YR;
  const formattedCo2 =
    projectedCo2Kg >= 1000
      ? `${(projectedCo2Kg / 1000).toFixed(2)} Metric Tons`
      : `${projectedCo2Kg.toLocaleString("en-US")} kg`;

  const selectedZoneName =
    preferredZoneId === "wherever-needed"
      ? "Wherever needed most in Lahore (Team Priority)"
      : PLANTING_ZONES.find((z) => z.id === preferredZoneId)?.name ??
        preferredZoneId;

  function handleTreeCountChange(nextValue: number) {
    if (Number.isNaN(nextValue)) {
      setTreeCount(1);
      return;
    }
    const clamped = Math.max(1, Math.min(250, Math.round(nextValue)));
    setTreeCount(clamped);
  }

  function validate(): boolean {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (!phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  /**
   * Typed submission handler ready to connect to a REST/GraphQL endpoint or Next.js Server Action.
   */
  async function submitSponsorshipRequest(payload: SponsorshipRequestPayload) {
    // Replace this simulated delay with: await fetch('/api/sponsorships', { method: 'POST', body: JSON.stringify(payload) })
    await new Promise((resolve) => setTimeout(resolve, 650));
    return payload;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const payload: SponsorshipRequestPayload = {
      treeCount,
      estimatedContributionPkr: estimatedCost,
      projectedTenYearCo2Kg: projectedCo2Kg,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      dedicationOrOrg: dedicationOrOrg.trim() || undefined,
      preferredZoneId,
      notes: notes.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    try {
      const confirmed = await submitSponsorshipRequest(payload);
      setSubmittedPayload(confirmed);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setSubmittedPayload(null);
    setFullName("");
    setEmail("");
    setPhone("");
    setDedicationOrOrg("");
    setNotes("");
    setErrors({});
  }

  return (
    <section
      id="sponsor"
      className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#15803D]">
            <Trees className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Direct Tree Sponsorship</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Calculate your canopy impact and reserve trees
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Select how many native trees you want to fund in Lahore. No
            immediate payment is collected here—our local coordinator will
            share bank/transfer details once your planting slot is confirmed.
          </p>
        </div>

        {/* Split-Card Interactive Module */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] lg:grid lg:grid-cols-12">
          {/* Left Side: Interactive Impact Calculator */}
          <div className="flex flex-col justify-between border-b border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-wide text-[#0F172A] uppercase">
                  1. Select Tree Quantity
                </h3>
                <span className="rounded-md bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                  PKR {COST_PER_TREE_PKR.toLocaleString("en-US")} / tree
                </span>
              </div>

              {/* Preset Quick-Select Buttons */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {TREE_PRESETS.map((preset) => {
                  const isActive = treeCount === preset.count;
                  return (
                    <button
                      key={preset.count}
                      type="button"
                      onClick={() => handleTreeCountChange(preset.count)}
                      className={`flex min-h-[52px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        isActive
                          ? "border-[#15803D] bg-[#ECFDF5] ring-1 ring-[#15803D]"
                          : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <span
                        className={`text-sm font-bold ${
                          isActive ? "text-[#15803D]" : "text-[#0F172A]"
                        }`}
                      >
                        {preset.label}
                      </span>
                      <span className="text-[11px] font-medium text-[#475569]">
                        {preset.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Quantity Slider + Number Input */}
              <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="tree-quantity-input"
                    className="text-xs font-semibold text-[#475569]"
                  >
                    Custom Quantity
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="tree-quantity-input"
                      type="number"
                      min={1}
                      max={250}
                      value={treeCount}
                      onChange={(e) =>
                        handleTreeCountChange(Number(e.target.value))
                      }
                      className="h-10 w-20 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-right text-sm font-bold text-[#0F172A] tabular-nums focus:border-[#15803D] focus:outline-none"
                    />
                    <span className="text-xs font-medium text-[#475569]">
                      trees
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  min={1}
                  max={100}
                  value={Math.min(treeCount, 100)}
                  onChange={(e) =>
                    handleTreeCountChange(Number(e.target.value))
                  }
                  aria-label="Tree quantity slider"
                  className="canopy-slider mt-4 w-full"
                />
                <div className="mt-1.5 flex justify-between text-[11px] text-[#475569]">
                  <span>1 tree</span>
                  <span>50 (Mini Grove)</span>
                  <span>100+</span>
                </div>
              </div>

              {/* Dynamic Impact Output */}
              <div className="mt-6 space-y-3">
                <div className="flex items-baseline justify-between rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div>
                    <div className="text-xs font-medium text-[#475569]">
                      Estimated Contribution
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#475569]">
                      Includes sapling, planting &amp; 2-yr care
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold tracking-tight text-[#0F172A] tabular-nums">
                    PKR {estimatedCost.toLocaleString("en-US")}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#BBF7D0] bg-[#ECFDF5]/60 p-4">
                  <div className="flex items-center gap-2.5">
                    <Wind
                      className="h-4 w-4 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xs font-semibold text-[#0F172A]">
                        Projected 10-Year CO₂ Absorbed
                      </div>
                      <div className="text-[11px] text-[#475569]">
                        Estimated at maturity (~22 kg/yr per tree)
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-[#15803D] tabular-nums">
                    {formattedCo2}
                  </div>
                </div>
              </div>
            </div>

            {/* 2-Year Maintenance Coverage Summary */}
            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <div className="text-xs font-semibold tracking-wide text-[#0F172A] uppercase">
                Included 24-Month Maintenance Coverage
              </div>
              <ul className="mt-3 space-y-2.5 text-xs text-[#475569]">
                <li className="flex items-center gap-2.5">
                  <Droplets
                    className="h-4 w-4 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>
                    Scheduled summer deep-watering &amp; moisture retention
                    mulching
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>
                    Protective trunk guards &amp; structural staking for 2 years
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Sprout
                    className="h-4 w-4 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>
                    Soil nutrient care &amp; free sapling replacement guarantee
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side: Sponsorship Request Form / Confirmation */}
          <div className="bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {submittedPayload ? (
              <div className="flex h-full flex-col justify-center py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF5] text-[#15803D]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#0F172A]">
                  Sponsorship request received
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Thank you,{" "}
                  <span className="font-semibold text-[#0F172A]">
                    {submittedPayload.fullName}
                  </span>
                  . Our civic reforestation team has logged your reservation and
                  will contact you at{" "}
                  <span className="font-medium text-[#0F172A]">
                    {submittedPayload.email}
                  </span>{" "}
                  within 1 business day with donation details, your tax receipt
                  link, and upcoming planting dates.
                </p>

                <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <div className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
                    Reservation Summary
                  </div>
                  <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#475569]">Trees Reserved</dt>
                      <dd className="mt-0.5 font-bold text-[#0F172A] tabular-nums">
                        {submittedPayload.treeCount}{" "}
                        {submittedPayload.treeCount === 1 ? "Tree" : "Trees"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#475569]">
                        Estimated Contribution
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#15803D] tabular-nums">
                        PKR{" "}
                        {submittedPayload.estimatedContributionPkr.toLocaleString(
                          "en-US"
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#475569]">Assigned Zone</dt>
                      <dd className="mt-0.5 font-medium text-[#0F172A]">
                        {selectedZoneName}
                      </dd>
                    </div>
                    {submittedPayload.dedicationOrOrg && (
                      <div>
                        <dt className="text-xs text-[#475569]">
                          Dedication / Organization
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#0F172A]">
                          {submittedPayload.dedicationOrOrg}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
                  >
                    Submit another sponsorship request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <h3 className="text-sm font-semibold tracking-wide text-[#0F172A] uppercase">
                    2. Sponsor &amp; Allocation Details
                  </h3>
                  <span className="text-xs font-medium text-[#475569]">
                    {treeCount} {treeCount === 1 ? "Tree" : "Trees"} · PKR{" "}
                    {estimatedCost.toLocaleString("en-US")}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Full Name <span className="text-[#15803D]">*</span>
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName)
                          setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="e.g., Jordan Patel"
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                        errors.fullName
                          ? "border-red-500 focus:border-red-600"
                          : "border-[#E2E8F0] focus:border-[#15803D]"
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Email Address <span className="text-[#15803D]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="jordan@example.org"
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                        errors.email
                          ? "border-red-500 focus:border-red-600"
                          : "border-[#E2E8F0] focus:border-[#15803D]"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Phone / WhatsApp Number{" "}
                      <span className="text-[#15803D]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone)
                          setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+92 300 1234567"
                      className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                        errors.phone
                          ? "border-red-500 focus:border-red-600"
                          : "border-[#E2E8F0] focus:border-[#15803D]"
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-zone"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Preferred City Zone
                    </label>
                    <select
                      id="preferred-zone"
                      value={preferredZoneId}
                      onChange={(e) => setPreferredZoneId(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#15803D] focus:outline-none"
                    >
                      <option value="wherever-needed">
                        Wherever needed most in Lahore (Team Priority)
                      </option>
                      {PLANTING_ZONES.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.name} ({zone.sector})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dedication"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Dedication or Organization Name{" "}
                    <span className="font-normal text-[#475569]">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="dedication"
                    type="text"
                    value={dedicationOrOrg}
                    onChange={(e) => setDedicationOrOrg(e.target.value)}
                    placeholder='e.g., "In honor of..." or Local Business Name'
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#15803D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Additional Notes{" "}
                    <span className="font-normal text-[#475569]">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Questions about corporate ESG reporting, volunteer planting days, or specific street blocks..."
                    className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-white p-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#15803D] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Submitting Sponsorship Request...</span>
                      </>
                    ) : (
                      <span>
                        Request Sponsorship for {treeCount}{" "}
                        {treeCount === 1 ? "Tree" : "Trees"} (PKR{" "}
                        {estimatedCost.toLocaleString("en-US")})
                      </span>
                    )}
                  </button>
                  <p className="mt-3 text-center text-xs text-[#475569]">
                    No payment is collected on this form. You&apos;ll receive an
                    official allocation invoice and receipt link via email.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
