"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Briefcase,
  Check,
  Copy,
  Info,
  RotateCcw,
} from "lucide-react";
import {
  DEFAULT_SALARY_INPUTS,
  SALARY_SCHEDULE_PRESETS,
  buildSalarySummaryText,
  calculateSalaryToHourly,
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
  validateSalaryToHourlyInputs,
} from "@/lib/salaryToHourly";

export default function SalaryToHourlyCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_SALARY_INPUTS);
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
    () => validateSalaryToHourlyInputs(inputs),
    [inputs]
  );

  const results = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateSalaryToHourly(validation.parsed);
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

  const handleApplyPreset = (preset) => {
    setInputs((prev) => ({
      ...prev,
      hoursPerWeek: preset.hoursPerWeek,
      weeksPerYear: preset.weeksPerYear,
    }));
    if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
  };

  const handleReset = () => {
    setInputs(DEFAULT_SALARY_INPUTS);
    setCopyStatus("idle");
  };

  const handleCopyResults = async () => {
    if (!results) return;

    const summaryText = buildSalarySummaryText(validation.parsed, results);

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
    inputs.annualSalary === DEFAULT_SALARY_INPUTS.annualSalary &&
    inputs.hoursPerWeek === DEFAULT_SALARY_INPUTS.hoursPerWeek &&
    inputs.weeksPerYear === DEFAULT_SALARY_INPUTS.weeksPerYear;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Calculator Input Section */}
      <section
        aria-labelledby="salary-inputs-heading"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-5"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/20">
            <Briefcase className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="salary-inputs-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Salary &amp; Schedule Inputs
            </h2>
            <p className="text-xs text-slate-500">
              All values update results instantaneously
            </p>
          </div>
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          noValidate
          className="mt-6 space-y-5"
        >
          {/* Annual Salary ($) */}
          <div>
            <label
              htmlFor="annual-salary"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Annual Salary ($)
            </label>
            <div className="relative mt-2">
              <span
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-base font-semibold text-slate-500"
                aria-hidden="true"
              >
                $
              </span>
              <input
                id="annual-salary"
                name="annualSalary"
                type="text"
                inputMode="decimal"
                value={inputs.annualSalary}
                onChange={handleFieldChange("annualSalary")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="52000"
                aria-invalid={Boolean(validation.errors.annualSalary)}
                aria-describedby={
                  validation.errors.annualSalary
                    ? "annual-salary-error"
                    : "annual-salary-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-9 pr-14 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.annualSalary
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                / yr
              </span>
            </div>
            {validation.errors.annualSalary ? (
              <p
                id="annual-salary-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.annualSalary}
              </p>
            ) : (
              <p id="annual-salary-hint" className="mt-1.5 text-xs text-slate-500">
                Enter your gross annual salary before taxes and deductions.
              </p>
            )}
          </div>

          {/* Hours Per Week */}
          <div>
            <label
              htmlFor="salary-hours-per-week"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Hours Per Week
            </label>
            <div className="relative mt-2">
              <input
                id="salary-hours-per-week"
                name="hoursPerWeek"
                type="text"
                inputMode="decimal"
                value={inputs.hoursPerWeek}
                onChange={handleFieldChange("hoursPerWeek")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="40"
                aria-invalid={Boolean(validation.errors.hoursPerWeek)}
                aria-describedby={
                  validation.errors.hoursPerWeek
                    ? "salary-hours-error"
                    : "salary-hours-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-16 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.hoursPerWeek
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                hrs / wk
              </span>
            </div>
            {validation.errors.hoursPerWeek ? (
              <p
                id="salary-hours-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.hoursPerWeek}
              </p>
            ) : (
              <p id="salary-hours-hint" className="mt-1.5 text-xs text-slate-500">
                Valid range: greater than 0 and up to 168 hours.
              </p>
            )}
          </div>

          {/* Weeks Per Year */}
          <div>
            <label
              htmlFor="salary-weeks-per-year"
              className="block text-sm font-semibold text-[#102B4C]"
            >
              Weeks Per Year
            </label>
            <div className="relative mt-2">
              <input
                id="salary-weeks-per-year"
                name="weeksPerYear"
                type="text"
                inputMode="decimal"
                value={inputs.weeksPerYear}
                onChange={handleFieldChange("weeksPerYear")}
                onKeyDown={handleKeyDownBlockInvalid}
                placeholder="52"
                aria-invalid={Boolean(validation.errors.weeksPerYear)}
                aria-describedby={
                  validation.errors.weeksPerYear
                    ? "salary-weeks-error"
                    : "salary-weeks-hint"
                }
                className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-16 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.weeksPerYear
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                wks / yr
              </span>
            </div>
            {validation.errors.weeksPerYear ? (
              <p
                id="salary-weeks-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {validation.errors.weeksPerYear}
              </p>
            ) : (
              <p id="salary-weeks-hint" className="mt-1.5 text-xs text-slate-500">
                Valid range: greater than 0 and up to 52 weeks.
              </p>
            )}
          </div>

          {/* Schedule Presets */}
          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Schedule Presets
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {SALARY_SCHEDULE_PRESETS.map((preset) => {
                const isSelected =
                  inputs.hoursPerWeek === preset.hoursPerWeek &&
                  inputs.weeksPerYear === preset.weeksPerYear;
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
                      className={`mt-0.5 text-[11px] ${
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

          {/* Reset Button */}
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
        aria-labelledby="salary-results-heading"
        aria-live="polite"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <h2
              id="salary-results-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Estimated Hourly &amp; Pay-Period Breakdown
            </h2>
            <p className="text-xs text-slate-500">
              Gross pre-tax earnings converted from annual salary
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
              Complete salary-to-hourly summary copied to your clipboard.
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
            {/* Most Prominent Result: Estimated Hourly Rate */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#102B4C] via-[#153864] to-[#1D4ED8] p-6 text-white shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Estimated Hourly Rate
                </p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-cyan-200 ring-1 ring-white/15">
                  Gross Pay (Before Taxes)
                </span>
              </div>

              <p className="mt-2 font-mono text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
                {formatUSD(results.hourlyRate)}
                <span className="ml-2 text-lg font-semibold text-cyan-200">
                  / hour
                </span>
              </p>

              <p className="mt-2.5 text-xs text-slate-200 sm:text-sm">
                Based on{" "}
                <span className="font-mono font-semibold text-white">
                  {formatUSD(results.annualSalary)}
                </span>{" "}
                divided across{" "}
                <span className="font-mono font-semibold text-cyan-200">
                  {formatHours(results.totalAnnualWorkingHours)} working hrs/yr
                </span>{" "}
                ({formatHours(validation.parsed.hoursPerWeek)} hrs/wk ×{" "}
                {formatHours(validation.parsed.weeksPerYear)} wks/yr)
              </p>
            </div>

            {/* Pay Period Results Grid */}
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Annual Salary
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                      {formatUSD(results.annualSalary)}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Total Annual Working Hours
                    </p>
                    <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[#2563EB]">
                      {formatHours(results.totalAnnualWorkingHours)} hrs
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-blue-50/40 p-4 transition-colors hover:border-[#2563EB]/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Monthly Pay
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.monthlyPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Annual salary ÷ 12 months
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-blue-50/40 p-4 transition-colors hover:border-[#2563EB]/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Biweekly Pay
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.biweeklyPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Annual salary ÷ ({formatHours(validation.parsed.weeksPerYear)} ÷ 2) periods
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-cyan-50/35 p-4 transition-colors hover:border-[#06B6D4]/40">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Weekly Pay
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.weeklyPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Annual salary ÷ {formatHours(validation.parsed.weeksPerYear)} weeks
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-cyan-50/35 p-4 transition-colors hover:border-[#06B6D4]/40">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Daily Pay
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.dailyPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Weekly pay ÷ 5 (assumes 5-day workweek)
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
                    Total Annual Working Hours ({formatHours(validation.parsed.hoursPerWeek)} hrs ×{" "}
                    {formatHours(validation.parsed.weeksPerYear)} wks)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatHours(results.totalAnnualWorkingHours)} hrs
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Hourly Rate ({formatUSD(results.annualSalary)} ÷{" "}
                    {formatHours(results.totalAnnualWorkingHours)} hrs)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#2563EB]">
                    {formatUSD(results.hourlyRate)} / hr
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Monthly Pay ({formatUSD(results.annualSalary)} ÷ 12)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.monthlyPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Biweekly Pay ({formatUSD(results.annualSalary)} ÷{" "}
                    {formatHours(validation.parsed.weeksPerYear / 2)} periods)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.biweeklyPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Weekly Pay ({formatUSD(results.annualSalary)} ÷{" "}
                    {formatHours(validation.parsed.weeksPerYear)} wks)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.weeklyPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-slate-600">
                    Daily Pay ({formatUSD(results.weeklyPay)} ÷ 5-day week)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.dailyPay)}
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
              hourly wage and pay-period breakdown.
            </p>
          </div>
        )}

        {/* Accuracy & Pre-tax Disclaimer */}
        <div
          role="note"
          aria-label="Important gross earnings disclaimer"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-medium text-[#102B4C]">
              This calculator provides estimated gross earnings before taxes and
              deductions. It does not account for overtime premiums, bonuses,
              commissions, paid leave, or other compensation adjustments.
            </p>
            <p className="text-slate-600">
              Daily Pay assumes a standard five-day workweek.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
