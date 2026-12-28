import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  Calculator,
  ChevronRight,
  HelpCircle,
  Info,
  ListChecks,
  TrendingUp,
} from "lucide-react";
import Footer from "@/components/Footer";
import HourlyToSalaryCalculator from "@/components/HourlyToSalaryCalculator";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { buildCalculatorJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Hourly to Salary Calculator - U.S. Wage Converter | PayCalcify",
  description:
    "Convert your U.S. hourly wage into annual salary, monthly pay, biweekly paychecks, weekly pay, and daily gross earnings assuming 40 hrs/week and 52 weeks.",
  path: "/calculators/hourly-to-salary",
  keywords: [
    "hourly to salary calculator",
    "hourly wage to annual salary",
    "2080 hours salary calculator",
    "convert hourly rate to yearly pay",
    "U.S. gross pay converter",
  ],
});

const HOW_TO_STEPS = [
  {
    step: "1. Enter Your Base Hourly Rate",
    detail:
      "Type your straight-time hourly wage in U.S. dollars (for example, $25.00/hr) before any tax withholdings or benefit deductions.",
  },
  {
    step: "2. Set Weekly Hours & Paid Weeks",
    detail:
      "Keep the U.S. full-time standard of 40 hours per week and 52 paid weeks per year, or lower Weeks Per Year to reflect unpaid time off or seasonal work.",
  },
  {
    step: "3. Compare Pay Periods Instantly",
    detail:
      "Review your estimated annual salary alongside monthly, biweekly (26 paychecks/year), weekly, and daily gross figures—and copy the summary for budgeting or offer review.",
  },
];

