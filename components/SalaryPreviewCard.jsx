import Link from "next/link";
import { ArrowRight, Calculator, Clock, DollarSign, Info } from "lucide-react";
import { SAMPLE_PREVIEW_DATA } from "@/data/calculators";

export default function SalaryPreviewCard() {
  return (
    <div
      id="preview"
      className="relative mx-auto w-full max-w-lg scroll-mt-24 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_50px_-15px_rgba(11,31,58,0.14)] sm:p-7"
    >
      {/* Subtle top accent bar */}
      <div
        className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-[#0B1F3A] via-blue-600 to-sky-400"
        aria-hidden="true"
      />

      {/* Card header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0B1F3A]">
              {SAMPLE_PREVIEW_DATA.modeLabel}
            </p>
            <p className="text-xs text-slate-500">
              U.S. 2,080-Hour Gross Pay Preview
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200/80">
          <span
            className="h-1.5 w-1.5 rounded-full bg-blue-600"
            aria-hidden="true"
          />
          {SAMPLE_PREVIEW_DATA.badge}
        </span>
      </div>

      {/* Realistic sample inputs */}
      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
        {SAMPLE_PREVIEW_DATA.inputs.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200/80 bg-slate-50/75 px-3 py-2.5"
          >
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              {item.label}
            </p>
            <p className="mt-1 font-mono text-base font-bold tabular-nums text-[#0B1F3A] sm:text-lg">
              {item.value}
              <span className="ml-0.5 text-xs font-medium text-slate-500">
                {item.unit}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Primary result panel */}
      <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#0B1F3A] via-[#102A4C] to-[#173D70] p-5 text-white shadow-inner">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-sky-200">
              Estimated Annual Gross Salary
            </p>
            <p className="mt-1.5 font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
              {SAMPLE_PREVIEW_DATA.annualGross}
              <span className="ml-1.5 text-sm font-medium text-sky-200">
                / year
              </span>
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/15">
            <DollarSign className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-sky-100/90">
          <Clock className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
          <span>Based on {SAMPLE_PREVIEW_DATA.annualHours}</span>
        </div>
      </div>

      {/* Pay period breakdown grid */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
        {SAMPLE_PREVIEW_DATA.breakdowns.map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-blue-50/40 px-3.5 py-3 transition-colors hover:border-blue-200 hover:bg-blue-50/75"
          >
            <span className="text-xs font-medium text-slate-600">
              {item.label}
            </span>
            <span className="mt-1 font-mono text-base font-bold tabular-nums text-[#0B1F3A]">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Actionable preview note */}
      <div className="mt-4 flex flex-col justify-between gap-2.5 rounded-xl bg-slate-50 px-3.5 py-3 text-xs text-slate-600 ring-1 ring-slate-200/70 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
            aria-hidden="true"
          />
          <p>
            Sample pre-tax gross pay. Customize your own rate, hours, and weeks.
          </p>
        </div>
        <Link
          href="/calculators/hourly-to-salary"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#2563EB] transition-colors hover:text-[#102B4C]"
        >
          Open Calculator
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
