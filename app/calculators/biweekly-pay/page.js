import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Info,
  Landmark,
  ListChecks,
} from "lucide-react";
import BiweeklyPayCalculator from "@/components/BiweeklyPayCalculator";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { buildCalculatorJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Biweekly Pay Calculator - 14-Day Paycheck Estimator | PayCalcify",
  description:
    "Calculate your 14-day biweekly gross paycheck with regular and overtime hours, plus annualized 26-period income and average monthly gross earnings.",
  path: "/calculators/biweekly-pay",
  keywords: [
    "biweekly pay calculator",
    "14 day paycheck calculator",
    "26 pay periods per year calculator",
    "biweekly gross paycheck estimator",
    "biweekly overtime pay",
  ],
});

const HOW_TO_STEPS = [
  {
    step: "1. Enter Your Hourly Wage",
    detail:
      "Type your straight-time U.S. hourly wage (for example, $25.00/hr) before taxes or payroll withholdings.",
  },
  {
    step: "2. Set Weekly Regular & Overtime Hours",
    detail:
      "Pick a preset—Standard Full-Time (40h), Part-Time (24h), or Overtime (45h)—or enter your average weekly straight-time hours, overtime hours, and 1.5x/2.0x multiplier.",
  },
  {
    step: "3. View 14-Day & Annualized Income",
    detail:
      "Inspect your combined 14-day biweekly gross paycheck alongside its 26-period annual equivalent and average monthly gross pay.",
  },
];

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
    note: "A standard U.S. biweekly payroll schedule issues 26 paychecks per year across 52 weeks.",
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

const BIWEEKLY_COMPARISON = [
  { scenario: "40h/wk Straight Time @ $25/hr", biweekly: "$2,000.00", monthlyAvg: "$4,333.33", annual26: "$52,000.00" },
  { scenario: "40h Reg + 5h OT (1.5×) @ $25/hr", biweekly: "$2,375.00", monthlyAvg: "$5,145.83", annual26: "$61,750.00" },
  { scenario: "40h Reg + 5h OT (2.0×) @ $25/hr", biweekly: "$2,500.00", monthlyAvg: "$5,416.67", annual26: "$65,000.00" },
];

const FAQS = [
  {
    question: "How many paychecks are in a biweekly pay schedule?",
    answer:
      "A biweekly payroll schedule pays once every 14 days (every two weeks). Because a standard year has 52 weeks, 52 ÷ 2 equals 26 biweekly paychecks per year—meaning two calendar months each year typically include three paydays instead of two.",
  },
  {
    question: "Why is Estimated Monthly Gross Pay not simply 2 × Biweekly Pay?",
    answer:
      "Multiplying a single biweekly paycheck by 2 only accounts for 24 paychecks (which matches a semimonthly schedule, not biweekly). Multiplying your 14-day paycheck by 26 and dividing by 12 gives your true average monthly gross income across the full year.",
  },
  {
    question: "What is the difference between biweekly and semimonthly pay?",
    answer:
      "Biweekly payroll pays every 14 days on a consistent weekday (26 checks/year), whereas semimonthly payroll pays twice a month on fixed calendar dates like the 1st and 15th (24 checks/year).",
  },
  {
    question: "Does this calculator subtract taxes or payroll deductions?",
    answer:
      "No. This is an estimated gross-pay calculator and does not deduct federal, state, or local taxes, FICA (Social Security and Medicare), health insurance, or retirement contributions.",
  },
  {
    question: "How does Biweekly Pay differ from the Weekly Pay Calculator?",
    answer:
      "This calculator models a recurring 14-day pay cycle (26 paychecks/year) with weekly regular and overtime hours. Use the PayCalcify Weekly Pay Calculator if you want to enter individual Monday–Sunday hours or configure weekend shift differentials.",
  },
];

const RELATED_TOOLS = [
  {
    title: "Weekly Pay Calculator",
    href: "/calculators/weekly-pay",
    desc: "Break down a single Monday–Sunday week with daily hours and optional weekend premiums.",
  },
  {
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    desc: "Check 1.5x or 2.0x overtime earnings for a single workweek based on total hours.",
  },
  {
    title: "Hourly to Salary Calculator",
    href: "/calculators/hourly-to-salary",
    desc: "Convert an hourly wage directly into annual, monthly, biweekly, and daily gross pay.",
  },
  {
    title: "Salary to Hourly Calculator",
    href: "/calculators/salary-to-hourly",
    desc: "Convert an annual U.S. salary into equivalent hourly and biweekly paychecks.",
  },
];

export default function BiweeklyPayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Biweekly Pay Calculator",
          description: metadata.description,
          path: "/calculators/biweekly-pay",
        })}
      />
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
                26-period annualized salary before taxes and deductions.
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
              </div>
            </div>

            <div className="mt-10">
              <BiweeklyPayCalculator />
            </div>
          </div>
        </section>

        {/* How to Use + Formulas Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                How to Use This Tool
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Calculate Your 14-Day Biweekly Paycheck
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Most U.S. hourly workers are paid biweekly every second Friday.
                Enter your hourly wage and weekly hours below to check what one
                14-day gross paycheck looks like and how 26 paychecks add up over
                a 52-week year.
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
                    Biweekly Payroll Assumptions (26 Pay Periods/Year)
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-700 sm:grid-cols-2 sm:gap-x-6">
                    <li>
                      • <strong className="text-[#102B4C]">52 Weeks ÷ 2 = 26 Paychecks:</strong>{" "}
                      Annual gross pay scales one 14-day paycheck across 26 pay periods rather than 24 semimonthly checks.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Consistent 2-Week Schedule:</strong>{" "}
                      Assumes the entered weekly regular and overtime hours repeat across both weeks of the pay period.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">True Monthly Average:</strong>{" "}
                      Monthly Pay divides Annual Gross by 12 so three-paycheck months are averaged evenly.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Gross Pre-Tax Estimates Only:</strong>{" "}
                      Does not deduct federal, state, or FICA taxes, healthcare premiums, or retirement withholdings.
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
                How Biweekly Gross Pay Is Calculated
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

            {/* Biweekly Comparison Table */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
                Biweekly Paycheck vs. Monthly &amp; Annual Gross Income ($25.00/hr)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                See how regular weekly hours and recurring overtime scale across
                14-day paychecks and a 26-period U.S. payroll year.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-3 pr-4">Weekly Work Pattern</th>
                      <th scope="col" className="px-4 py-3">Biweekly Gross</th>
                      <th scope="col" className="px-4 py-3">Monthly Avg. (÷12)</th>
                      <th scope="col" className="py-3 pl-4 text-right">Annual Gross (×26)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                    {BIWEEKLY_COMPARISON.map((row) => (
                      <tr key={row.scenario} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4 font-sans font-semibold text-[#102B4C]">{row.scenario}</td>
                        <td className="px-4 py-3 font-bold text-[#2563EB]">{row.biweekly}</td>
                        <td className="px-4 py-3">{row.monthlyAvg}</td>
                        <td className="py-3 pl-4 text-right">{row.annual26}</td>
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

        {/* Related Calculators Internal Links */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
              Related PayCalcify Calculators
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Explore more free U.S. paycheck, overtime, and wage conversion
              tools.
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
