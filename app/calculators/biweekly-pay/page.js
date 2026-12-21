import Link from "next/link";
import {
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Landmark,
} from "lucide-react";
import BiweeklyPayCalculator from "@/components/BiweeklyPayCalculator";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "Biweekly Pay Calculator - Free 14-Day Paycheck & Gross Income Calculator | PayCalcify",
  description:
    "Calculate your 14-day biweekly gross paycheck including regular pay, overtime earnings, estimated monthly income, and 26-period annual gross salary.",
  path: "/calculators/biweekly-pay",
  keywords: [
    "biweekly pay calculator",
    "14 day paycheck calculator",
    "26 pay periods calculator",
    "biweekly gross pay",
  ],
});

const FORMULAS = [
  {
    name: "Regular Pay (14 Days)",
    formula: "Hourly Rate × Regular Hours × 2",
    note: "Covers two weeks of regular straight-time hours in a 14-day biweekly period.",
  },
  {
    name: "Overtime Pay (14 Days)",
    formula: "Hourly Rate × Overtime Hours × Multiplier × 2",
    note: "Applies your overtime multiplier (such as 1.5x or 2.0x) to weekly overtime hours across two weeks.",
  },
  {
    name: "Total Biweekly Gross Pay",
    formula: "Regular Pay + Overtime Pay",
    note: "Combined gross earnings for one 14-day paycheck before taxes and deductions.",
  },
  {
    name: "Estimated Annual & Monthly Gross",
    formula: "Annual = Biweekly × 26 · Monthly = Annual ÷ 12",
    note: "A standard U.S. biweekly payroll schedule issues 26 paychecks per year.",
  },
];

const EXAMPLE_ROWS = [
  {
    label: "Regular Pay (40h/wk × 2)",
    math: "$25.00 × 40 × 2",
    result: "$2,000.00",
  },
  {
    label: "Overtime Pay (5h/wk × 1.5x × 2)",
    math: "$25.00 × 5 × 1.5 × 2",
    result: "$375.00",
  },
  {
    label: "Total Biweekly Gross Pay",
    math: "$2,000.00 + $375.00",
    result: "$2,375.00",
  },
  {
    label: "Estimated Annual Gross Pay",
    math: "$2,375.00 × 26 paychecks",
    result: "$61,750.00",
  },
  {
    label: "Estimated Monthly Gross Pay",
    math: "$61,750.00 ÷ 12 months",
    result: "$5,145.83",
  },
];

const FAQS = [
  {
    question: "How many paychecks are in a biweekly pay schedule?",
    answer:
      "A biweekly payroll schedule pays every 14 days (two weeks). Because a year has 52 weeks, 52 ÷ 2 equals 26 biweekly paychecks per year.",
  },
  {
    question: "Why is Estimated Monthly Gross Pay not simply 2 × Biweekly Pay?",
    answer:
      "Because there are 26 biweekly paychecks in a year (averaging 2.167 paychecks per month, including two months per year that contain three biweekly paydays), multiplying one biweekly paycheck by 26 and dividing by 12 gives an accurate monthly average.",
  },
  {
    question: "Does this calculator subtract taxes or payroll deductions?",
    answer:
      "No. This is an estimated gross-pay calculator and does not deduct federal, state, or local taxes, FICA, health insurance, or retirement contributions.",
  },
  {
    question: "How does Biweekly Pay differ from Weekly Pay?",
    answer:
      "Weekly pay covers a 7-day cycle (52 paychecks/year), whereas biweekly pay covers a 14-day cycle (26 paychecks/year). Use the PayCalcify Weekly Pay Calculator if you want to enter individual Monday–Sunday hours or configure weekend shift differentials.",
  },
];

export default function BiweeklyPayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Header + Interactive Biweekly Pay Calculator */}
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
                  Biweekly Pay Calculator
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                14-Day Pay Cycle · 26 Pay Periods/Yr
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Biweekly Pay Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Estimate your 14-day biweekly gross paycheck including regular
                pay, overtime earnings, estimated monthly gross income, and
                annualized salary before taxes and deductions.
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
                  href="/calculators/overtime-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Overtime Pay Calculator
                </Link>
                <Link
                  href="/calculators/hourly-to-salary"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Hourly to Salary Calculator
                </Link>
                <Link
                  href="/calculators/salary-to-hourly"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Salary to Hourly Calculator
                </Link>
              </div>
            </div>

            <div className="mt-10">
              <BiweeklyPayCalculator />
            </div>
          </div>
        </section>

        {/* Formulas Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Methodology
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How Biweekly Gross Pay Is Calculated
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Standard U.S. biweekly payroll combines two weeks of regular and
                overtime earnings per paycheck and scales across 26 pay periods
                per year.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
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
                    $25.00/hr with 5h Weekly Overtime
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Suppose you earn{" "}
                    <strong className="text-white">$25.00 per hour</strong>,
                    work <strong className="text-white">40 regular hours</strong>{" "}
                    plus{" "}
                    <strong className="text-white">
                      5 overtime hours at 1.5×
                    </strong>{" "}
                    each week across a 14-day biweekly pay period.
                  </p>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-xs uppercase tracking-wider text-cyan-200">
                      Total Biweekly Gross Pay
                    </p>
                    <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                      $2,375.00
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Estimated gross paycheck before taxes and deductions.
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:p-10 lg:col-span-7">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B4C]">
                    14-Day &amp; Annualized Breakdown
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
                Common questions about 14-day biweekly paychecks, overtime, and
                annualized income projections.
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
