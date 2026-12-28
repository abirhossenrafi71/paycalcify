import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Info,
  ListChecks,
  Wallet,
} from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import WeeklyPayCalculator from "@/components/WeeklyPayCalculator";
import { buildCalculatorJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Weekly Pay Calculator - Gross Pay, OT & Weekend Pay | PayCalcify",
  description:
    "Estimate weekly gross pay across Monday to Sunday hours with configurable regular thresholds, overtime multipliers, and non-stacking weekend premiums.",
  path: "/calculators/weekly-pay",
  keywords: [
    "weekly pay calculator",
    "weekly paycheck estimator",
    "weekend shift differential calculator",
    "monday to sunday hours pay calculator",
    "weekly gross pay with overtime",
  ],
});

const HOW_TO_STEPS = [
  {
    step: "1. Enter Hourly Rate & Daily Hours",
    detail:
      "Input your base hourly pay rate and type worked hours for Monday through Sunday (or click presets such as Standard 40h, Part-Time 24h, Overtime 45h, or Weekend Shift 40h).",
  },
  {
    step: "2. Set Overtime & Weekend Options",
    detail:
      "Confirm your weekly regular hours threshold (40h default) and overtime multiplier (1.5x or 2.0x), and toggle the Weekend Multiplier on or off for Saturday and Sunday.",
  },
  {
    step: "3. Inspect Daily & Weekly Breakdowns",
    detail:
      "Review Regular Pay, Overtime Pay, Weekend Premium, Total Working Hours, and day-by-day earnings—with zero double-counting.",
  },
];

const CALCULATION_RULES = [
  {
    name: "Regular Earnings",
    formula: "Regular Hours (≤ Threshold) × Hourly Rate",
    note: "All hours worked chronologically from Monday through Sunday up to your weekly threshold earn 1.0× base pay.",
  },
  {
    name: "Overtime Earnings",
    formula: "Overtime Hours (> Threshold) × Hourly Rate × OT Multiplier",
    note: "Hours exceeding your weekly threshold earn your configured overtime rate (such as 1.5× or 2.0×).",
  },
  {
    name: "Weekend Premium (Non-Stacking)",
    formula: "Regular Weekend Hours × Hourly Rate × (Weekend Multiplier − 1.0)",
    note: "Adds only the extra differential on regular Saturday/Sunday hours—avoiding double-counting base 1.0× pay or stacking on top of overtime.",
  },
  {
    name: "Total Weekly Gross Pay",
    formula: "Regular Pay + Overtime Pay + Weekend Premium",
    note: "Combined weekly gross earnings before federal, state, or FICA taxes and deductions.",
  },
];

const EXAMPLE_ROWS = [
  { label: "Tuesday–Friday (4 days × 8h)", math: "32.00 reg hrs × $20.00", result: "$640.00" },
  { label: "Saturday Base Pay (8h)", math: "8.00 reg hrs × $20.00", result: "$160.00" },
  {
    label: "Saturday Weekend Differential (1.25×)",
    math: "8.00 reg wknd hrs × +$5.00/hr",
    result: "$40.00",
  },
  { label: "Overtime Pay (0h)", math: "Total = 40.00 hrs (≤ 40h)", result: "$0.00" },
  { label: "Total Weekly Gross Pay", math: "$800.00 reg + $40.00 wknd", result: "$840.00" },
];

const WEEKLY_PRESET_TABLE = [
  { schedule: "Standard 40h (Mon–Fri 8h/d @ $25)", totalHrs: "40.00 hrs", regPay: "$1,000.00", otOrPrem: "$0.00", gross: "$1,000.00" },
  { schedule: "Part-Time 24h (Mon/Wed/Fri 8h @ $25)", totalHrs: "24.00 hrs", regPay: "$600.00", otOrPrem: "$0.00", gross: "$600.00" },
  { schedule: "Overtime 45h (Mon–Fri 9h/d @ $25, 1.5×)", totalHrs: "45.00 hrs", regPay: "$1,000.00", otOrPrem: "$187.50 OT", gross: "$1,187.50" },
  { schedule: "Weekend Shift 40h (Tue–Sat 8h @ $20, 1.25×)", totalHrs: "40.00 hrs", regPay: "$800.00", otOrPrem: "$40.00 Wknd", gross: "$840.00" },
];

const FAQS = [
  {
    question:
      "How does the calculator avoid double-counting overtime and weekend premiums?",
    answer:
      "Regular Saturday and Sunday hours (within your weekly threshold) already receive 1.0× base pay inside Regular Earnings, so Weekend Premium adds only the extra differential (Weekend Multiplier minus 1.0×). Any weekend hours worked after you pass the weekly overtime threshold earn the Overtime Multiplier without stacking an extra weekend premium on top.",
  },
  {
    question: "Can I disable the weekend premium?",
    answer:
      "Yes. Toggle the Weekend Multiplier switch to Off (or set the multiplier to 1.0) if your workplace pays the same rate on Saturdays and Sundays.",
  },
  {
    question: "How are daily earnings calculated across Monday–Sunday?",
    answer:
      "The calculator evaluates hours chronologically from Monday to Sunday. Once cumulative weekly hours reach your regular hours threshold (40 hours by default), subsequent hours are classified as overtime on the day they occur.",
  },
  {
    question: "How do I estimate annual or biweekly pay from my weekly schedule?",
    answer:
      "If you work the same schedule every week, multiply your weekly gross pay by 52 for an annual estimate (assuming 52 paid weeks) or use our Biweekly Pay Calculator for 14-day paychecks across 26 pay periods.",
  },
  {
    question: "Does this calculator subtract taxes or benefit deductions?",
    answer:
      "No. All totals represent estimated weekly gross pay before taxes, withholdings, or benefit deductions. Employer shift differentials and state overtime laws may also differ from this simplified weekly model.",
  },
];

