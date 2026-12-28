import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  CalendarClock,
  ChevronRight,
  HelpCircle,
  Info,
  ListChecks,
} from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import TimeCardCalculator from "@/components/TimeCardCalculator";
import { buildCalculatorJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Time Card Calculator - Free Weekly Timesheet & Pay | PayCalcify",
  description:
    "Log Monday through Sunday shifts, split shifts, overnight hours, and unpaid breaks to total weekly hours, overtime, and estimated gross paycheck.",
  path: "/calculators/time-card",
  keywords: [
    "time card calculator",
    "weekly timesheet calculator",
    "clock in clock out timesheet",
    "split shift hours calculator",
    "weekly hours and overtime calculator",
  ],
});

const INSTRUCTIONS = [
  {
    step: "1. Set Pay Rate & Overtime Rules",
    detail:
      "Enter your base hourly pay rate, weekly regular hours threshold (40 hours by default), and overtime multiplier (such as 1.5x or 2.0x).",
  },
  {
    step: "2. Enter Daily Clock-In & Out Times",
    detail:
      "Review or edit shifts from Monday through Sunday, enter unpaid break minutes per shift, or click Add Shift to log multiple split shifts on the same day.",
  },
  {
    step: "3. Review Weekly Hours & Gross Pay",
    detail:
      "View automatic daily totals, total weekly working hours, regular vs. overtime hours, and estimated gross weekly pay—then copy or reset anytime.",
  },
];

const FORMULAS = [
  {
    name: "Net Shift Hours",
    formula: "((Clock Out − Clock In) − Unpaid Break) ÷ 60",
    note: "Clock-out times earlier than clock-in roll forward 24 hours for overnight shifts.",
  },
  {
    name: "Weekly Total Hours",
    formula: "Sum of Net Hours Across Monday–Sunday Shifts",
    note: "Combines all valid single and split shifts across the 7-day timesheet.",
  },
  {
    name: "Regular vs. Overtime Split",
    formula: "Reg = min(Total, Threshold) · OT = max(Total − Threshold, 0)",
    note: "Separates straight-time hours up to your weekly threshold from hours eligible for your overtime multiplier.",
  },
  {
    name: "Total Weekly Gross Pay",
    formula: "(Regular Hrs × Rate) + (OT Hrs × Rate × OT Multiplier)",
    note: "Combined estimated weekly gross pay before taxes or benefit withholdings.",
  },
];

const EXAMPLE_ROWS = [
  {
    label: "Monday–Thursday (4 days)",
    math: "8.50h − 0.50h break each",
    result: "32.00 hrs",
  },
  {
    label: "Friday Split Shifts (2 shifts)",
    math: "8:00–12:00 (4h) + 1:00–5:00 (4h)",
    result: "8.00 hrs",
  },
  {
    label: "Saturday Morning Shift",
    math: "9:00 AM–1:00 PM (0m break)",
    result: "4.00 hrs",
  },
  {
    label: "Regular Pay (40 hrs @ $22.00/hr)",
    math: "40.00 × $22.00",
    result: "$880.00",
  },
  {
    label: "Overtime Pay (4 hrs @ $33.00/hr)",
    math: "4.00 × ($22.00 × 1.5)",
    result: "$132.00",
  },
  {
    label: "Total Weekly Gross Pay",
    math: "$880.00 + $132.00",
    result: "$1,012.00",
  },
];

const MINUTE_CONVERSION = [
  { mins: "15 minutes", decimal: "0.25 hrs", note: "Quarter hour break or shift remainder" },
  { mins: "20 minutes", decimal: "0.33 hrs", note: "Rounded to 2 decimals" },
  { mins: "30 minutes", decimal: "0.50 hrs", note: "Standard unpaid lunch deduction" },
  { mins: "45 minutes", decimal: "0.75 hrs", note: "Three-quarter hour" },
];

