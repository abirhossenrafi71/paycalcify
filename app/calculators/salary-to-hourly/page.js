import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  Briefcase,
  ChevronRight,
  HelpCircle,
  Info,
  ListChecks,
  TrendingUp,
} from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import SalaryToHourlyCalculator from "@/components/SalaryToHourlyCalculator";
import { buildCalculatorJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Salary to Hourly Calculator - Free U.S. Wage Converter | PayCalcify",
  description:
    "Convert an annual U.S. salary into an estimated hourly wage, weekly pay, biweekly paychecks, and monthly gross pay using your exact weekly hours and weeks.",
  path: "/calculators/salary-to-hourly",
  keywords: [
    "salary to hourly calculator",
    "annual salary to hourly rate",
    "52000 a year is how much an hour",
    "salary paycheck converter",
    "effective hourly wage calculator",
  ],
});

const HOW_TO_STEPS = [
  {
    step: "1. Enter Your Annual Gross Salary",
    detail:
      "Input your yearly salary offer or base pay in U.S. dollars (such as $52,000 or $75,000) prior to taxes or benefit withholdings.",
  },
  {
    step: "2. Choose Hours/Week & Weeks/Year",
    detail:
      "Pick a quick preset—Full-Time (40h/52w), Part-Time (25h/52w), or 50 Weeks—or enter your actual weekly schedule to see your true hourly value.",
  },
  {
    step: "3. Inspect Your Pay Period Breakdown",
    detail:
      "View your estimated hourly rate alongside monthly, biweekly (26 checks/year), weekly, and 5-day daily gross pay—plus copy the summary anytime.",
  },
];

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
    note: "Gross weekly earnings distributed across the weeks worked or paid per year.",
  },
  {
    name: "Biweekly Pay",
    formula: "Annual Salary ÷ (Weeks Per Year ÷ 2)",
    note: "Equals 26 biweekly paychecks per year on a standard 52-week U.S. payroll schedule.",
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

const SALARY_REFERENCE = [
  { salary: "$40,000", h52: "$19.23 / hr", h50: "$20.00 / hr", weekly52: "$769.23", biweekly52: "$1,538.46" },
  { salary: "$52,000", h52: "$25.00 / hr", h50: "$26.00 / hr", weekly52: "$1,000.00", biweekly52: "$2,000.00" },
  { salary: "$65,000", h52: "$31.25 / hr", h50: "$32.50 / hr", weekly52: "$1,250.00", biweekly52: "$2,500.00" },
  { salary: "$80,000", h52: "$38.46 / hr", h50: "$40.00 / hr", weekly52: "$1,538.46", biweekly52: "$3,076.92" },
  { salary: "$100,000", h52: "$48.08 / hr", h50: "$50.00 / hr", weekly52: "$1,923.08", biweekly52: "$3,846.15" },
];

const FAQS = [
  {
    question: "How do I convert an annual salary into an hourly wage?",
    answer:
      "Multiply your hours per week by your weeks per year to find your total annual working hours (typically 40 × 52 = 2,080 hours), then divide your annual gross salary by that total.",
  },
  {
    question: "What is $52,000 a year per hour?",
    answer:
      "At 40 hours per week for 52 weeks per year (2,080 hours), an annual salary of $52,000 equals $25.00 per hour before taxes and deductions.",
  },
  {
    question: "Why should salaried workers check their effective hourly rate?",
    answer:
      "Many exempt salaried U.S. roles expect 45 to 50 hours per week without extra overtime pay. Entering your real weekly hours reveals whether a higher-salary offer actually pays more per hour than an hourly role with overtime.",
  },
  {
    question: "Does this calculator account for taxes, overtime, or bonuses?",
    answer:
      "No. This calculator provides estimated gross earnings before taxes and deductions. It does not account for overtime premiums, bonuses, commissions, paid leave rules, or payroll withholdings.",
  },
  {
    question: "Why does Daily Pay divide Weekly Pay by 5?",
    answer:
      "Daily Pay assumes a standard five-day workweek. If you work four 10-hour shifts or six shorter days per week, divide Weekly Pay by your actual number of workdays.",
  },
  {
    question: "How does working 50 weeks instead of 52 affect my hourly rate?",
    answer:
      "If you receive the same annual salary across 50 working weeks (2,000 hours) instead of 52 (2,080 hours)—for instance due to two weeks of unworked company shutdown—your effective hourly rate rises because fewer hours produce the same yearly total.",
  },
];

const RELATED_TOOLS = [
  {
    title: "Hourly to Salary Calculator",
    href: "/calculators/hourly-to-salary",
    desc: "Convert an hourly wage offer back into an estimated annual salary and paycheck breakdown.",
  },
  {
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    desc: "Compare what an equivalent hourly role would earn with 1.5x or 2.0x overtime hours.",
  },
  {
    title: "Biweekly Pay Calculator",
    href: "/calculators/biweekly-pay",
    desc: "See how hourly pay plus regular weekly overtime adds up across 14-day paychecks.",
  },
  {
    title: "Time Card Calculator",
    href: "/calculators/time-card",
    desc: "Track actual Monday–Sunday clock-in and clock-out shifts to verify weekly hours.",
  },
];

export default function SalaryToHourlyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Salary to Hourly Calculator",
          description: metadata.description,
          path: "/calculators/salary-to-hourly",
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
                with monthly, biweekly, weekly, and daily gross pay—ideal for
                evaluating U.S. job offers and checking effective hourly value.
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
              </div>
            </div>

            {/* Interactive Two-Column Calculator */}
            <div className="mt-10">
              <SalaryToHourlyCalculator />
            </div>
          </div>
        </section>

        {/* How to Use + Assumptions Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                How to Use This Tool
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Convert an Annual Salary into an Hourly Rate
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Enter your annual gross salary, expected weekly work hours, and
                paid weeks per year—or select a preset for Full-Time (40h/52w),
                Part-Time (25h/52w), or 50 Weeks. Comparing an exempt salary
                against the hours you truly work helps you evaluate job offers
                side by side.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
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
                    Key Assumptions Behind Your Hourly Equivalent
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-700 sm:grid-cols-2 sm:gap-x-6">
                    <li>
                      • <strong className="text-[#102B4C]">2,080 Standard Annual Hours:</strong>{" "}
                      Full-Time preset assumes 40 hours/week across 52 weeks (or 2,000 hrs for 50 weeks).
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Excludes Variable Compensation:</strong>{" "}
                      Results exclude bonuses, commissions, stock grants, and overtime premiums.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">5-Day Workweek Daily Pay:</strong>{" "}
                      Daily Pay splits Weekly Pay by 5 days; 26 biweekly periods apply on a 52-week year (scaled proportionally when Weeks Per Year is lowered).
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Gross Pre-Tax Earnings:</strong>{" "}
                      Federal/state taxes, FICA, and benefit withholdings are not subtracted.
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
                Salary-to-Hourly Formulas Explained
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

            {/* Common U.S. Salaries Table */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
                U.S. Annual Salaries Converted to Hourly Pay (40 hrs/week)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Compare how common U.S. annual salary tiers translate into
                hourly pay under a 52-week (2,080-hour) versus a 50-week
                (2,000-hour) working year.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-3 pr-4">Annual Salary</th>
                      <th scope="col" className="px-4 py-3">52 Weeks (2,080h)</th>
                      <th scope="col" className="px-4 py-3">50 Weeks (2,000h)</th>
                      <th scope="col" className="px-4 py-3">Weekly (52w)</th>
                      <th scope="col" className="py-3 pl-4 text-right">Biweekly (26×)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                    {SALARY_REFERENCE.map((row) => (
                      <tr key={row.salary} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4 font-bold text-[#102B4C]">{row.salary}</td>
                        <td className="px-4 py-3 font-bold text-[#2563EB]">{row.h52}</td>
                        <td className="px-4 py-3">{row.h50}</td>
                        <td className="px-4 py-3">{row.weekly52}</td>
                        <td className="py-3 pl-4 text-right">{row.biweekly52}</td>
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
                Common questions about converting a U.S. annual salary into
                hourly, weekly, biweekly, and monthly gross pay.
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
              Explore more free U.S. gross pay and shift-tracking tools below.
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
