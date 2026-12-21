"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Landmark,
  RotateCcw,
} from "lucide-react";
import {
  BIWEEKLY_MULTIPLIER_OPTIONS,
  BIWEEKLY_PAY_PRESETS,
  DEFAULT_BIWEEKLY_INPUTS,
  buildBiweeklySummaryText,
  calculateBiweeklyPay,
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
  validateBiweeklyPayInputs,
} from "@/lib/biweeklyPay";

export default function BiweeklyPayCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_BIWEEKLY_INPUTS);
  const [copyStatus, setCopyStatus] = useState("idle");
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const validation = useMemo(
    () => validateBiweeklyPayInputs(inputs),
    [inputs]
  );

  const results = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateBiweeklyPay(validation.parsed);
  }, [validation]);

  const handleFieldChange = (field) => (event) => {
    const sanitized = sanitizePositiveDecimalInput(event.target.value);
    setInputs((prev) => ({
      ...prev,
      [field]: sanitized,
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleKeyDownBlockInvalid = (event) => {
    if (["-", "+", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const handleSelectMultiplier = (value) => {
    setInputs((prev) => ({
      ...prev,
      overtimeMultiplier: value,
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleApplyPreset = (preset) => {
    setInputs((prev) => ({
      ...prev,
      regularHoursPerWeek: preset.regularHoursPerWeek,
      overtimeHoursPerWeek: preset.overtimeHoursPerWeek,
      overtimeMultiplier: preset.overtimeMultiplier,
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleReset = () => {
    setInputs(DEFAULT_BIWEEKLY_INPUTS);
    setCopyStatus("idle");
  };

  const handleCopyResults = async () => {
    if (!results) return;

    const summaryText = buildBiweeklySummaryText(validation.parsed, results);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summaryText);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = summaryText;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        const copiedOk = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!copiedOk) {
          throw new Error("Clipboard copy command failed");
        }
      }
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }

    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setCopyStatus("idle");
    }, 3000);
  };

  const isDefaultState =
    inputs.hourlyRate === DEFAULT_BIWEEKLY_INPUTS.hourlyRate &&
    inputs.regularHoursPerWeek === DEFAULT_BIWEEKLY_INPUTS.regularHoursPerWeek &&
    inputs.overtimeHoursPerWeek ===
      DEFAULT_BIWEEKLY_INPUTS.overtimeHoursPerWeek &&
    inputs.overtimeMultiplier === DEFAULT_BIWEEKLY_INPUTS.overtimeMultiplier;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Biweekly Inputs */}
      <section
        aria-labelledby="biweekly-inputs-heading"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-5"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/20">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="biweekly-inputs-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Biweekly Schedule &amp; Wage Inputs
            </h2>
            <p className="text-xs text-slate-500">
              Calculates a 14-day pay period (26 paychecks/year)
            </p>
          </div>
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          noValidate
          className="mt-6 space-y-5"
        >
          {/* Hourly Wage ($) */}
          <div>
            <label
              htmlFor="bw-hourly-rate"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Hourly Wage ($)
            </label>
            <div className="relative mt-2">
              <span
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-base font-semibold text-slate-500"
                aria-hidden="true"
              >
                $
              </span>
              <input
                id="bw-hourly-rate"
                name="hourlyRate"
                type="text"
                inputMode="decimal"
                value={inputs.hourlyRate}
                onChange={handleFieldChange("hourlyRate")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="25.00"
                aria-invalid={Boolean(validation.errors.hourlyRate)}
                aria-describedby={
                  validation.errors.hourlyRate
                    ? "bw-rate-error"
                    : "bw-rate-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-9 pr-14 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.hourlyRate
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                / hr
              </span>
            </div>
            {validation.errors.hourlyRate ? (
              <p
                id="bw-rate-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.hourlyRate}
              </p>
            ) : (
              <p id="bw-rate-hint" className="mt-1.5 text-xs text-slate-500">
                Your base hourly wage before taxes and deductions.
              </p>
            )}
          </div>

          {/* Regular Hours Per Week */}
          <div>
            <label
              htmlFor="bw-regular-hours"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Regular Hours Per Week
            </label>
            <div className="relative mt-2">
              <input
                id="bw-regular-hours"
                name="regularHoursPerWeek"
                type="text"
                inputMode="decimal"
                value={inputs.regularHoursPerWeek}
                onChange={handleFieldChange("regularHoursPerWeek")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="40"
                aria-invalid={Boolean(
                  validation.errors.regularHoursPerWeek ||
                    validation.errors.totalWeeklyHours
                )}
                aria-describedby={
                  validation.errors.regularHoursPerWeek
                    ? "bw-reg-error"
                    : "bw-reg-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-16 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.regularHoursPerWeek ||
                  validation.errors.totalWeeklyHours
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                hrs / wk
              </span>
            </div>
            {validation.errors.regularHoursPerWeek ? (
              <p
                id="bw-reg-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.regularHoursPerWeek}
              </p>
            ) : (
              <p id="bw-reg-hint" className="mt-1.5 text-xs text-slate-500">
                Multiplied by 2 for a 14-day biweekly pay period.
              </p>
            )}
          </div>

          {/* Overtime Hours Per Week */}
          <div>
            <label
              htmlFor="bw-overtime-hours"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Overtime Hours Per Week
            </label>
            <div className="relative mt-2">
              <input
                id="bw-overtime-hours"
                name="overtimeHoursPerWeek"
                type="text"
                inputMode="decimal"
                value={inputs.overtimeHoursPerWeek}
                onChange={handleFieldChange("overtimeHoursPerWeek")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="0"
                aria-invalid={Boolean(
                  validation.errors.overtimeHoursPerWeek ||
                    validation.errors.totalWeeklyHours
                )}
                aria-describedby={
                  validation.errors.overtimeHoursPerWeek
                    ? "bw-ot-error"
                    : "bw-ot-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-16 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.overtimeHoursPerWeek ||
                  validation.errors.totalWeeklyHours
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                hrs / wk
              </span>
            </div>
            {validation.errors.overtimeHoursPerWeek ? (
              <p
                id="bw-ot-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.overtimeHoursPerWeek}
              </p>
            ) : (
              <p id="bw-ot-hint" className="mt-1.5 text-xs text-slate-500">
                Enter 0 if you work no overtime hours.
              </p>
            )}
          </div>

          {validation.errors.totalWeeklyHours && (
            <p
              role="alert"
              className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {validation.errors.totalWeeklyHours}
            </p>
          )}

          {/* Overtime Multiplier */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="bw-overtime-multiplier"
                className="block text-sm font-semibold text-[#102B4C]"
              >
                Overtime Multiplier
              </label>
              <div
                role="group"
                aria-label="Quick overtime multiplier options"
                className="flex items-center gap-1.5"
              >
                {BIWEEKLY_MULTIPLIER_OPTIONS.map((option) => {
                  const isActive =
                    Number(inputs.overtimeMultiplier) === Number(option.value);
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleSelectMultiplier(option.value)}
                      aria-pressed={isActive}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        isActive
                          ? "bg-[#2563EB] text-white"
                          : "border border-slate-200 bg-slate-50 text-[#102B4C] hover:border-[#2563EB]/40 hover:bg-blue-50/70"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="relative mt-2">
              <input
                id="bw-overtime-multiplier"
                name="overtimeMultiplier"
                type="text"
                inputMode="decimal"
                value={inputs.overtimeMultiplier}
                onChange={handleFieldChange("overtimeMultiplier")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="1.5"
                aria-invalid={Boolean(validation.errors.overtimeMultiplier)}
                aria-describedby={
                  validation.errors.overtimeMultiplier
                    ? "bw-mult-error"
                    : "bw-mult-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-14 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.overtimeMultiplier
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-medium text-slate-400">
                × rate
              </span>
            </div>
            {validation.errors.overtimeMultiplier ? (
              <p
                id="bw-mult-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.overtimeMultiplier}
              </p>
            ) : (
              <p id="bw-mult-hint" className="mt-1.5 text-xs text-slate-500">
                Standard 1.5x time-and-a-half, 2.0x double time, or custom.
              </p>
            )}
          </div>

          {/* Schedule Presets */}
          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Schedule Presets
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {BIWEEKLY_PAY_PRESETS.map((preset) => {
                const isSelected =
                  inputs.regularHoursPerWeek === preset.regularHoursPerWeek &&
                  inputs.overtimeHoursPerWeek === preset.overtimeHoursPerWeek &&
                  Number(inputs.overtimeMultiplier) ===
                    Number(preset.overtimeMultiplier);
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-start rounded-xl px-3 py-2 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? "bg-[#102B4C] text-white shadow-xs"
                        : "border border-slate-200 bg-slate-50 text-[#102B4C] hover:border-[#2563EB]/40 hover:bg-blue-50/70"
                    }`}
                  >
                    <span className="text-xs font-bold">{preset.label}</span>
                    <span
                      className={`mt-0.5 font-mono text-[11px] ${
                        isSelected ? "text-cyan-200" : "text-slate-500"
                      }`}
                    >
                      {preset.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset Action */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleReset}
              disabled={isDefaultState}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#102B4C] transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset Calculator
            </button>
          </div>
        </form>
      </section>

      {/* Right Column: Biweekly Results Dashboard */}
      <section
        aria-labelledby="biweekly-results-heading"
        aria-live="polite"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <h2
              id="biweekly-results-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Biweekly Paycheck &amp; Annualized Summary
            </h2>
            <p className="text-xs text-slate-500">
              14-day biweekly pay period · 26 paychecks per year
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyResults}
              disabled={!results}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${
                copyStatus === "success"
                  ? "bg-cyan-50 text-cyan-800 ring-1 ring-[#06B6D4]/50"
                  : "bg-[#2563EB] text-white shadow-xs hover:bg-blue-700"
              }`}
            >
              {copyStatus === "success" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#06B6D4]" aria-hidden="true" />
                  Copied Results!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Results
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Clipboard Status Banners */}
        {copyStatus === "success" && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2 rounded-xl border border-[#06B6D4]/40 bg-cyan-50/80 px-4 py-2.5 text-xs font-semibold text-[#102B4C]"
          >
            <Check className="h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
            <span>Biweekly pay summary copied to your clipboard.</span>
          </div>
        )}

        {copyStatus === "error" && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Unable to access clipboard. Please copy the summary manually.
            </span>
          </div>
        )}

        {results ? (
          <>
            {results.totalBiweeklyHours === 0 && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs font-medium text-[#102B4C]"
              >
                <Info className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                <span>
                  Both regular and overtime hours are 0. Enter weekly hours to
                  calculate biweekly gross pay.
                </span>
              </div>
            )}

            {/* Highlighted Total Biweekly Gross Pay */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#102B4C] via-[#153864] to-[#1D4ED8] p-6 text-white shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Total Biweekly Gross Pay (14 Days)
                </p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-cyan-200 ring-1 ring-white/15">
                  Gross Pay (Before Taxes)
                </span>
              </div>

              <p className="mt-2 font-mono text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
                {formatUSD(results.totalBiweeklyGrossPay)}
              </p>

              <p className="mt-2.5 text-xs text-slate-200 sm:text-sm">
                <span className="font-mono font-semibold text-white">
                  {formatHours(results.biweeklyRegularHours)} reg hrs
                </span>{" "}
                +{" "}
                <span className="font-mono font-semibold text-cyan-200">
                  {formatHours(results.biweeklyOvertimeHours)} OT hrs
                </span>{" "}
                ({formatHours(results.totalBiweeklyHours)} total hrs / 14 days)
              </p>
            </div>

            {/* Breakdown Cards */}
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-blue-50/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Regular Pay (14 Days)
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.regularPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatUSD(validation.parsed.hourlyRate)} ×{" "}
                  {formatHours(validation.parsed.regularHoursPerWeek)} hrs × 2
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-cyan-50/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Overtime Pay (14 Days)
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#2563EB]">
                  {formatUSD(results.overtimePay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatHours(results.biweeklyOvertimeHours)} OT hrs at{" "}
                  {formatUSD(results.overtimeHourlyRate)}/hr (
                  {formatHours(validation.parsed.overtimeMultiplier)}×)
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Estimated Monthly Gross
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.estimatedMonthlyGrossPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Annual gross pay ÷ 12 months
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Estimated Annual Gross
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.estimatedAnnualGrossPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Total biweekly gross × 26 pay periods
                </p>
              </div>
            </div>

            {/* Step-by-Step Calculation Breakdown */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B4C]">
                Step-by-Step Calculation Breakdown
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Regular Pay ({formatUSD(validation.parsed.hourlyRate)} ×{" "}
                    {formatHours(validation.parsed.regularHoursPerWeek)} × 2)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.regularPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Overtime Pay ({formatUSD(validation.parsed.hourlyRate)} ×{" "}
                    {formatHours(validation.parsed.overtimeHoursPerWeek)} ×{" "}
                    {formatHours(validation.parsed.overtimeMultiplier)} × 2)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.overtimePay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="font-semibold text-[#102B4C]">
                    Total Biweekly Gross Pay ({formatUSD(results.regularPay)} +{" "}
                    {formatUSD(results.overtimePay)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#2563EB]">
                    {formatUSD(results.totalBiweeklyGrossPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Estimated Annual Gross Pay (
                    {formatUSD(results.totalBiweeklyGrossPay)} × 26)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.estimatedAnnualGrossPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-slate-600">
                    Estimated Monthly Gross Pay (
                    {formatUSD(results.estimatedAnnualGrossPay)} ÷ 12)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.estimatedMonthlyGrossPay)}
                  </dd>
                </div>
              </dl>
            </div>
          </>
        ) : (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-6 text-center">
            <AlertCircle
              className="mx-auto h-8 w-8 text-amber-600"
              aria-hidden="true"
            />
            <h3 className="mt-3 text-base font-bold text-[#102B4C]">
              Check Your Input Values
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
              Correct the highlighted field on the left to calculate your
              biweekly gross pay, monthly estimate, and annual projection.
            </p>
          </div>
        )}

        {/* Gross Pay & Payroll Deductions Disclaimer */}
        <div
          role="note"
          aria-label="Important gross pay disclaimer"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <p className="font-medium text-[#102B4C]">
            This is an estimated gross-pay calculator and does not deduct
            federal, state, or local taxes, FICA withholdings, health
            insurance, retirement contributions, or other payroll deductions.
          </p>
        </div>
      </section>
    </div>
  );
}
