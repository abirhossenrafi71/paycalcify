"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  RotateCcw,
  Wallet,
} from "lucide-react";
import {
  DEFAULT_WEEKLY_PAY_INPUTS,
  OVERTIME_MULTIPLIER_OPTIONS,
  WEEKEND_MULTIPLIER_OPTIONS,
  WEEKLY_PAY_PRESETS,
  WEEK_DAYS,
  buildWeeklyPaySummaryText,
  calculateWeeklyPay,
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
  validateWeeklyPayInputs,
} from "@/lib/weeklyPay";

export default function WeeklyPayCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_WEEKLY_PAY_INPUTS);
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
    () => validateWeeklyPayInputs(inputs),
    [inputs]
  );

  const results = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateWeeklyPay(validation.parsed);
  }, [validation]);

  const handleFieldChange = (field) => (event) => {
    const sanitized = sanitizePositiveDecimalInput(event.target.value);
    setInputs((prev) => ({
      ...prev,
      [field]: sanitized,
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleDailyHourChange = (dayKey) => (event) => {
    const sanitized = sanitizePositiveDecimalInput(event.target.value);
    setInputs((prev) => ({
      ...prev,
      dailyHours: {
        ...prev.dailyHours,
        [dayKey]: sanitized,
      },
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleKeyDownBlockInvalid = (event) => {
    if (["-", "+", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const handleToggleWeekendPremium = () => {
    setInputs((prev) => ({
      ...prev,
      enableWeekendPremium: !prev.enableWeekendPremium,
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleApplyPreset = (preset) => {
    setInputs((prev) => ({
      ...prev,
      dailyHours: { ...preset.dailyHours },
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleReset = () => {
    setInputs({
      ...DEFAULT_WEEKLY_PAY_INPUTS,
      dailyHours: { ...DEFAULT_WEEKLY_PAY_INPUTS.dailyHours },
    });
    setCopyStatus("idle");
  };

  const handleCopyResults = async () => {
    if (!results) return;
    const summaryText = buildWeeklyPaySummaryText(validation.parsed, results);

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

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Weekly Schedule & Pay Rate Inputs */}
      <section
        aria-labelledby="weekly-pay-inputs-heading"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-7 lg:col-span-6"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/20">
            <Wallet className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="weekly-pay-inputs-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Weekly Rate &amp; Daily Hours
            </h2>
            <p className="text-xs text-slate-500">
              Enter your hourly rate, daily hours (Mon–Sun), and pay rules
            </p>
          </div>
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          noValidate
          className="mt-5 space-y-5"
        >
          {/* Hourly Rate + Regular Threshold */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="wp-hourly-rate"
                className="block text-sm font-semibold text-[#102B4C]"
              >
                Hourly Pay Rate ($)
              </label>
              <div className="relative mt-1.5">
                <span
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-semibold text-slate-500"
                  aria-hidden="true"
                >
                  $
                </span>
                <input
                  id="wp-hourly-rate"
                  type="text"
                  inputMode="decimal"
                  value={inputs.hourlyRate}
                  onChange={handleFieldChange("hourlyRate")}
                  onKeyDown={handleKeyDownBlockInvalid}
                  placeholder="25.00"
                  aria-invalid={Boolean(validation.errors.hourlyRate)}
                  className={`w-full rounded-xl border bg-slate-50/60 py-2.5 pl-8 pr-11 font-mono text-base font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 ${
                    validation.errors.hourlyRate
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  /hr
                </span>
              </div>
              {validation.errors.hourlyRate && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.errors.hourlyRate}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="wp-regular-threshold"
                className="block text-sm font-semibold text-[#102B4C]"
              >
                Regular Hours Threshold
              </label>
              <div className="relative mt-1.5">
                <input
                  id="wp-regular-threshold"
                  type="text"
                  inputMode="decimal"
                  value={inputs.regularHoursThreshold}
                  onChange={handleFieldChange("regularHoursThreshold")}
                  onKeyDown={handleKeyDownBlockInvalid}
                  placeholder="40"
                  aria-invalid={Boolean(validation.errors.regularHoursThreshold)}
                  className={`w-full rounded-xl border bg-slate-50/60 py-2.5 pl-3.5 pr-14 font-mono text-base font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 ${
                    validation.errors.regularHoursThreshold
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  hrs/wk
                </span>
              </div>
              {validation.errors.regularHoursThreshold && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.errors.regularHoursThreshold}
                </p>
              )}
            </div>
          </div>

          {/* Monday–Sunday Daily Hours */}
          <div className="border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#102B4C]">
                Monday–Sunday Working Hours
              </p>
              <span className="font-mono text-xs font-semibold text-[#2563EB]">
                Total: {validation.parsed.totalWeeklyHours.toFixed(2)} hrs
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {WEEK_DAYS.map((day) => {
                const dayError = validation.dailyErrors[day.key];
                return (
                  <div key={day.key}>
                    <label
                      htmlFor={`wp-day-${day.key}`}
                      className="flex items-center justify-between text-xs font-semibold text-slate-700"
                    >
                      <span>{day.label}</span>
                      {day.isWeekend && (
                        <span className="rounded bg-cyan-50 px-1.5 py-0.5 text-[10px] font-bold text-cyan-800">
                          Wknd
                        </span>
                      )}
                    </label>
                    <div className="relative mt-1">
                      <input
                        id={`wp-day-${day.key}`}
                        type="text"
                        inputMode="decimal"
                        value={inputs.dailyHours[day.key]}
                        onChange={handleDailyHourChange(day.key)}
                        onKeyDown={handleKeyDownBlockInvalid}
                        placeholder="0"
                        aria-invalid={Boolean(dayError)}
                        className={`w-full rounded-xl border bg-slate-50/60 py-2 pl-3 pr-8 font-mono text-sm font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 ${
                          dayError
                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                            : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                        }`}
                      />
                      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
                        h
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {(Object.keys(validation.dailyErrors).length > 0 ||
              validation.errors.weeklyHours) && (
              <div
                role="alert"
                className="mt-2.5 space-y-1 rounded-xl border border-red-200 bg-red-50/80 px-3 py-2 text-xs font-medium text-red-700"
              >
                {Object.values(validation.dailyErrors).map((err) => (
                  <p key={err} className="flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {err}
                  </p>
                ))}
                {validation.errors.weeklyHours && (
                  <p className="flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {validation.errors.weeklyHours}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Overtime & Weekend Multipliers */}
          <div className="grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
            {/* Overtime Multiplier */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="wp-overtime-multiplier"
                  className="text-sm font-semibold text-[#102B4C]"
                >
                  Overtime Multiplier
                </label>
                <div className="flex items-center gap-1">
                  {OVERTIME_MULTIPLIER_OPTIONS.map((opt) => {
                    const active =
                      Number(inputs.overtimeMultiplier) === Number(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({
                            ...prev,
                            overtimeMultiplier: opt.value,
                          }))
                        }
                        aria-pressed={active}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-[#2563EB] text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-blue-50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="relative mt-1.5">
                <input
                  id="wp-overtime-multiplier"
                  type="text"
                  inputMode="decimal"
                  value={inputs.overtimeMultiplier}
                  onChange={handleFieldChange("overtimeMultiplier")}
                  onKeyDown={handleKeyDownBlockInvalid}
                  placeholder="1.5"
                  aria-invalid={Boolean(validation.errors.overtimeMultiplier)}
                  className={`w-full rounded-xl border bg-slate-50/60 py-2.5 pl-3.5 pr-12 font-mono text-sm font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 ${
                    validation.errors.overtimeMultiplier
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-slate-400">
                  × rate
                </span>
              </div>
              {validation.errors.overtimeMultiplier && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.errors.overtimeMultiplier}
                </p>
              )}
            </div>

            {/* Weekend Multiplier + Optional Toggle */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="wp-weekend-multiplier"
                  className="text-sm font-semibold text-[#102B4C]"
                >
                  Weekend Multiplier
                </label>
                <button
                  type="button"
                  role="switch"
                  aria-checked={inputs.enableWeekendPremium}
                  onClick={handleToggleWeekendPremium}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                    inputs.enableWeekendPremium
                      ? "bg-cyan-50 text-cyan-800 ring-1 ring-[#06B6D4]/40"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      inputs.enableWeekendPremium ? "bg-[#06B6D4]" : "bg-slate-400"
                    }`}
                  />
                  {inputs.enableWeekendPremium ? "Enabled" : "Off"}
                </button>
              </div>

              <div className="relative mt-1.5">
                <input
                  id="wp-weekend-multiplier"
                  type="text"
                  inputMode="decimal"
                  disabled={!inputs.enableWeekendPremium}
                  value={inputs.weekendMultiplier}
                  onChange={handleFieldChange("weekendMultiplier")}
                  onKeyDown={handleKeyDownBlockInvalid}
                  placeholder="1.25"
                  aria-invalid={Boolean(validation.errors.weekendMultiplier)}
                  className={`w-full rounded-xl border bg-slate-50/60 py-2.5 pl-3.5 pr-12 font-mono text-sm font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                    validation.errors.weekendMultiplier
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-slate-400">
                  × rate
                </span>
              </div>

              {inputs.enableWeekendPremium && (
                <div className="mt-1.5 flex flex-wrap items-center gap-1">
                  {WEEKEND_MULTIPLIER_OPTIONS.map((opt) => {
                    const active =
                      Number(inputs.weekendMultiplier) === Number(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({
                            ...prev,
                            weekendMultiplier: opt.value,
                          }))
                        }
                        aria-pressed={active}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-[#102B4C] text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-blue-50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {validation.errors.weekendMultiplier && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.errors.weekendMultiplier}
                </p>
              )}
            </div>
          </div>

          {/* Schedule Presets */}
          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Weekly Schedule Presets
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {WEEKLY_PAY_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className="flex flex-col items-start rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-left transition-colors hover:border-[#2563EB]/40 hover:bg-blue-50/70"
                >
                  <span className="text-xs font-bold text-[#102B4C]">
                    {preset.label}
                  </span>
                  <span className="mt-0.5 text-[11px] text-slate-500">
                    {preset.detail}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset Calculator Button */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#102B4C] transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset Calculator
            </button>
          </div>
        </form>
      </section>

      {/* Right Column: Weekly Results Dashboard */}
      <section
        aria-labelledby="weekly-pay-results-heading"
        aria-live="polite"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-7 lg:col-span-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2
              id="weekly-pay-results-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Weekly Gross Pay Summary
            </h2>
            <p className="text-xs text-slate-500">
              Regular, overtime, and non-stacking weekend pay breakdown
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyResults}
              disabled={!results}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] disabled:cursor-not-allowed disabled:opacity-50 ${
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#102B4C] transition-colors hover:bg-slate-50"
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
            <span>Weekly pay summary copied to your clipboard.</span>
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
            {results.totalWeeklyHours === 0 && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs font-medium text-[#102B4C]"
              >
                <Info className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                <span>
                  All daily working hours are currently 0. Enter hours for at
                  least one day to estimate weekly pay.
                </span>
              </div>
            )}

            {/* Highlighted Total Weekly Gross Pay */}
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#102B4C] via-[#153864] to-[#1D4ED8] p-6 text-white shadow-inner">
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
                  {results.totalWeeklyHours.toFixed(2)} total hrs
                </span>{" "}
                ({results.regularHours.toFixed(2)} reg +{" "}
                {results.overtimeHours.toFixed(2)} OT) at{" "}
                <span className="font-mono font-semibold text-cyan-200">
                  {formatUSD(results.hourlyRate)}/hr
                </span>
              </p>
            </div>

            {/* 4 Key Metrics Cards */}
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-blue-50/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Regular Pay
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.regularPay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {results.regularHours.toFixed(2)} regular hrs ×{" "}
                  {formatUSD(results.hourlyRate)}/hr
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-cyan-50/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Overtime Pay
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#2563EB]">
                  {formatUSD(results.overtimePay)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {results.overtimeHours.toFixed(2)} OT hrs ×{" "}
                  {formatUSD(results.overtimeHourlyRate)}/hr (
                  {formatHours(validation.parsed.overtimeMultiplier)}×)
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Weekend Premium
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.weekendPremium)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {validation.parsed.enableWeekendPremium
                    ? `${results.regularWeekendHours.toFixed(2)} reg wknd hrs × +${formatUSD(results.weekendDifferentialRate)}/hr`
                    : "Weekend premium disabled"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Working Hours
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#102B4C]">
                  {results.totalWeeklyHours.toFixed(2)} hrs
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {results.regularHours.toFixed(2)} reg ·{" "}
                  {results.overtimeHours.toFixed(2)} OT
                </p>
              </div>
            </div>

            {/* Daily Earnings Breakdown */}
            <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B4C]">
                Daily Earnings Breakdown
              </h3>
              <div className="mt-2.5 divide-y divide-slate-200/60 text-xs">
                {results.dailyBreakdown.map((day) => (
                  <div
                    key={day.key}
                    className="flex flex-wrap items-center justify-between gap-2 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-20 font-semibold text-[#102B4C]">
                        {day.label}
                      </span>
                      <span className="font-mono text-slate-500">
                        {day.hours.toFixed(2)}h
                      </span>
                      {day.overtimeHours > 0 && (
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB]">
                          {day.overtimeHours.toFixed(2)}h OT
                        </span>
                      )}
                      {day.weekendPremium > 0 && (
                        <span className="rounded bg-cyan-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-800">
                          +{formatUSD(day.weekendPremium)} wknd
                        </span>
                      )}
                    </div>
                    <span className="font-mono font-bold tabular-nums text-[#102B4C]">
                      {formatUSD(day.totalPay)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-Step Calculation Summary */}
            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B4C]">
                Step-by-Step Calculation Summary
              </h3>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-1.5">
                  <dt className="text-slate-600">
                    1. Regular Pay ({results.regularHours.toFixed(2)} hrs ×{" "}
                    {formatUSD(results.hourlyRate)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.regularPay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-1.5">
                  <dt className="text-slate-600">
                    2. Overtime Pay ({results.overtimeHours.toFixed(2)} hrs ×{" "}
                    {formatUSD(results.overtimeHourlyRate)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.overtimePay)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-1.5">
                  <dt className="text-slate-600">
                    3. Weekend Premium ({results.regularWeekendHours.toFixed(2)}{" "}
                    reg wknd hrs × +{formatUSD(results.weekendDifferentialRate)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.weekendPremium)}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="font-semibold text-[#102B4C]">
                    4. Total Weekly Gross Pay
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
              Check Highlighted Inputs
            </h3>
            <p className="mx-auto mt-1 text-sm text-slate-600">
              Correct any invalid hourly rate, daily hours, or multiplier on the
              left to view your weekly pay summary.
            </p>
          </div>
        )}

        {/* Non-Stacking Rule & Pre-Tax Disclaimer */}
        <div
          role="note"
          aria-label="Weekly pay calculation assumptions and disclaimer"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-medium text-[#102B4C]">
              Non-stacking calculation rule: Regular hours (up to the weekly
              threshold) earn 1.0× base pay plus any weekend differential on
              regular Saturday/Sunday hours. Hours above the weekly threshold
              earn the overtime multiplier without double-counting weekend
              premiums on top of overtime.
            </p>
            <p className="text-slate-600">
              All figures represent estimated gross earnings before taxes and
              deductions. Actual overtime and weekend shift policies vary by
              employer, state law, and employment agreement.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