const FAQS = [
  {
    question: "Can I log more than one shift on the same day?",
    answer:
      "Yes. Click Add Shift on any day card to record split shifts (such as a morning shift and an evening shift) with separate clock-in, clock-out, and unpaid break entries.",
  },
  {
    question: "Does the time card calculator support overnight shifts?",
    answer:
      "Yes. If a shift's clock-out time is earlier than its clock-in time (for example, 10:00 PM to 06:00 AM), the shift is automatically treated as ending the next calendar day and labeled Overnight.",
  },
  {
    question: "How are regular hours and overtime hours split?",
    answer:
      "By default, total weekly working hours up to your configured Weekly OT Threshold (40 hours) are counted as regular hours, and hours above that threshold are multiplied by your Overtime Multiplier. Because overtime rules vary by state, jurisdiction, and employer policy, you can customize both fields.",
  },
  {
    question: "What is the difference between Work Hours and Time Card calculators?",
    answer:
      "PayCalcify's Work Hours Calculator checks one shift at a time for quick duration and decimal conversion, while the Time Card Calculator totals a full Monday–Sunday week with split shifts, hourly pay rates, and weekly overtime.",
  },
  {
    question: "Does this calculator guarantee legal payroll compliance?",
    answer:
      "No. PayCalcify's Time Card Calculator provides simplified gross pre-tax planning estimates based strictly on the shifts and rules you enter. Some jurisdictions (such as California) require daily overtime after 8 hours, meal-break penalties, or blended regular-rate calculations.",
  },
];

const RELATED_TOOLS = [
  {
    title: "Work Hours Calculator",
    href: "/calculators/work-hours",
    desc: "Quickly check a single shift or overnight period without filling a full weekly timesheet.",
  },
  {
    title: "Weekly Pay Calculator",
    href: "/calculators/weekly-pay",
    desc: "Enter numeric daily hours directly when you already know hours per day or need weekend differentials.",
  },
  {
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    desc: "Estimate straight-time vs. 1.5x or 2.0x overtime pay from a total weekly hours figure.",
  },
  {
    title: "Biweekly Pay Calculator",
    href: "/calculators/biweekly-pay",
    desc: "Project two-week 14-day gross paychecks and annualized income.",
  },
];

