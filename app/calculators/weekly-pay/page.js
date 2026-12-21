import Link from "next/link";
import {
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Wallet,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WeeklyPayCalculator from "@/components/WeeklyPayCalculator";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "Weekly Pay Calculator - Free Weekly Gross Pay & Overtime Calculator | PayCalcify",
  description:
    "Calculate your weekly gross paycheck across Monday through Sunday working hours, including regular pay, overtime earnings, and optional weekend premiums.",
  path: "/calculators/weekly-pay",
  keywords: [
    "weekly pay calculator",
    "weekly paycheck calculator",
    "weekend differential pay calculator",
    "weekly gross pay",
  ],
});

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
    question: "Does this calculator subtract taxes or benefit deductions?",
    answer:
      "No. All totals represent estimated weekly gross pay before taxes, withholdings, or benefit deductions. Employer shift differentials and state overtime laws may also differ from this simplified weekly model.",
  },
];

export default function WeeklyPayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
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
                  Biweekly Pay Calculator
                </Link>
                <Link
                  href="/calculators/overtime-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Overtime Pay Calculator
                </Link>
                <Link
                  href="/calculators/time-card"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Time Card Calculator
                </Link>
                <Link
                  href="/calculators/work-hours"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Work Hours Calculator
                </Link>
                <Link
                  href="/calculators/hourly-to-salary"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Hourly to Salary Calculator
                </Link>
              </div>
            </div>

            <div className="mt-10">
              <WeeklyPayCalculator />
            </div>
          </div>
        </section>

        {/* Calculation Rules Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Methodology
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How Weekly Pay &amp; Weekend Premiums Are Calculated
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Each component is separated cleanly so regular pay, overtime
                earnings, and weekend differentials sum accurately with zero
                double-counting.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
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

        {/* Worked Example Section */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
      </main>

      <Footer />
    </div>
  );
}