const RELATED_TOOLS = [
  {
    title: "Biweekly Pay Calculator",
    href: "/calculators/biweekly-pay",
    desc: "Scale recurring weekly regular and overtime hours to a 14-day paycheck and 26-period year.",
  },
  {
    title: "Time Card Calculator",
    href: "/calculators/time-card",
    desc: "Prefer entering exact clock-in/clock-out times and unpaid meal breaks per shift? Use the timesheet.",
  },
  {
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    desc: "Fast single-total weekly overtime calculator for 1.5x and 2.0x scenarios.",
  },
  {
    title: "Hourly to Salary Calculator",
    href: "/calculators/hourly-to-salary",
    desc: "Project your base hourly wage over monthly, biweekly, and 52-week annual periods.",
  },
];

export default function WeeklyPayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Weekly Pay Calculator",
          description: metadata.description,
          path: "/calculators/weekly-pay",
        })}
      />
      <Navbar />

      <main className="flex-1">
        {/* Header + Interactive Weekly Pay Calculator */}
        <section className="bg-gradient-to-b from-[#F4F8FF] via-white to-[#F8FAFC] pb-16 pt-8 sm:pb-20 sm:pt-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                  Weekly Pay Calculator
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                7-Day Pay Cycle · Gross Pre-Tax Estimate
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Weekly Pay Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Calculate your weekly gross paycheck across Monday through
                Sunday working hours—separating regular earnings, overtime pay,
                and optional weekend premiums without double-counting.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/calculators/biweekly-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Paid Every Two Weeks? Try Biweekly Pay
                </Link>
                <Link
                  href="/calculators/time-card"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Time Card Calculator
                </Link>
              </div>
            </div>

            <div className="mt-10">
              <WeeklyPayCalculator />
            </div>
          </div>
        </section>

        {/* How to Use + Calculation Rules Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                How to Use This Tool
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Estimate Your Weekly Gross Paycheck
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Built for U.S. hourly workers whose hours vary day to day or who
                earn higher weekend differentials, this tool evaluates Monday
                through Sunday chronologically so every hour is accounted for
                once.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {HOW_TO_STEPS.map((item) => (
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
                    Weekly Pay &amp; Non-Stacking Weekend Rules
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-700 sm:grid-cols-2 sm:gap-x-6">
                    <li>
                      • <strong className="text-[#102B4C]">Monday–Sunday Order:</strong>{" "}
                      Hours accumulate chronologically from Monday until reaching your weekly threshold (40h default).
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">No Premium Stacking:</strong>{" "}
                      Overtime weekend hours earn the higher Overtime Multiplier without stacking Weekend Premium.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Configurable Thresholds:</strong>{" "}
                      Adjust the regular threshold or toggle weekend differentials off for flat-rate weeks.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Gross Pre-Tax Figures Only:</strong>{" "}
                      Federal, state, local, and FICA withholdings are not subtracted.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-14 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Methodology
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                Weekly Pay, Overtime &amp; Weekend Premium Formulas
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {CALCULATION_RULES.map((item) => (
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

        {/* Worked Example & Schedule Comparisons Section */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
              <div className="grid lg:grid-cols-12">
                <div className="bg-[#102B4C] p-8 text-white sm:p-10 lg:col-span-5">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-white/15">
                    Worked Example
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    Tue–Sat 40-Hour Schedule with 1.25× Weekend Pay
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Suppose you earn{" "}
                    <strong className="text-white">$20.00 per hour</strong> and
                    work 8 hours per day Tuesday through Saturday (40 total
                    hours) with a{" "}
                    <strong className="text-white">
                      1.25× weekend multiplier
                    </strong>
                    . Only the extra +$5.00/hr differential is added on
                    Saturday so base pay is never double-counted.
                  </p>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-xs uppercase tracking-wider text-cyan-200">
                      Total Weekly Gross Pay
                    </p>
                    <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                      $840.00
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      $800.00 regular pay + $40.00 weekend premium before taxes.
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:p-10 lg:col-span-7">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B4C]">
                    Weekly Earnings Breakdown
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

            {/* Weekly Presets Reference */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
                Sample Weekly Schedules at a Glance
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Compare regular, part-time, overtime, and weekend-differential
                workweeks using a 40-hour regular threshold.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-3 pr-4">Schedule Example</th>
                      <th scope="col" className="px-4 py-3">Total Hours</th>
                      <th scope="col" className="px-4 py-3">Regular Pay</th>
                      <th scope="col" className="px-4 py-3">OT / Weekend</th>
                      <th scope="col" className="py-3 pl-4 text-right">Weekly Gross</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                    {WEEKLY_PRESET_TABLE.map((row) => (
                      <tr key={row.schedule} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4 font-sans font-semibold text-[#102B4C]">{row.schedule}</td>
                        <td className="px-4 py-3">{row.totalHrs}</td>
                        <td className="px-4 py-3">{row.regPay}</td>
                        <td className="px-4 py-3">{row.otOrPrem}</td>
                        <td className="py-3 pl-4 text-right font-bold text-[#2563EB]">{row.gross}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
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
                Common questions about weekly paychecks, overtime thresholds,
                and weekend shift differentials.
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
              Switch between weekly schedules, 14-day paychecks, and annual
              converters.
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
