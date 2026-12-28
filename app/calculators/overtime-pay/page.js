import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  ListChecks,
  Scale,
  TrendingUp,
} from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import OvertimePayCalculator from "@/components/OvertimePayCalculator";
import { buildCalculatorJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Overtime Pay Calculator - 1.5x & 2.0x Weekly Estimator | PayCalcify",
  description:
    "Calculate regular wages, time-and-a-half (1.5x) or double-time (2.0x) overtime pay, and weekly gross pay before taxes with FLSA context for U.S. workers.",
  path: "/calculators/overtime-pay",
  keywords: [
    "overtime pay calculator",
    "time and a half calculator",
    "1.5x overtime pay",
    "double time pay calculator",
    "FLSA 40 hour overtime estimator",
  ],
});

const HOW_TO_STEPS = [
  {
    step: "1. Enter Rate & Total Weekly Hours",
    detail:
      "Input your regular hourly rate (for example, $20.00/hr) and the total hours worked during the workweek—or select a preset such as 50h or 55h.",
  },
  {
    step: "2. Confirm Threshold & Multiplier",
    detail:
      "Keep the standard 40-hour regular threshold (or adjust it for custom schedules) and pick 1.5x time-and-a-half, 2.0x double-time, or any decimal multiplier.",
  },
  {
    step: "3. Review Regular vs. Overtime Pay",
    detail:
      "Check your exact straight-time hours, overtime hours, overtime hourly rate, and combined gross weekly paycheck before tax withholdings.",
  },
];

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

const OT_SCENARIOS = [
  { scenario: "Standard 40h Week (No OT)", hours: "40 reg + 0 OT", mult: "—", reg: "$800.00", ot: "$0.00", total: "$800.00" },
  { scenario: "Moderate Overtime (45h)", hours: "40 reg + 5 OT", mult: "1.5× ($30/hr)", reg: "$800.00", ot: "$150.00", total: "$950.00" },
  { scenario: "Standard Overtime (50h)", hours: "40 reg + 10 OT", mult: "1.5× ($30/hr)", reg: "$800.00", ot: "$300.00", total: "$1,100.00" },
  { scenario: "Double-Time Scenario (50h)", hours: "40 reg + 10 OT", mult: "2.0× ($40/hr)", reg: "$800.00", ot: "$400.00", total: "$1,200.00" },
];

const FAQS = [
  {
    question: "How is 1.5x time-and-a-half overtime pay calculated?",
    answer:
      "Multiply your regular hourly rate by 1.5 to find your overtime hourly rate (for example, $20.00 × 1.5 = $30.00/hr), then multiply that rate by the number of overtime hours worked beyond your regular hours threshold.",
  },
  {
    question: "Does every U.S. worker receive overtime pay after 40 hours?",
    answer:
      "No. Under the federal Fair Labor Standards Act (FLSA), overtime applies to covered nonexempt employees. Certain job classifications are exempt, and some industries or states follow different daily or weekly thresholds.",
  },
  {
    question: "How do I estimate biweekly pay if I regularly work overtime?",
    answer:
      "Use this calculator to check a single 7-day workweek, or switch to the PayCalcify Biweekly Pay Calculator to enter regular weekly hours and weekly overtime hours across a 14-day pay period.",
  },
  {
    question: "What happens if I enter 40 total hours or fewer?",
    answer:
      "With a 40-hour regular threshold, working 40 hours or fewer results in 0 overtime hours and $0.00 in overtime pay. Your total weekly gross pay equals your regular hours multiplied by your regular hourly rate.",
  },
  {
    question: "Can I use a custom overtime multiplier besides 1.5x or 2.0x?",
    answer:
      "Yes. You can click the 1.5x or 2.0x quick buttons or type any positive decimal multiplier directly into the Overtime Multiplier field to model employer-specific or holiday-rate scenarios.",
  },
  {
    question: "Does this calculator deduct taxes or determine legal eligibility?",
    answer:
      "No. It provides a simplified gross pre-tax estimate based on your inputs and does not deduct taxes or determine legal overtime entitlement or every component of your legally required regular rate.",
  },
];

const RELATED_TOOLS = [
  {
    title: "Weekly Pay Calculator",
    href: "/calculators/weekly-pay",
    desc: "Enter Monday–Sunday daily hours separately and add optional non-stacking weekend premiums.",
  },
  {
    title: "Time Card Calculator",
    href: "/calculators/time-card",
    desc: "Log exact clock-in, clock-out, unpaid break, and split-shift entries for your workweek.",
  },
  {
    title: "Biweekly Pay Calculator",
    href: "/calculators/biweekly-pay",
    desc: "Project 14-day gross paychecks and annualized income with recurring weekly overtime.",
  },
  {
    title: "Hourly to Salary Calculator",
    href: "/calculators/hourly-to-salary",
    desc: "See what your base hourly wage equals over a full 52-week U.S. work year.",
  },
];

export default function OvertimePayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Overtime Pay Calculator",
          description: metadata.description,
          path: "/calculators/overtime-pay",
        })}
      />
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
                Calculate straight-time regular pay, 1.5x time-and-a-half or
                2.0x double-time overtime earnings, and total weekly gross pay
                before taxes based on your hours and weekly threshold.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/calculators/weekly-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Weekly Pay Calculator
                </Link>
                <Link
                  href="/calculators/time-card"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Time Card Calculator
                </Link>
                <Link
                  href="/calculators/biweekly-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Biweekly Pay Calculator
                </Link>
              </div>
            </div>

            {/* Interactive Two-Column Calculator */}
            <div className="mt-10">
              <OvertimePayCalculator />
            </div>
          </div>
        </section>

        {/* How to Use + How Overtime Pay Works & U.S. FLSA Context */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                How to Use This Tool
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Calculate Your Weekly Overtime Earnings
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Use these three steps to split weekly hours into straight-time
                and overtime pay—whether you are checking a paycheck, planning
                extra shifts, or comparing 1.5x and 2.0x pay scenarios.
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

            <div className="mt-14 max-w-3xl">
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
                their regular rate of pay for hours worked over 40 in a single
                workweek.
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
                    Key Assumptions &amp; U.S. Overtime Considerations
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

        {/* Example Calculation & Comparison Table Section */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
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

            {/* Overtime Multiplier Scenarios */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
                Overtime Pay Comparison at $20.00/hr (40h Regular Threshold)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                See how extra hours and 1.5× vs. 2.0× multipliers impact weekly
                gross pay before taxes.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-3 pr-4">Schedule Scenario</th>
                      <th scope="col" className="px-4 py-3">Hours Split</th>
                      <th scope="col" className="px-4 py-3">OT Rate</th>
                      <th scope="col" className="px-4 py-3">Regular Pay</th>
                      <th scope="col" className="px-4 py-3">Overtime Pay</th>
                      <th scope="col" className="py-3 pl-4 text-right">Weekly Gross</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                    {OT_SCENARIOS.map((row) => (
                      <tr key={row.scenario} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4 font-sans font-semibold text-[#102B4C]">{row.scenario}</td>
                        <td className="px-4 py-3">{row.hours}</td>
                        <td className="px-4 py-3">{row.mult}</td>
                        <td className="px-4 py-3">{row.reg}</td>
                        <td className="px-4 py-3">{row.ot}</td>
                        <td className="py-3 pl-4 text-right font-bold text-[#2563EB]">{row.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                Common questions about calculating regular hours, 1.5x or 2.0x
                overtime pay, and U.S. overtime conventions.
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
              Pair your overtime calculations with shift logging, weekly, and
              biweekly gross pay estimators.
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
