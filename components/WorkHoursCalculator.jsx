"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Info,
  Moon,
  RotateCcw,
} from "lucide-react";
import {
  DEFAULT_WORK_HOURS_INPUTS,
  WORK_HOURS_PRESETS,
  buildWorkHoursSummaryText,
  calculateWorkHours,
  formatDecimalHours,
  sanitizeNonNegativeIntegerInput,
  validateWorkHoursInputs,
} from "@/lib/workHours";

export default function WorkHoursCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_WORK_HOURS_INPUTS);
  const [copyStatus, setCopyStatus] = useState("idle");
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const validation = useMemo(() => validateWorkHoursInputs(inputs), [inputs]);

  const results = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateWorkHours(validation.parsed);
  }, [validation]);

  const handleTimeChange = (field) => (event) => {
    setInputs((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
    if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
  };

  const handleBreakChange = (field) => (event) => {
    const sanitized = sanitizeNonNegativeIntegerInput(event.target.value);
    setInputs((prev) => ({
      ...prev,
      [field]: sanitized,
    }));
    if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
  };

  const handleKeyDownBlockNonDigit = (event) => {
    if (["-", "+", ".", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const handleApplyPreset = (preset) => {
    setInputs({
      clockIn: preset.clockIn,
      clockOut: preset.clockOut,
      breakHours: preset.breakHours,
      breakMinutes: preset.breakMinutes,
    });
    if (copyStatus !== "idle") {
      setCopyStatus("idle");
    }
  };

  const handleReset = () => {
    setInputs(DEFAULT_WORK_HOURS_INPUTS);
    setCopyStatus("idle");
  };

  const handleCopyResults = async () => {
    if (!results) return;

    const summaryText = buildWorkHoursSummaryText(results);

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
    inputs.clockIn === DEFAULT_WORK_HOURS_INPUTS.clockIn &&
    inputs.clockOut === DEFAULT_WORK_HOURS_INPUTS.clockOut &&
    inputs.breakHours === DEFAULT_WORK_HOURS_INPUTS.breakHours &&
    inputs.breakMinutes === DEFAULT_WORK_HOURS_INPUTS.breakMinutes;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Input Section */}
      <section
        aria-labelledby="work-hours-inputs-heading"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-5"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/20">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="work-hours-inputs-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Shift &amp; Break Inputs
            </h2>
            <p className="text-xs text-slate-500">
              Supports same-day and overnight shifts
            </p>
          </div>
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          noValidate
          className="mt-6 space-y-5"
        >
          {/* Clock In & Clock Out Times */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="work-clock-in"
                className="block text-sm font-semibold text-[#102B4C]"
              >
                Clock In Time
              </label>
              <input
                id="work-clock-in"
                name="clockIn"
                type="time"
                value={inputs.clockIn}
                onChange={handleTimeChange("clockIn")}
                aria-invalid={Boolean(validation.errors.clockIn)}
                aria-describedby={
                  validation.errors.clockIn ? "work-clock-in-error" : undefined
                }
                className={`mt-2 w-full rounded-xl border bg-slate-50/60 px-3.5 py-3 font-mono text-base font-semibold text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.clockIn
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              {validation.errors.clockIn && (
                <p
                  id="work-clock-in-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.errors.clockIn}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="work-clock-out"
                className="block text-sm font-semibold text-[#102B4C]"
              >
                Clock Out Time
              </label>
              <input
                id="work-clock-out"
                name="clockOut"
                type="time"
                value={inputs.clockOut}
                onChange={handleTimeChange("clockOut")}
                aria-invalid={Boolean(validation.errors.clockOut)}
                aria-describedby={
                  validation.errors.clockOut ? "work-clock-out-error" : undefined
                }
                className={`mt-2 w-full rounded-xl border bg-slate-50/60 px-3.5 py-3 font-mono text-base font-semibold text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                  validation.errors.clockOut
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
              {validation.errors.clockOut && (
                <p
                  id="work-clock-out-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.errors.clockOut}
                </p>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-500">
            If clock-out time is earlier than clock-in time, the calculator
            automatically treats it as an overnight shift ending the next day.
          </p>

          {/* Unpaid Break Duration */}
          <div>
            <p className="text-sm font-semibold text-[#102B4C]">
              Unpaid Break Duration
            </p>
            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="work-break-hours"
                  className="block text-xs font-medium text-slate-600"
                >
                  Break Duration Hours
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="work-break-hours"
                    name="breakHours"
                    type="text"
                    inputMode="numeric"
                    value={inputs.breakHours}
                    onChange={handleBreakChange("breakHours")}
                    onKeyDown={handleKeyDownBlockNonDigit}
                    placeholder="0"
                    aria-invalid={Boolean(
                      validation.errors.breakHours ||
                        validation.errors.breakDuration
                    )}
                    className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-12 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      validation.errors.breakHours ||
                      validation.errors.breakDuration
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                    }`}
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                    hrs
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="work-break-minutes"
                  className="block text-xs font-medium text-slate-600"
                >
                  Break Duration Minutes
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="work-break-minutes"
                    name="breakMinutes"
                    type="text"
                    inputMode="numeric"
                    value={inputs.breakMinutes}
                    onChange={handleBreakChange("breakMinutes")}
                    onKeyDown={handleKeyDownBlockNonDigit}
                    placeholder="30"
                    aria-invalid={Boolean(
                      validation.errors.breakMinutes ||
                        validation.errors.breakDuration
                    )}
                    className={`w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-12 font-mono text-base font-semibold tabular-nums text-[#102B4C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      validation.errors.breakMinutes ||
                      validation.errors.breakDuration
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                    }`}
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                    mins
                  </span>
                </div>
              </div>
            </div>

            {(validation.errors.breakHours ||
              validation.errors.breakMinutes ||
              validation.errors.breakDuration) && (
              <p
                role="alert"
                className="mt-2 flex items-start gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {validation.errors.breakHours ||
                    validation.errors.breakMinutes ||
                    validation.errors.breakDuration}
                </span>
              </p>
            )}
          </div>

          {/* Schedule Presets */}
          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Shift Presets
            </p>
            <div className="mt-2.5 grid gap-2">
              {WORK_HOURS_PRESETS.map((preset) => {
                const isSelected =
                  inputs.clockIn === preset.clockIn &&
                  inputs.clockOut === preset.clockOut &&
                  Number(inputs.breakHours || 0) * 60 +
                    Number(inputs.breakMinutes || 0) ===
                    Number(preset.breakHours) * 60 +
                      Number(preset.breakMinutes);

                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    aria-pressed={isSelected}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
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
        aria-labelledby="work-hours-results-heading"
        aria-live="polite"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-8 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <h2
              id="work-hours-results-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Net Working Hours Summary
            </h2>
            <p className="text-xs text-slate-500">
              Shift duration minus unpaid meal and rest breaks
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
            <span>Work hours calculation summary copied to your clipboard.</span>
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
            {/* Equal Times Info Notice */}
            {results.isEqualTimes && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs font-medium text-[#102B4C]"
              >
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <span>
                  Clock-in and clock-out times are identical, resulting in a
                  0-minute shift. Select a different clock-out time to calculate
                  a paid shift.
                </span>
              </div>
            )}

            {/* Most Prominent Banner: Net Working Hours */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#102B4C] via-[#153864] to-[#1D4ED8] p-6 text-white shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Net Working Hours
                </p>
                {results.isOvernight ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/20 px-3 py-1 text-[11px] font-semibold text-cyan-200 ring-1 ring-cyan-300/30">
                    <Moon className="h-3 w-3" aria-hidden="true" />
                    Overnight Shift (+1 day)
                  </span>
                ) : (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-cyan-200 ring-1 ring-white/15">
                    Same-Day Shift
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="font-mono text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">
                  {results.netHoursMinutesFormatted}
                </p>
                <span className="rounded-xl bg-white/10 px-3 py-1 font-mono text-base font-bold text-cyan-200 ring-1 ring-white/15">
                  {results.decimalHoursFormatted} hours
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-200 sm:text-sm">
                <span className="font-mono font-semibold text-white">
                  {results.clockInFormatted}
                </span>{" "}
                →{" "}
                <span className="font-mono font-semibold text-white">
                  {results.clockOutFormatted}
                  {results.isOvernight ? " (Next Day)" : ""}
                </span>{" "}
                minus{" "}
                <span className="font-mono font-semibold text-cyan-200">
                  {results.unpaidBreakFormatted}
                </span>{" "}
                unpaid break
              </p>
            </div>

            {/* Key Metrics Grid */}
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Clock In &amp; Clock Out
                </p>
                <p className="mt-1.5 font-mono text-lg font-bold text-[#102B4C]">
                  {results.clockInFormatted} → {results.clockOutFormatted}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {results.isOvernight
                    ? "Clock-out occurs on the following calendar day"
                    : "Same-day shift window"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Shift Duration
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-[#102B4C]">
                  {results.totalShiftFormatted}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatDecimalHours(results.totalShiftMinutes)} decimal hours
                  before break
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-blue-50/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Unpaid Break
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-[#102B4C]">
                  {results.unpaidBreakFormatted}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatDecimalHours(results.totalBreakMinutes)} hours deducted
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-cyan-50/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Decimal Hours Format
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-[#2563EB]">
                  {results.decimalHoursFormatted} hours
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {results.netHoursMinutesFormatted} (for payroll &amp;
                  timesheets)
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
                  <dt className="text-slate-600">Clock In Time</dt>
                  <dd className="font-mono font-bold text-[#102B4C]">
                    {results.clockInFormatted}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">Clock Out Time</dt>
                  <dd className="font-mono font-bold text-[#102B4C]">
                    {results.clockOutFormatted}
                    {results.isOvernight ? " (+1 day)" : ""}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Total Shift Duration (Clock Out − Clock In)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {results.totalShiftFormatted}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="text-slate-600">
                    Total Unpaid Break (Hours + Minutes)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    − {results.unpaidBreakFormatted}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <dt className="font-semibold text-[#102B4C]">
                    Net Working Time (Hours &amp; Minutes)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#2563EB]">
                    {results.netHoursMinutesFormatted}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="font-semibold text-[#102B4C]">
                    Decimal Hours (Minutes ÷ 60)
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#2563EB]">
                    {results.decimalHoursFormatted} hours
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
              Adjust Shift or Break Duration
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
              {validation.errors.breakDuration ||
                "Fix the highlighted input field on the left to calculate your net working hours."}
            </p>
          </div>
        )}

        {/* Informational Note */}
        <div
          role="note"
          aria-label="Work hours calculation note"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <p className="font-medium text-[#102B4C]">
            Decimal hours convert remaining minutes by dividing by 60 (for
            example, 30 minutes = 0.50 hours), which is the standard format used
            by U.S. payroll systems. Unpaid meal and rest break rules depend on
            company policy and applicable federal or state labor regulations.
          </p>
        </div>
      </section>
    </div>
  );
}
