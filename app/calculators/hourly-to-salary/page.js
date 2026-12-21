import Link from "next/link";
import {
  ArrowRightLeft,
  BookOpen,
  Calculator,
  ChevronRight,
  HelpCircle,
  TrendingUp,
} from "lucide-react";
import Footer from "@/components/Footer";
import HourlyToSalaryCalculator from "@/components/HourlyToSalaryCalculator";
import Navbar from "@/components/Navbar";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Hourly to Salary Calculator - Free Wage Converter | PayCalcify",
  description:
    "Convert your hourly wage into annual salary, monthly pay, biweekly pay, and weekly gross earnings with PayCalcify's free U.S. hourly to salary calculator.",
  path: "/calculators/hourly-to-salary",
  keywords: [
    "hourly to salary calculator",
    "hourly wage to annual salary",
    "2080 hours salary",
    "gross pay converter",
  ],
});

const FORMULAS = [
  {
    name: "Weekly Pay",
    formula: "Hourly Rate × Hours Per Week",
    note: "Total gross earnings for one workweek before taxes.",
  },
  {
    name: "Annual Salary",
    formula: "Weekly Pay × Weeks Per Year",
    note: "Full-time U.S. standard uses 40 hours × 52 weeks (2,080 hours).",
  },
  {
    name: "Monthly Pay",
    formula: "Annual Salary ÷ 12",
    note: "Average gross monthly earnings spread across 12 calendar months.",
  },
  {
    name: "Biweekly Pay",
    formula: "Annual Salary ÷ 26",
    note: "Standard U.S. biweekly schedule issuing 26 paychecks per year.",
  },
  {
    name: "Daily Pay",
    formula: "Weekly Pay ÷ 5",
    note: "Assumes a standard five-day workweek across your weekly schedule.",
  },
];

const EXAMPLE_ROWS = [
  { label: "Weekly Pay", math: "$25.00 × 40 hrs", result: "$1,000.00" },
  { label: "Annual Salary", math: "$1,000.00 × 52 wks", result: "$52,000.00" },
  { label: "Monthly Pay", math: "$52,000.00 ÷ 12", result: "$4,333.33" },
  { label: "Biweekly Pay", math: "$52,000.00 ÷ 26", result: "$2,000.00" },
  { label: "Daily Pay (5-day week)", math: "$1,000.00 ÷ 5", result: "$200.00" },
];

const FAQS = [
  {
    question: "How many work hours are in a standard U.S. full-time year?",
    answer:
      "A standard U.S. full-time schedule is 40 hours per week across 52 weeks per year, which equals 2,080 paid hours per year (including paid holidays or paid time off if your employer pays all 52 weeks).",
  },
  {
    question: "Are federal, state, or FICA taxes subtracted from these results?",
    answer:
      "No. All figures calculated by PayCalcify represent estimated gross pay before taxes, Social Security, Medicare, health insurance premiums, or retirement contributions.",
  },
  {
    question: "Why is biweekly pay divided by 26 instead of 24?",
    answer:
      "Biweekly payroll pays once every two weeks—52 weeks ÷ 2 equals 26 paychecks per year. Dividing by 24 applies to semimonthly payroll (twice per month on fixed calendar dates).",
  },
  {
    question: "Why does the daily pay formula divide weekly pay by 5?",
    answer:
      "Daily pay assumes a standard 5-day workweek (for example, Monday through Friday). If your weekly hours are spread across 4 or 6 days, your actual per-shift earnings will differ accordingly.",
  },
  {
    question: "What if I take unpaid time off during the year?",
    answer:
      "Lower the Weeks Per Year field to match the number of weeks you actually get paid. For instance, taking two weeks of unpaid leave reduces 52 paid weeks to 50 weeks.",
  },
];

export default function HourlyToSalaryPage() {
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
                  Hourly to Salary Calculator
                </li>
              </ol>
            </nav>

            {/* Title & Description */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Pay Converter · Gross Pre-Tax Estimate
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Hourly to Salary Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Convert your hourly wage into estimated annual salary, monthly
                pay, biweekly paychecks, weekly gross pay, and daily earnings
                based on your U.S. work schedule.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/calculators/salary-to-hourly"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Need the reverse? Try the Salary to Hourly Calculator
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
                <Link
                  href="/calculators/weekly-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Weekly Pay Calculator
                </Link>
              </div>
            </div>

            {/* Interactive Two-Column Calculator */}
            <div className="mt-10">
              <HourlyToSalaryCalculator />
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
                How to Calculate Annual Salary from an Hourly Wage
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Enter your base hourly rate, average hours worked per week, and
                paid weeks per year to see your estimated gross pay before
                taxes. U.S. job offers commonly assume 40 hours per week for 52
                weeks (2,080 hours), though lowering weeks per year lets you
                model unpaid time off or seasonal schedules. Daily pay assumes a
                five-day workweek.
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
                    $25.00/hr Full-Time Example
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Suppose you earn{" "}
                    <strong className="text-white">$25.00 per hour</strong>,
                    work{" "}
                    <strong className="text-white">40 hours per week</strong>,
                    and are paid for{" "}
                    <strong className="text-white">52 weeks per year</strong>{" "}
                    (2,080 annual hours).
                  </p>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-xs uppercase tracking-wider text-cyan-200">
                      Resulting Annual Gross Pay
                    </p>
                    <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                      $52,000.00
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Estimated gross pay before federal, state, and FICA taxes.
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
                Common questions about converting an hourly rate into annual
                and per-paycheck gross earnings.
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