const FORMULAS = [
  {
    name: "Weekly Pay",
    formula: "Hourly Rate × Hours Per Week",
    note: "Total gross earnings for one workweek before federal, state, or FICA taxes.",
  },
  {
    name: "Annual Salary",
    formula: "Weekly Pay × Weeks Per Year",
    note: "Full-time U.S. standard uses 40 hours × 52 weeks (2,080 annual hours).",
  },
  {
    name: "Monthly Pay",
    formula: "Annual Salary ÷ 12",
    note: "Average gross monthly income spread evenly across 12 calendar months.",
  },
  {
    name: "Biweekly Pay",
    formula: "Annual Salary ÷ 26",
    note: "Standard U.S. biweekly payroll schedule issuing 26 paychecks per year.",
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

const WAGE_TABLE = [
  { hourly: "$15.00", weekly: "$600.00", biweekly: "$1,200.00", monthly: "$2,600.00", annual: "$31,200.00" },
  { hourly: "$18.00", weekly: "$720.00", biweekly: "$1,440.00", monthly: "$3,120.00", annual: "$37,440.00" },
  { hourly: "$20.00", weekly: "$800.00", biweekly: "$1,600.00", monthly: "$3,466.67", annual: "$41,600.00" },
  { hourly: "$25.00", weekly: "$1,000.00", biweekly: "$2,000.00", monthly: "$4,333.33", annual: "$52,000.00" },
  { hourly: "$30.00", weekly: "$1,200.00", biweekly: "$2,400.00", monthly: "$5,200.00", annual: "$62,400.00" },
  { hourly: "$40.00", weekly: "$1,600.00", biweekly: "$3,200.00", monthly: "$6,933.33", annual: "$83,200.00" },
];

const FAQS = [
  {
    question: "How many work hours are in a standard U.S. full-time year?",
    answer:
      "A standard U.S. full-time schedule assumes 40 hours per week across 52 weeks per year, which equals 2,080 paid hours per year. That 52-week assumption applies when paid holidays and paid time off (PTO) are included in your annual pay.",
  },
  {
    question: "How much is $25 an hour annually before taxes?",
    answer:
      "At 40 hours per week and 52 paid weeks per year (2,080 hours), $25.00 per hour equals $1,000.00 per week, $2,000.00 biweekly, $4,333.33 per month on average, and $52,000.00 per year in gross pay.",
  },
  {
    question: "Are federal, state, or FICA taxes subtracted from these results?",
    answer:
      "No. Every figure calculated here represents estimated gross earnings before federal income tax, state/local withholdings, Social Security, Medicare (FICA), health insurance premiums, or 401(k) contributions.",
  },
  {
    question: "Why is biweekly pay divided by 26 instead of 24?",
    answer:
      "Biweekly U.S. payroll pays once every two weeks—52 weeks ÷ 2 equals 26 paychecks per year (meaning two months each year include three paydays). Dividing by 24 applies to semimonthly payroll issued twice per calendar month.",
  },
  {
    question: "Why does the daily pay formula divide weekly pay by 5?",
    answer:
      "Daily pay assumes a standard five-day workweek (for example, Monday through Friday). If your schedule spans four 10-hour shifts or six shorter workdays, divide Weekly Pay by your actual days worked per week.",
  },
  {
    question: "How should I adjust Weeks Per Year if I take unpaid leave?",
    answer:
      "Reduce the Weeks Per Year input to match the weeks you actually receive pay. For example, taking two weeks of unpaid vacation or seasonal shutdown lowers 52 paid weeks to 50 weeks—so $25.00/hr at 40 hrs/week becomes $50,000.00 annually instead of $52,000.00.",
  },
];

const RELATED_TOOLS = [
  {
    title: "Salary to Hourly Calculator",
    href: "/calculators/salary-to-hourly",
    desc: "Reverse the calculation to compare an annual salary job offer against an hourly rate.",
  },
  {
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    desc: "Add 1.5x time-and-a-half or 2.0x double-time overtime hours to your weekly estimate.",
  },
  {
    title: "Biweekly Pay Calculator",
    href: "/calculators/biweekly-pay",
    desc: "Project individual 14-day paychecks including regular and weekly overtime hours.",
  },
  {
    title: "Weekly Pay Calculator",
    href: "/calculators/weekly-pay",
    desc: "Model varying Monday–Sunday daily hours and optional weekend shift differentials.",
  },
];

export default function HourlyToSalaryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Hourly to Salary Calculator",
          description: metadata.description,
          path: "/calculators/hourly-to-salary",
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
                Quickly translate an hourly wage into estimated annual salary,
                monthly pay, biweekly paychecks, weekly pay, and daily gross
                earnings—built around standard U.S. schedules like 40 hours per
                week and 52 weeks per year.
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
              </div>
            </div>

            {/* Interactive Two-Column Calculator */}
            <div className="mt-10">
              <HourlyToSalaryCalculator />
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
                How to Convert Your Hourly Wage to an Annual Salary
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Whether you are comparing an hourly job offer against a salaried
                role, preparing a monthly household budget, or verifying expected
                paychecks across a 52-week year, three quick inputs give you a
                complete gross earnings breakdown.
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
                    Key Calculation Assumptions &amp; Gross Pay Scope
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-700 sm:grid-cols-2 sm:gap-x-6">
                    <li>
                      • <strong className="text-[#102B4C]">40 Hours &amp; 52 Weeks (2,080 hrs):</strong>{" "}
                      Default settings follow standard U.S. full-time payroll assuming paid PTO/holidays.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Single Straight-Time Rate:</strong>{" "}
                      Applies one base hourly rate without overtime multipliers, shift premiums, or bonuses.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">5-Day Workweek Daily Pay:</strong>{" "}
                      Divides Weekly Pay by 5 workdays; adjust mentally for 4-day or 6-day schedules.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Gross Pre-Tax Figures Only:</strong>{" "}
                      Does not calculate federal/state income tax, FICA, or benefit deductions.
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
                Hourly-to-Salary Math Behind Every Result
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

        {/* Example Calculation & Reference Table Section */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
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

            {/* U.S. Quick Wage Conversion Chart */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
                Common U.S. Hourly Wages Converted (40 hrs/wk × 52 wks)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Quick gross-pay reference across common U.S. hourly wage tiers
                based on 2,080 paid hours per year before taxes.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-3 pr-4">Hourly Rate</th>
                      <th scope="col" className="px-4 py-3">Weekly Gross</th>
                      <th scope="col" className="px-4 py-3">Biweekly Gross</th>
                      <th scope="col" className="px-4 py-3">Monthly Avg.</th>
                      <th scope="col" className="py-3 pl-4 text-right">Annual Salary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                    {WAGE_TABLE.map((row) => (
                      <tr key={row.hourly} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4 font-bold text-[#102B4C]">{row.hourly}/hr</td>
                        <td className="px-4 py-3">{row.weekly}</td>
                        <td className="px-4 py-3">{row.biweekly}</td>
                        <td className="px-4 py-3">{row.monthly}</td>
                        <td className="py-3 pl-4 text-right font-bold text-[#2563EB]">{row.annual}</td>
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
                Answers to common questions about converting a U.S. hourly wage
                into annual, monthly, and biweekly gross pay.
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
              Continue planning your schedule, overtime, or paychecks with these
              complementary U.S. tools.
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