export default function TimeCardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Time Card Calculator",
          description: metadata.description,
          path: "/calculators/time-card",
        })}
      />
      <Navbar />

      <main className="flex-1">
        {/* Header + Interactive Time Card */}
        <section className="bg-gradient-to-b from-[#F4F8FF] via-white to-[#F8FAFC] pb-16 pt-8 sm:pb-20 sm:pt-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                <li>
                  <Link
                    href="/"
                    className="font-medium transition-colors hover:text-[#102B4C]"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </li>
                <li>
                  <Link
                    href="/#calculators"
                    className="font-medium transition-colors hover:text-[#102B4C]"
                  >
                    Calculators
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </li>
                <li aria-current="page" className="font-semibold text-[#102B4C]">
                  Time Card Calculator
                </li>
              </ol>
            </nav>

            {/* Title, Description & Internal Links */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                Weekly Timesheet &amp; Pay Estimator · Gross Pre-Tax
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Time Card Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Track daily and split clock-in/clock-out shifts across Monday
                through Sunday, subtract unpaid breaks, support overnight hours,
                and estimate weekly regular and overtime gross pay.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/calculators/work-hours"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Work Hours Calculator
                </Link>
                <Link
                  href="/calculators/weekly-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Weekly Pay Calculator
                </Link>
                <Link
                  href="/calculators/overtime-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Overtime Pay Calculator
                </Link>
              </div>
            </div>

            {/* Interactive Time Card Calculator */}
            <div className="mt-10">
              <TimeCardCalculator />
            </div>
          </div>
        </section>

        {/* Instructions, Assumptions & Formulas Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                Instructions
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Use the Weekly Time Card Calculator
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Organize daily shifts, account for unpaid meal breaks, and
                verify gross weekly pay before taxes using your configured
                weekly overtime threshold.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {INSTRUCTIONS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200/85 bg-slate-50/50 p-6"
                >
                  <h3 className="text-base font-bold text-[#102B4C]">
                    {item.step}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Assumptions Callout */}
            <div className="mt-10 rounded-3xl border border-blue-200/80 bg-[#F4F8FF]/70 p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102B4C] text-cyan-300">
                  <Info className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#102B4C]">
                    Timesheet Assumptions &amp; Payroll Scope
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-700 sm:grid-cols-2 sm:gap-x-6">
                    <li>
                      • <strong className="text-[#102B4C]">7-Day Weekly Threshold:</strong>{" "}
                      Default overtime begins after 40 total net weekly hours (configurable for employer policy).
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Exact Minute Totals:</strong>{" "}
                      Sums net shift minutes across Monday–Sunday without assuming employer timeclock rounding.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Overnight &amp; Split Shifts:</strong>{" "}
                      Supports multiple punches per day and automatic rollover when Clock Out precedes Clock In.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Gross Pre-Tax Estimates Only:</strong>{" "}
                      Does not subtract federal/state/FICA taxes, deductions, or enforce jurisdiction-specific daily OT laws.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Formulas */}
            <div className="mt-14 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Formulas
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                Timesheet Hours &amp; Gross Pay Formulas
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {FORMULAS.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-slate-200/85 bg-slate-50/50 p-6"
                >
                  <h3 className="text-base font-bold text-[#102B4C]">
                    {item.name}
                  </h3>
                  <p className="mt-2 rounded-xl bg-white px-3.5 py-2.5 font-mono text-xs font-semibold text-[#2563EB] ring-1 ring-slate-200/80">
                    {item.formula}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Worked Example Section */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
              <div className="grid lg:grid-cols-12">
                <div className="bg-[#102B4C] p-8 text-white sm:p-10 lg:col-span-5">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-white/15">
                    Worked Example
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    44-Hour Split-Shift Weekly Timesheet
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Suppose an hourly worker earning{" "}
                    <strong className="text-white">$22.00 per hour</strong>{" "}
                    logs 8 net hours Monday–Thursday, works two 4-hour split
                    shifts on Friday, and works a 4-hour Saturday shift with a
                    40-hour weekly overtime threshold at 1.5×.
                  </p>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-xs uppercase tracking-wider text-cyan-200">
                      Total Weekly Gross Pay
                    </p>
                    <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                      $1,012.00
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      44.00 total hours ($880.00 regular + $132.00 overtime).
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:p-10 lg:col-span-7">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B4C]">
                    Weekly Timesheet Breakdown
                  </h3>
                  <div className="mt-4 divide-y divide-slate-100">
                    {EXAMPLE_ROWS.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-wrap items-center justify-between gap-2 py-3.5"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#102B4C]">
                            {row.label}
                          </p>
                          <p className="font-mono text-xs text-slate-500">
                            {row.math}
                          </p>
                        </div>
                        <p className="font-mono text-lg font-bold tabular-nums text-[#2563EB]">
                          {row.result}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Minute-to-Decimal Timesheet Chart */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
                Quick Timesheet Break &amp; Minute-to-Decimal Guide
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Payroll timesheets multiply decimal hours rather than base-60
                minutes. Here are common punch remainders converted to decimal
                hours:
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {MINUTE_CONVERSION.map((item) => (
                  <div
                    key={item.mins}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {item.mins}
                    </p>
                    <p className="mt-1 font-mono text-2xl font-extrabold text-[#2563EB]">
                      {item.decimal}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                FAQ
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Answers to common questions about weekly timesheets, split
                shifts, overnight hours, and gross pay estimates.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {FAQS.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/40 p-6"
                >
                  <h3 className="text-base font-bold text-[#102B4C]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Related Calculators Internal Links */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
              Related PayCalcify Calculators
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Explore more free U.S. time-tracking and gross wage estimators.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RELATED_TOOLS.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#102B4C] group-hover:text-[#2563EB]">
                      {tool.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {tool.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                    Open Calculator
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
