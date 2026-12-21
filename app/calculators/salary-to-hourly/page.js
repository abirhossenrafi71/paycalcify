import Link from "next/link";
import {
  ArrowRightLeft,
  BookOpen,
  Briefcase,
  ChevronRight,
  HelpCircle,
  TrendingUp,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SalaryToHourlyCalculator from "@/components/SalaryToHourlyCalculator";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Salary to Hourly Calculator - Free Salary Converter | PayCalcify",
  description:
    "Convert your annual salary into an hourly wage, weekly pay, biweekly pay, and monthly gross earnings with PayCalcify's free U.S. salary to hourly calculator.",
  path: "/calculators/salary-to-hourly",
  keywords: [
    "salary to hourly calculator",
    "annual salary to hourly rate",
    "52000 a year is how much an hour",
    "salary paycheck breakdown",
  ],
});

const FORMULAS = [
  {
    name: "Total Annual Working Hours",
    formula: "Hours Per Week × Weeks Per Year",
    note: "Standard full-time U.S. schedule equals 40 × 52 = 2,080 working hours.",
  },
  {
    name: "Hourly Rate",
    formula: "Annual Salary ÷ Total Annual Working Hours",
    note: "Converts your annual gross compensation into an equivalent hourly rate.",
  },
  {
    name: "Weekly Pay",
    formula: "Annual Salary ÷ Weeks Per Year",
    note: "Gross weekly earnings distributed across the weeks worked per year.",
  },
  {
    name: "Biweekly Pay",
    formula: "Annual Salary ÷ (Weeks Per Year ÷ 2)",
    note: "Equals 26 paychecks per year on a full 52-week U.S. payroll schedule.",
  },
  {
    name: "Monthly Pay",
    formula: "Annual Salary ÷ 12",
    note: "Average gross monthly pay spread evenly across 12 calendar months.",
  },
  {
    name: "Daily Pay",
    formula: "Weekly Pay ÷ 5",
    note: "Assumes a standard five-day workweek across your weekly hours.",
  },
];

const EXAMPLE_ROWS = [
  {
    label: "Total Annual Working Hours",
    math: "40 hrs × 52 wks",
    result: "2,080 hrs",
  },
  {
    label: "Estimated Hourly Rate",
    math: "$52,000.00 ÷ 2,080 hrs",
    result: "$25.00 / hr",
  },
  { label: "Monthly Pay", math: "$52,000.00 ÷ 12", result: "$4,333.33" },
  {
    label: "Biweekly Pay",
    math: "$52,000.00 ÷ (52 ÷ 2)",
    result: "$2,000.00",
  },
  { label: "Weekly Pay", math: "$52,000.00 ÷ 52", result: "$1,000.00" },
  {
    label: "Daily Pay (5-day week)",
    math: "$1,000.00 ÷ 5",
    result: "$200.00",
  },
];

const FAQS = [
  {
    question: "How do I convert an annual salary into an hourly wage?",
    answer:
      "Multiply your weekly hours by your weeks worked per year to find your total annual working hours (typically 40 × 52 = 2,080 hours), then divide your annual salary by that total.",
  },
  {
    question: "What is $52,000 a year per hour?",
    answer:
      "At 40 hours per week for 52 weeks per year (2,080 hours), an annual salary of $52,000 equals $25.00 per hour before taxes and deductions.",
  },
  {
    question: "Does this calculator account for taxes, overtime, or bonuses?",
    answer:
      "No. This calculator provides estimated gross earnings before taxes and deductions. It does not account for overtime premiums, bonuses, commissions, paid leave, or other compensation adjustments.",
  },
  {
    question: "Why does Daily Pay divide Weekly Pay by 5?",
    answer:
      "Daily Pay assumes a standard five-day workweek. If you work four 10-hour shifts or six shorter days per week, divide your Weekly Pay by your actual number of workdays.",
  },
  {
    question: "How does working 50 weeks instead of 52 affect my hourly rate?",
    answer:
      "If you earn the same annual salary while working 50 weeks instead of 52, your total annual working hours drop from 2,080 to 2,000—raising your effective hourly rate.",
  },
];

export default function SalaryToHourlyPage() {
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
                  Salary to Hourly Calculator
                </li>
              </ol>
            </nav>

            {/* Title & Description */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                Salary Converter · Gross Pre-Tax Estimate
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Salary to Hourly Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Convert your annual salary into an estimated hourly rate along
                with monthly, biweekly, weekly, and daily gross pay based on
                your weekly schedule.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/calculators/hourly-to-salary"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Need the reverse? Try the Hourly to Salary Calculator
                </Link>
                <Link
                  href="/calculators/overtime-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <TrendingUp className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Estimate Extra Hours with the Overtime Pay Calculator
                </Link>
                <Link
                  href="/calculators/work-hours"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Work Hours Calculator
                </Link>
              </div>
            </div>

            {/* Interactive Two-Column Calculator */}
            <div className="mt-10">
              <SalaryToHourlyCalculator />
            </div>
          </div>
        </section>

        {/* How to Calculate Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Guide &amp; Methodology
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Calculate Hourly Pay from an Annual Salary
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Enter your annual gross salary, expected weekly work hours, and
                paid weeks per year—or select a preset for Full-Time (40h/52w),
                Part-Time (25h/52w), or 50 Weeks. Comparing an exempt salary
                against your actual weekly hours helps you evaluate true hourly
                value across job offers. All figures represent gross earnings
                before taxes and deductions, and Daily Pay assumes a five-day
                workweek.
              </p>
            </div>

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
                    $52,000/yr Salary Example
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Suppose you receive a{" "}
                    <strong className="text-white">$52,000.00 annual salary</strong>{" "}
                    and work a standard{" "}
                    <strong className="text-white">40 hours per week</strong>{" "}
                    for <strong className="text-white">52 weeks per year</strong>.
                  </p>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-xs uppercase tracking-wider text-cyan-200">
                      Equivalent Hourly Wage
                    </p>
                    <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                      $25.00 / hr
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Estimated gross earnings before taxes and deductions.
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:p-10 lg:col-span-7">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B4C]">
                    Complete Breakdown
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
                Common questions about converting an annual salary into hourly,
                weekly, biweekly, and monthly gross pay.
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
