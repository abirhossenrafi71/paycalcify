"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CalendarClock,
  Check,
  Copy,
  Info,
  Moon,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  DAYS_OF_WEEK,
  DEFAULT_TIME_CARD_SETTINGS,
  TIME_CARD_PRESETS,
  buildTimeCardSummaryText,
  calculateTimeCard,
  createDefaultShifts,
  formatDecimalHours,
  formatHours,
  formatHoursMinutes,
  formatShortDuration,
  formatUSD,
  sanitizeNonNegativeIntegerInput,
  sanitizePositiveDecimalInput,
  validateTimeCard,
} from "@/lib/timeCard";

const MULTIPLIER_QUICK_OPTIONS = [
  { label: "1.5x", value: "1.5" },
  { label: "2.0x", value: "2.0" },
];

export default function TimeCardCalculator() {
  const [settings, setSettings] = useState(DEFAULT_TIME_CARD_SETTINGS);
  const [shifts, setShifts] = useState(() => createDefaultShifts());
  const [copyStatus, setCopyStatus] = useState("idle");
  const nextShiftCounterRef = useRef(1);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const validation = useMemo(
    () => validateTimeCard(settings, shifts),
    [settings, shifts]
  );

  const results = useMemo(() => {
    if (!validation.isValid) {
      return null;
    }
    return calculateTimeCard(
      validation.parsedSettings,
      shifts,
      validation.evaluatedShifts
    );
  }, [validation, shifts]);

  const handleSettingChange = (field) => (event) => {
    const sanitized = sanitizePositiveDecimalInput(event.target.value);
    setSettings((prev) => ({
      ...prev,
      [field]: sanitized,
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleKeyDownBlockInvalidDecimal = (event) => {
    if (["-", "+", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const handleKeyDownBlockNonDigit = (event) => {
    if (["-", "+", ".", "e", "E"].includes(event.key)) {
      event.preventDefault();
    }
  };

  const handleSelectMultiplier = (value) => {
    setSettings((prev) => ({
      ...prev,
      overtimeMultiplier: value,
    }));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleShiftChange = (shiftId, field) => (event) => {
    const value =
      field === "breakMinutes"
        ? sanitizeNonNegativeIntegerInput(event.target.value)
        : event.target.value;

    setShifts((prev) =>
      prev.map((shift) =>
        shift.id === shiftId ? { ...shift, [field]: value } : shift
      )
    );
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleAddShift = (day) => {
    const newId = `shift-${day.slice(0, 3).toLowerCase()}-${nextShiftCounterRef.current}`;
    nextShiftCounterRef.current += 1;

    const existingForDay = shifts.filter((shift) => shift.day === day);
    const defaultNewShift =
      existingForDay.length === 0
        ? { id: newId, day, clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" }
        : { id: newId, day, clockIn: "13:00", clockOut: "17:00", breakMinutes: "0" };

    setShifts((prev) => [...prev, defaultNewShift]);
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleRemoveShift = (shiftId) => {
    setShifts((prev) => prev.filter((shift) => shift.id !== shiftId));
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleApplyPreset = (preset) => {
    setShifts(preset.createShifts());
    if (copyStatus !== "idle") setCopyStatus("idle");
  };

  const handleReset = () => {
    setSettings(DEFAULT_TIME_CARD_SETTINGS);
    setShifts(createDefaultShifts());
    setCopyStatus("idle");
  };

  const handleCopyResults = async () => {
    if (!results) return;

    const summaryText = buildTimeCardSummaryText(
      validation.parsedSettings,
      results
    );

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
      {/* Left Column: Pay Settings + Daily Time Card Shifts */}
      <div className="space-y-6 lg:col-span-7">
        {/* Pay & Overtime Configuration Card */}
        <section
          aria-labelledby="time-card-settings-heading"
          className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/20">
                <CalendarClock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="time-card-settings-heading"
                  className="text-lg font-bold text-[#102B4C]"
                >
                  Pay Rate &amp; Overtime Rules
                </h2>
                <p className="text-xs text-slate-500">
                  Configure hourly rate, weekly threshold, and overtime multiplier
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {/* Hourly Pay Rate */}
            <div>
              <label
                htmlFor="tc-hourly-rate"
                className="block text-xs font-semibold uppercase tracking-wider text-[#102B4C]"
              >
                Hourly Pay Rate ($)
              </label>
              <div className="relative mt-2">
                <span
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-semibold text-slate-500"
                  aria-hidden="true"
                >
                  $
                </span>
                <input
                  id="tc-hourly-rate"
                  type="text"
                  inputMode="decimal"
                  value={settings.hourlyRate}
                  onChange={handleSettingChange("hourlyRate")}
                  onKeyDown={handleKeyDownBlockInvalidDecimal}
                  placeholder="22.00"
                  aria-invalid={Boolean(validation.settingsErrors.hourlyRate)}
                  className={`w-full rounded-xl border bg-slate-50/60 py-2.5 pl-8 pr-10 font-mono text-sm font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 ${
                    validation.settingsErrors.hourlyRate
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
                  /hr
                </span>
              </div>
              {validation.settingsErrors.hourlyRate && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.settingsErrors.hourlyRate}
                </p>
              )}
            </div>

            {/* Weekly Regular Threshold */}
            <div>
              <label
                htmlFor="tc-regular-threshold"
                className="block text-xs font-semibold uppercase tracking-wider text-[#102B4C]"
              >
                Weekly OT Threshold
              </label>
              <div className="relative mt-2">
                <input
                  id="tc-regular-threshold"
                  type="text"
                  inputMode="decimal"
                  value={settings.regularHoursThreshold}
                  onChange={handleSettingChange("regularHoursThreshold")}
                  onKeyDown={handleKeyDownBlockInvalidDecimal}
                  placeholder="40"
                  aria-invalid={Boolean(
                    validation.settingsErrors.regularHoursThreshold
                  )}
                  className={`w-full rounded-xl border bg-slate-50/60 py-2.5 pl-3.5 pr-11 font-mono text-sm font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 ${
                    validation.settingsErrors.regularHoursThreshold
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
                  hrs
                </span>
              </div>
              {validation.settingsErrors.regularHoursThreshold && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.settingsErrors.regularHoursThreshold}
                </p>
              )}
            </div>

            {/* Overtime Multiplier */}
            <div>
              <div className="flex items-center justify-between gap-1">
                <label
                  htmlFor="tc-ot-multiplier"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#102B4C]"
                >
                  OT Multiplier
                </label>
                <div className="flex items-center gap-1">
                  {MULTIPLIER_QUICK_OPTIONS.map((opt) => {
                    const active =
                      Number(settings.overtimeMultiplier) === Number(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelectMultiplier(opt.value)}
                        aria-pressed={active}
                        className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-[#2563EB] text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#102B4C]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="relative mt-2">
                <input
                  id="tc-ot-multiplier"
                  type="text"
                  inputMode="decimal"
                  value={settings.overtimeMultiplier}
                  onChange={handleSettingChange("overtimeMultiplier")}
                  onKeyDown={handleKeyDownBlockInvalidDecimal}
                  placeholder="1.5"
                  aria-invalid={Boolean(
                    validation.settingsErrors.overtimeMultiplier
                  )}
                  className={`w-full rounded-xl border bg-slate-50/60 py-2.5 pl-3.5 pr-9 font-mono text-sm font-semibold tabular-nums text-[#102B4C] focus:bg-white focus:outline-none focus:ring-2 ${
                    validation.settingsErrors.overtimeMultiplier
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] text-slate-400">
                  ×
                </span>
              </div>
              {validation.settingsErrors.overtimeMultiplier && (
                <p
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {validation.settingsErrors.overtimeMultiplier}
                </p>
              )}
            </div>
          </div>

          {/* Weekly Schedule Presets */}
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Sample Week Presets
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-blue-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Default Week
              </button>
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {TIME_CARD_PRESETS.map((preset) => (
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
        </section>

        {/* Weekly Time Card Daily Entries */}
        <section
          aria-labelledby="time-card-entries-heading"
          className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2
                id="time-card-entries-heading"
                className="text-lg font-bold text-[#102B4C]"
              >
                Daily Clock-In &amp; Clock-Out Entries
              </h2>
              <p className="text-xs text-slate-500">
                Add multiple shifts per day or remove unused days. Overnight
                shifts are supported automatically.
              </p>
            </div>
          </div>

          {validation.settingsErrors.weeklyTotal && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validation.settingsErrors.weeklyTotal}</span>
            </div>
          )}

          <div className="mt-5 space-y-4">
            {DAYS_OF_WEEK.map((day) => {
              const dayShifts = shifts.filter((shift) => shift.day === day);
              const dayValidMinutes = dayShifts.reduce((sum, shift) => {
                const ev = validation.evaluatedShifts[shift.id];
                return sum + (ev && ev.isValid ? ev.netMinutes : 0);
              }, 0);

              return (
                <div
                  key={day}
                  className="rounded-2xl border border-slate-200/85 bg-slate-50/45 p-4"
                >
                  {/* Day Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm font-bold text-[#102B4C]">{day}</h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${
                          dayValidMinutes > 0
                            ? "bg-blue-50 text-[#2563EB] ring-1 ring-blue-200/80"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {formatDecimalHours(dayValidMinutes)} hrs
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddShift(day)}
                      className="inline-flex items-center gap-1 rounded-lg border border-blue-200/80 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-blue-50"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add Shift
                    </button>
                  </div>

                  {/* Shifts List for Day */}
                  {dayShifts.length > 0 ? (
                    <div className="mt-3 space-y-3">
                      {dayShifts.map((shift, index) => {
                        const ev = validation.evaluatedShifts[shift.id];
                        const shiftError = validation.shiftErrors[shift.id];

                        return (
                          <div
                            key={shift.id}
                            className={`rounded-xl border bg-white p-3.5 ${
                              shiftError ? "border-red-300" : "border-slate-200/80"
                            }`}
                          >
                            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-slate-500">
                                  Shift {index + 1}
                                </span>
                                {ev?.isOvernight && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2 py-0.5 text-[11px] font-semibold text-cyan-800 ring-1 ring-cyan-200">
                                    <Moon className="h-3 w-3" aria-hidden="true" />
                                    Overnight
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs font-bold tabular-nums text-[#102B4C]">
                                  {ev && ev.isValid
                                    ? `${formatDecimalHours(ev.netMinutes)} hrs`
                                    : "—"}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveShift(shift.id)}
                                  aria-label={`Remove Shift ${index + 1} on ${day}`}
                                  className="inline-flex items-center gap-1 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                              <div>
                                <label
                                  htmlFor={`${shift.id}-in`}
                                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                                >
                                  Clock In
                                </label>
                                <input
                                  id={`${shift.id}-in`}
                                  type="time"
                                  value={shift.clockIn}
                                  onChange={handleShiftChange(shift.id, "clockIn")}
                                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-2 font-mono text-sm font-semibold text-[#102B4C] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                                />
                              </div>

                              <div>
                                <label
                                  htmlFor={`${shift.id}-out`}
                                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                                >
                                  Clock Out
                                </label>
                                <input
                                  id={`${shift.id}-out`}
                                  type="time"
                                  value={shift.clockOut}
                                  onChange={handleShiftChange(shift.id, "clockOut")}
                                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-2 font-mono text-sm font-semibold text-[#102B4C] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                                />
                              </div>

                              <div>
                                <label
                                  htmlFor={`${shift.id}-break`}
                                  className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                                >
                                  Break (mins)
                                </label>
                                <input
                                  id={`${shift.id}-break`}
                                  type="text"
                                  inputMode="numeric"
                                  value={shift.breakMinutes}
                                  onChange={handleShiftChange(
                                    shift.id,
                                    "breakMinutes"
                                  )}
                                  onKeyDown={handleKeyDownBlockNonDigit}
                                  placeholder="0"
                                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-2 font-mono text-sm font-semibold tabular-nums text-[#102B4C] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                                />
                              </div>
                            </div>

                            {shiftError && (
                              <p
                                role="alert"
                                className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
                              >
                                <AlertCircle
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                {shiftError}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-slate-400">
                      No shifts logged for {day}.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Right Column: Weekly Results Dashboard & Breakdown */}
      <section
        aria-labelledby="time-card-results-heading"
        aria-live="polite"
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.14)] sm:p-7 lg:sticky lg:top-24 lg:col-span-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2
              id="time-card-results-heading"
              className="text-lg font-bold text-[#102B4C]"
            >
              Weekly Time Card Summary
            </h2>
            <p className="text-xs text-slate-500">
              Estimated gross pay before taxes and deductions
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
            <span>Weekly time card summary copied to your clipboard.</span>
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
            {/* Prominent Total Estimated Gross Pay Card */}
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#102B4C] via-[#153864] to-[#1D4ED8] p-5 text-white shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Total Estimated Gross Pay
                </p>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200 ring-1 ring-white/15">
                  Gross Before Taxes
                </span>
              </div>

              <p className="mt-2 font-mono text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">
                {formatUSD(results.totalGrossPay)}
              </p>

              <p className="mt-2 text-xs text-slate-200">
                <span className="font-mono font-semibold text-white">
                  {formatDecimalHours(results.totalWeeklyMinutes)} total hrs
                </span>{" "}
                ({results.regularHours.toFixed(2)} reg +{" "}
                {results.overtimeHours.toFixed(2)} OT)
              </p>
            </div>

            {/* Hours & Pay Grid */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Weekly Total Hours
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-[#102B4C]">
                  {formatDecimalHours(results.totalWeeklyMinutes)} hrs
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {formatHoursMinutes(results.totalWeeklyMinutes)}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Unpaid Breaks Total
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-[#102B4C]">
                  {formatShortDuration(results.totalBreakMinutes)}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Across {shifts.length}{" "}
                  {shifts.length === 1 ? "shift" : "shifts"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-blue-50/40 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Regular Pay ({results.regularHours.toFixed(2)} hrs)
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-[#102B4C]">
                  {formatUSD(results.regularPay)}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  At {formatUSD(validation.parsedSettings.hourlyRate)}/hr
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-cyan-50/40 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Overtime Pay ({results.overtimeHours.toFixed(2)} hrs)
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-[#2563EB]">
                  {formatUSD(results.overtimePay)}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  At {formatUSD(results.overtimeHourlyRate)}/hr (
                  {formatHours(validation.parsedSettings.overtimeMultiplier)}×)
                </p>
              </div>
            </div>

            {/* Daily Working Hours Summary */}
            <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B4C]">
                Daily Working Hours
              </h3>
              <dl className="mt-2.5 space-y-1.5 text-xs">
                {results.dailyTotals.map((dayItem) => (
                  <div
                    key={dayItem.day}
                    className="flex items-center justify-between border-b border-slate-200/60 pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-medium text-slate-600">
                      {dayItem.day}{" "}
                      <span className="text-slate-400">
                        ({dayItem.shiftCount}{" "}
                        {dayItem.shiftCount === 1 ? "shift" : "shifts"})
                      </span>
                    </dt>
                    <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                      {dayItem.formattedDecimal} hrs
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Calculation Breakdown */}
            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B4C]">
                Calculation Breakdown
              </h3>
              <dl className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/60 pb-1.5">
                  <dt className="text-slate-600">
                    Regular Pay ({results.regularHours.toFixed(2)} hrs ×{" "}
                    {formatUSD(validation.parsedSettings.hourlyRate)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.regularPay)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/60 pb-1.5">
                  <dt className="text-slate-600">
                    Overtime Pay ({results.overtimeHours.toFixed(2)} hrs ×{" "}
                    {formatUSD(results.overtimeHourlyRate)})
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#102B4C]">
                    {formatUSD(results.overtimePay)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="font-semibold text-[#102B4C]">
                    Total Gross Weekly Pay
                  </dt>
                  <dd className="font-mono font-bold tabular-nums text-[#2563EB]">
                    {formatUSD(results.totalGrossPay)}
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
              Fix Highlighted Time Card Entries
            </h3>
            <p className="mx-auto mt-1 text-sm text-slate-600">
              Review the highlighted pay settings or shift entries on the left
              to view your weekly hours and estimated gross pay.
            </p>
          </div>
        )}

        {/* Overtime & Gross Pay Disclaimer */}
        <div
          role="note"
          aria-label="Time card estimate and overtime disclaimer"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <p className="font-medium text-[#102B4C]">
            This time card calculator provides simplified gross earnings
            estimates before taxes and deductions using your configurable weekly
            threshold. Overtime rules—including daily overtime, exemptions, and
            regular-rate calculations—vary by jurisdiction and employer policy.
            Results do not represent legal payroll compliance.
          </p>
        </div>
      </section>
    </div>
  );
}
