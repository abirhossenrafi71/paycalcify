import Link from "next/link";
import {
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  Scale,
  TrendingUp,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import OvertimePayCalculator from "@/components/OvertimePayCalculator";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Overtime Pay Calculator - Free Weekly Overtime Calculator | PayCalcify",
  description:
    "Calculate regular pay, 1.5x or 2.0x overtime earnings, and total weekly gross pay with PayCalcify's free U.S. overtime pay calculator.",
  path: "/calculators/overtime-pay",
  keywords: [
    "overtime pay calculator",
    "time and a half calculator",
    "1.5x overtime calculator",
    "weekly overtime pay",
  ],
});

const FORMULAS = [
  {
    name: "Regular Hours",
    formula: "min(Total Hours Worked, Regular Threshold)",
    note: "Caps straight-time hours at your weekly regular threshold (commonly 40 hours).",
  },
  {
    name: "Overtime Hours",
    formula: "max(Total Hours Worked − Regular Threshold, 0)",
    note: "Equals 0 if your total weekly hours do not exceed the regular threshold.",
  },
  {
    name: "Regular Pay",
    formula: "Regular Hours × Regular Hourly Rate",
    note: "Gross pay earned for your straight-time hours before taxes.",
  },
  {
    name: "Overtime Hourly Rate",
    formula: "Regular Hourly Rate × Overtime Multiplier",
    note: "For example, $20.00 × 1.5 equals an overtime hourly rate of $30.00.",
  },
  {
    name: "Overtime Pay",
    formula: "Overtime Hours × Overtime Hourly Rate",
    note: "Gross overtime earnings calculated from your overtime hours and rate.",
  },
  {
    name: "Total Weekly Gross Pay",
    formula: "Regular Pay + Overtime Pay",
    note: "Combined estimated weekly gross earnings before taxes and deductions.",
  },
];

const FLSA_KEY_POINTS = [
  "The FLSA overtime rule includes exemptions (such as certain executive, administrative, professional, and outside sales roles) depending on duties and salary criteria.",
  "State labor laws may provide additional overtime protections, such as daily overtime thresholds or higher multipliers.",
  "Some employees—including certain healthcare, agricultural, transportation, or public-sector workers—are subject to different overtime rules.",
  "Under federal law, an employee's regular rate may include certain nondiscretionary bonuses, shift differentials, and other compensation beyond base hourly pay.",
  "This calculator uses a simplified hourly-rate estimate based strictly on the base rate, hours, threshold, and multiplier you enter.",
];

const EXAMPLE_ROWS = [
  { label: "Regular Hours", math: "min(50, 40)", result: "40 hrs" },
  { label: "Overtime Hours", math: "max(50 − 40, 0)", result: "10 hrs" },
  { label: "Regular Pay", math: "40 hrs × $20.00/hr", result: "$800.00" },
  { label: "Overtime Hourly Rate", math: "$20.00 × 1.5", result: "$30.00 / hr" },
  { label: "Overtime Pay", math: "10 hrs × $30.00/hr", result: "$300.00" },
  {
    label: "Total Weekly Gross Pay",
    math: "$800.00 + $300.00",
    result: "$1,100.00",
  },
];

const FAQS = [
  {
    question: "How is 1.5x overtime pay calculated?",
    answer:
      "Multiply your regular hourly rate by 1.5 to find your overtime hourly rate, then multiply that rate by the number of overtime hours worked beyond your regular hours threshold.",
  },
  {
    question: "Does every U.S. worker receive overtime pay after 40 hours?",
    answer:
      "No. Under the federal Fair Labor Standards Act (FLSA), overtime applies to covered nonexempt employees. Certain job classifications are exempt, and some industries or states follow different thresholds or rules.",
  },
  {
    question: "What happens if I enter 40 total hours or fewer?",
    answer:
      "With a 40-hour regular threshold, working 40 hours or fewer results in 0 overtime hours and $0.00 in overtime pay. Your total weekly gross pay equals your regular hours multiplied by your regular hourly rate.",
  },
  {
    question: "Can I use a custom overtime multiplier besides 1.5x or 2.0x?",
    answer:
      "Yes. You can click the 1.5x or 2.0x quick buttons or type any positive decimal multiplier directly into the Overtime Multiplier field to model employer-specific or double-time scenarios.",
  },
  {
    question: "Does this calculator deduct taxes or determine legal eligibility?",
    answer:
      "No. It provides a simplified gross pre-tax estimate based on your inputs and does not deduct taxes or determine legal overtime entitlement or every component of your legally required regular rate.",
  },
];

