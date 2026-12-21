"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import {
  DEFAULT_OVERTIME_INPUTS,
  OVERTIME_MULTIPLIER_OPTIONS,
  OVERTIME_SCHEDULE_PRESETS,
  buildOvertimeSummaryText,
  calculateOvertimePay,
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
  validateOvertimePayInputs,
} from "@/lib/overtimePay";

export default function OvertimePayCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_OVERTIME_INPUTS);
  const [copyStatus, setCopyStatus] = useState("idle"); // "idle" | "success" | "error"
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const validation = useMemo(
    () => validateOvertimePayInputs(inputs),
    [inputs]
  );

  const results = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateOvertimePay(validation.parsed);
  }, [validation]);

  const handleFieldChange = (field) => (event) => {
    const sanitized = sanitizePositiveDecimalInput(event.target.value);
    setInputs((prev) => ({
      ...prev,
      [field]: sanitized,
    }));
    if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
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
    if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
  };

  const handleApplyPreset = (preset) => {
    setInputs((prev) => ({
      ...prev,
      totalHoursWorked: preset.totalHoursWorked,
      regularHoursThreshold: preset.regularHoursThreshold,
      overtimeMultiplier: preset.overtimeMultiplier,
    }));
    if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
  };

  const handleReset = () => {
    setInputs(DEFAULT_OVERTIME_INPUTS);
    setCopyStatus("idle");
  };

  const handleCopyResults = async () => {
    if (!results) return;

    const summaryText = buildOvertimeSummaryText(validation.parsed, results);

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
    inputs.regularHourlyRate === DEFAULT_OVERTIME_INPUTS.regularHourlyRate &&
    inputs.totalHoursWorked === DEFAULT_OVERTIME_INPUTS.totalHoursWorked &&
    inputs.regularHoursThreshold ===
      DEFAULT_OVERTIME_INPUTS.regularHoursThreshold &&
    inputs.overtimeMultiplier === DEFAULT_OVERTIME_INPUTS.overtimeMultiplier;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Input Form */}
      <section
        aria-labelledby="overtime-inputs-heading"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-5"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/20">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="overtime-inputs-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Weekly Hours &amp; Rate Inputs
            </h2>
            <p className="text-xs text-slate-500">
              Updates regular and overtime earnings instantly
            </p>
          </div>
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          noValidate
          className="mt-6 space-y-5"
        >
          {/* Regular Hourly Rate ($) */}
          <div>
            <label
              htmlFor="overtime-hourly-rate"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Regular Hourly Rate ($)
            </label>
            <div className="relative mt-2">
              <span
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-base font-semibold text-slate-500"
                aria-hidden="true"
              >
                $
              </span>
              <input
                id="overtime-hourly-rate"
                name="regularHourlyRate"
                type="text"
                inputMode="decimal"
                value={inputs.regularHourlyRate}
                onChange={handleFieldChange("regularHourlyRate")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="20.00"
                aria-invalid={Boolean(validation.errors.regularHourlyRate)}
                aria-describedby={
                  validation.errors.regularHourlyRate
                    ? "overtime-rate-error"
                    : "overtime-rate-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-9 pr-14 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.regularHourlyRate
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                / hr
              </span>
            </div>
            {validation.errors.regularHourlyRate ? (
              <p
                id="overtime-rate-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.regularHourlyRate}
              </p>
            ) : (
              <p id="overtime-rate-hint" className="mt-1.5 text-xs text-slate-500">
                Your base hourly pay rate before overtime premiums.
              </p>
            )}
          </div>

          {/* Total Hours Worked */}
          <div>
            <label
              htmlFor="overtime-total-hours"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Total Hours Worked
            </label>
            <div className="relative mt-2">
              <input
                id="overtime-total-hours"
                name="totalHoursWorked"
                type="text"
                inputMode="decimal"
                value={inputs.totalHoursWorked}
                onChange={handleFieldChange("totalHoursWorked")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="50"
                aria-invalid={Boolean(validation.errors.totalHoursWorked)}
                aria-describedby={
                  validation.errors.totalHoursWorked
                    ? "overtime-total-hours-error"
                    : "overtime-total-hours-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-16 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.totalHoursWorked
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                hrs / wk
              </span>
            </div>
            {validation.errors.totalHoursWorked ? (
              <p
                id="overtime-total-hours-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.totalHoursWorked}
              </p>
            ) : (
              <p
                id="overtime-total-hours-hint"
                className="mt-1.5 text-xs text-slate-500"
              >
                Valid range: greater than 0 and up to 168 hours per week.
              </p>
            )}
          </div>

          {/* Regular Hours Threshold */}
          <div>
            <label
              htmlFor="overtime-regular-threshold"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Regular Hours Threshold
            </label>
            <div className="relative mt-2">
              <input
                id="overtime-regular-threshold"
                name="regularHoursThreshold"
                type="text"
                inputMode="decimal"
                value={inputs.regularHoursThreshold}
                onChange={handleFieldChange("regularHoursThreshold")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="40"
                aria-invalid={Boolean(validation.errors.regularHoursThreshold)}
                aria-describedby={
                  validation.errors.regularHoursThreshold
                    ? "overtime-threshold-error"
                    : "overtime-threshold-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-16 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.regularHoursThreshold
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                hrs / wk
              </span>
            </div>
            {validation.errors.regularHoursThreshold ? (
              <p
                id="overtime-threshold-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.regularHoursThreshold}
              </p>
            ) : (
              <p
                id="overtime-threshold-hint"
                className="mt-1.5 text-xs text-slate-500"
              >
                Hours worked above this weekly threshold use the overtime rate.
              </p>
            )}
          </div>

          {/* Overtime Multiplier */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="overtime-multiplier"
                className="block text-sm font-semibold text-[#102B4C]"
              >
                Overtime Multiplier
              </label>
              <div
                role="group"
                aria-label="Quick overtime multiplier options"
                className="flex items-center gap-1.5"
              >
                {OVERTIME_MULTIPLIER_OPTIONS.map((option) => {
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
                id="overtime-multiplier"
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
                    ? "overtime-multiplier-error"
                    : "overtime-multiplier-hint"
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
                id="overtime-multiplier-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.overtimeMultiplier}
              </p>
            ) : (
              <p
                id="overtime-multiplier-hint"
                className="mt-1.5 text-xs text-slate-500"
              >
                Enter any positive decimal multiplier (e.g., 1.5 or 2.0).
              </p>
            )}
          </div>

          {/* Calculation Scenario Presets */}
          <div className="border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Scenario Presets
              </p>
              <span className="text-[11px] text-slate-400">
                Illustrative examples only
              </span>
            </div>
            <div className="mt-2.5 grid gap-2">
              {OVERTIME_SCHEDULE_PRESETS.map((preset) => {
                const isSelected =
                  inputs.totalHoursWorked === preset.totalHoursWorked &&
                  inputs.regularHoursThreshold === preset.regularHoursThreshold &&
                  Number(inputs.overtimeMultiplier) ===
                    Number(preset.overtimeMultiplier);
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    aria-pressed={isSelected}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? "bg-[#102B4C] text-white shadow-xs"
                        : "border border-slate-200 bg-slate-50 text-[#102B4C] hover:border-[#2563EB]/40 hover:bg-blue-50/70"
                    }`}
                  >
                    <span className="text-xs font-bold">{preset.label}</span>
                    <span
                      className={`font-mono text-[11px] ${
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

      {/* Right Column: Results Dashboard & Calculation Breakdown */}
      <section
        aria-labelledby="overtime-results-heading"
        aria-live="polite"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <h2
              id="overtime-results-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Weekly Regular &amp; Overtime Pay Estimate
            </h2>
            <p className="text-xs text-slate-500">
              Simplified gross weekly earnings before taxes and deductions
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

        {/* Clipboard Success / Failure Feedback */}
        {copyStatus === "success" && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2 rounded-xl border border-[#06B6D4]/40 bg-cyan-50/80 px-4 py-2.5 text-xs font-semibold text-[#102B4C]"
          >
            <Check className="h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
            <span>
              Complete weekly overtime calculation summary copied to your clipboard.
            </span>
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
            {/* Most Prominent Result: Total Weekly Gross Pay */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#102B4C] via-[#153864] to-[#1D4ED8] p-6 text-white shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Total Weekly Gross Pay
                </p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-cyan-200 ring-1 ring-white/15">
                  Gross Pay (Before Taxes)
                </span>
              </div>

              <p className="mt-2 font-mono text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
                {formatUSD(results.totalWeeklyGrossPay)}
              </p>

              <p className="mt-2.5 text-xs text-slate-200 sm:text-sm">
                <span className="font-mono font-semibold text-white">
                  {formatHours(results.regularHours)} regular hrs
                </span>{" "}
                +{" "}
                <span className="font-mono font-semibold text-cyan-200">
                  {formatHours(results.overtimeHours)} overtime hrs
                </span>{" "}
                at{" "}
                <span className="font-mono font-semibold text-white">
                  {formatHours(validation.parsed.overtimeMultiplier)}×
                </span>{" "}
                ({formatUSD(results.overtimeHourlyRate)}/hr OT rate)
              </p>
            </div>

            {/* Key Hours & Pay Metrics Grid */}
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-blue-50/40 p-4 transition-colors hover:border-[#2563EB]/30">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Regular Pay
                  </p>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#102B4C] ring-1 ring-slate-200/80">
                    {formatHours(results.regularHours)} hrs
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.regularPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatHours(results.regularHours)} regular hours ×{" "}
                  {formatUSD(validation.parsed.regularHourlyRate)}/hr
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-cyan-50/40 p-4 transition-colors hover:border-[#06B6D4]/40">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Overtime Pay
                  </p>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#2563EB] ring-1 ring-cyan-200">
                    {formatHours(results.overtimeHours)} hrs
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.overtimePay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatHours(results.overtimeHours)} overtime hours ×{" "}
                  {formatUSD(results.overtimeHourlyRate)}/hr
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Overtime Hourly Rate
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#2563EB]">
                  {formatUSD(results.overtimeHourlyRate)}
                  <span className="ml-1 text-xs font-medium text-slate-500">
                    / hr
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatUSD(validation.parsed.regularHourlyRate)} ×{" "}
                  {formatHours(validation.parsed.overtimeMultiplier)}× multiplier
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Hours Split (Regular / OT)
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatHours(results.regularHours)}
                  <span className="mx-1.5 text-base font-medium text-slate-400">
                    /
                  </span>
                  <span className="text-[#2563EB]">
                    {formatHours(results.overtimeHours)}
                  </span>
                  <span className="ml-1 text-xs font-medium text-slate-500">
                    hrs
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Regular Hours: {formatHours(results.regularHours)} · Overtime
                  Hours: {formatHours(results.overtimeHours)}
                </p>
              </div>
            </div>

            {/* Calculation Breakdown */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B4C]">
                Calculation Breakdown
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Regular Hours (min of{" "}
                    {formatHours(validation.parsed.totalHoursWorked)},{" "}
                    {formatHours(validation.parsed.regularHoursThreshold)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatHours(results.regularHours)} hrs
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Overtime Hours (max of{" "}
                    {formatHours(validation.parsed.totalHoursWorked)} −{" "}
                    {formatHours(validation.parsed.regularHoursThreshold)}, 0)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatHours(results.overtimeHours)} hrs
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Regular Pay ({formatHours(results.regularHours)} hrs ×{" "}
                    {formatUSD(validation.parsed.regularHourlyRate)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.regularPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Overtime Hourly Rate (
                    {formatUSD(validation.parsed.regularHourlyRate)} ×{" "}
                    {formatHours(validation.parsed.overtimeMultiplier)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.overtimeHourlyRate)} / hr
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Overtime Pay ({formatHours(results.overtimeHours)} hrs ×{" "}
                    {formatUSD(results.overtimeHourlyRate)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.overtimePay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="font-semibold text-[#102B4C]">
                    Total Weekly Gross Pay ({formatUSD(results.regularPay)} +{" "}
                    {formatUSD(results.overtimePay)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#2563EB]">
                    {formatUSD(results.totalWeeklyGrossPay)}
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
              Correct the highlighted field on the left to view your estimated
              regular pay, overtime pay, and total weekly gross pay.
            </p>
          </div>
        )}

        {/* Legal & Estimate Disclaimer */}
        <div
          role="note"
          aria-label="Important overtime estimate disclaimer"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <p className="font-medium text-[#102B4C]">
            This calculator provides an estimate based on the inputs you
            provide. It does not determine whether you are legally entitled to
            overtime or calculate every component of your legally required
            regular rate. Actual overtime rules may vary depending on your
            employment classification, state law, compensation structure and
            applicable exemptions.
          </p>
        </div>
      </section>
    </div>
  );
}