export default function OvertimePayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Page Header + Calculator Workspace */}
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
                <li
                  aria-current="page"
                  className="font-semibold text-[#102B4C]"
                >
                  Overtime Pay Calculator
                </li>
              </ol>
            </nav>

            {/* Title, Description & Internal Links */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                Weekly Overtime Estimator · Gross Pre-Tax Estimate
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Overtime Pay Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Estimate your regular weekly pay, overtime hourly rate,
                overtime pay, and total weekly gross earnings using a simplified
                hourly-rate calculation.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/calculators/hourly-to-salary"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  Hourly to Salary Calculator
                </Link>
                <Link
                  href="/calculators/salary-to-hourly"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  Salary to Hourly Calculator
                </Link>
                <Link
                  href="/calculators/work-hours"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  Work Hours Calculator
                </Link>
                <Link
                  href="/calculators/time-card"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  Time Card Calculator
                </Link>
                <Link
                  href="/calculators/weekly-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  Weekly Pay Calculator
                </Link>
              </div>
            </div>

            {/* Interactive Two-Column Calculator */}
            <div className="mt-10">
              <OvertimePayCalculator />
            </div>
          </div>
        </section>

        {/* How Overtime Pay Works & U.S. FLSA Context */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                How Overtime Pay Works
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                Understanding Overtime Formulas &amp; U.S. Overtime Rules
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Under the general federal Fair Labor Standards Act (FLSA) rule,
                covered nonexempt employees generally receive at least 1.5 times
                their regular rate of pay for hours worked over 40 in a workweek.
              </p>
            </div>

            {/* USA Overtime Educational Card */}
            <div className="mt-8 rounded-3xl border border-blue-200/80 bg-gradient-to-br from-[#F4F8FF] to-white p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102B4C] text-cyan-300">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#102B4C]">
                    Important U.S. Overtime Considerations
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                    {FLSA_KEY_POINTS.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <a
                      href="https://www.dol.gov/agencies/whd/overtime"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#2563EB]/30 bg-white px-4 py-2 text-xs font-semibold text-[#2563EB] shadow-xs transition-colors hover:bg-blue-50"
                    >
                      Read Official U.S. Department of Labor Overtime Guidance
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Formula Cards */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

        {/* Example Calculation Section */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
              <div className="grid lg:grid-cols-12">
                <div className="bg-[#102B4C] p-8 text-white sm:p-10 lg:col-span-5">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-white/15">
                    Worked Example
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    50-Hour Week at $20.00/hr (1.5×)
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Suppose you earn{" "}
                    <strong className="text-white">$20.00 per hour</strong>,
                    work <strong className="text-white">50 total hours</strong>{" "}
                    in a week, use a{" "}
                    <strong className="text-white">
                      40-hour regular threshold
                    </strong>
                    , and apply a{" "}
                    <strong className="text-white">1.5× multiplier</strong>.
                  </p>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-xs uppercase tracking-wider text-cyan-200">
                      Total Weekly Gross Pay
                    </p>
                    <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                      $1,100.00
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      $800.00 regular pay + $300.00 overtime pay before taxes.
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:p-10 lg:col-span-7">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B4C]">
                    Complete Weekly Breakdown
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

        {/* Frequently Asked Questions Section */}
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
                Common questions about calculating regular hours, overtime pay,
                and U.S. overtime rules.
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
