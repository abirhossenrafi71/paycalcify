import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  Clock,
  HelpCircle,
  Info,
  ListChecks,
} from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import WorkHoursCalculator from "@/components/WorkHoursCalculator";
import { buildCalculatorJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Work Hours Calculator - Shift Time & Decimal Hours | PayCalcify",
  description:
    "Calculate shift length from clock-in and clock-out times, deduct unpaid meal breaks, handle overnight shifts, and convert minutes into decimal hours.",
  path: "/calculators/work-hours",
  keywords: [
    "work hours calculator",
    "shift hours calculator",
    "clock in clock out hours",
    "minutes to decimal hours converter",
    "overnight shift duration calculator",
  ],
});

const HOW_TO_STEPS = [
  {
    step: "1. Enter Clock-In & Clock-Out Times",
    detail:
      "Select your start and end time (or pick a preset like Standard Shift, Full Shift, or Night Shift). Earlier clock-out times are handled automatically as overnight shifts.",
  },
  {
    step: "2. Deduct Unpaid Break Time",
    detail:
      "Enter unpaid meal or rest break hours and minutes (for example, 0 hours and 30 minutes) so only payable shift time remains.",
  },
  {
    step: "3. Copy Hours:Minutes & Decimal Hours",
    detail:
      "Read both your exact Hours & Minutes duration (such as 7h 30m) and payroll-ready Decimal Hours (7.50 hrs) to plug straight into timesheets or wage tools.",
  },
];

const FORMULAS = [
  {
    name: "Total Shift Duration",
    formula: "Clock Out Time − Clock In Time",
    note: "If clock-out is earlier than clock-in, 24 hours are added to support overnight shifts.",
  },
  {
    name: "Total Unpaid Break",
    formula: "(Break Hours × 60) + Break Minutes",
    note: "Combines hours and minutes of unpaid meal or rest breaks into total break duration.",
  },
  {
    name: "Net Working Hours",
    formula: "Total Shift Duration − Total Unpaid Break",
    note: "Net paid shift time after subtracting unpaid break time.",
  },
  {
    name: "Decimal Hours Conversion",
    formula: "Hours + (Minutes ÷ 60)",
    note: "Converts hours and minutes (e.g., 7h 30m) into payroll-ready decimal hours (7.50).",
  },
];

const EXAMPLE_ROWS = [
  { label: "Clock In Time", math: "Start of shift", result: "09:00 AM" },
  { label: "Clock Out Time", math: "End of shift", result: "05:00 PM" },
  { label: "Total Shift Duration", math: "17:00 − 09:00", result: "8 hours" },
  { label: "Unpaid Break", math: "0 hrs + 30 mins", result: "30 minutes" },
  {
    label: "Net Working Time",
    math: "8 hours − 30 minutes",
    result: "7 hours 30 minutes",
  },
  { label: "Decimal Hours", math: "7 + (30 ÷ 60)", result: "7.50 hours" },
];

const SHIFT_PRESETS_REFERENCE = [
  { shift: "Short Day Shift", times: "09:00 AM – 03:00 PM", breakDur: "30 mins", hm: "5 hrs 30 mins", decimal: "5.50 hrs" },
  { shift: "Standard Office Shift", times: "09:00 AM – 05:00 PM", breakDur: "30 mins", hm: "7 hrs 30 mins", decimal: "7.50 hrs" },
  { shift: "Full 8-Hour Net Shift", times: "08:00 AM – 05:00 PM", breakDur: "60 mins", hm: "8 hrs 0 mins", decimal: "8.00 hrs" },
  { shift: "Overnight Night Shift", times: "10:00 PM – 06:00 AM", breakDur: "30 mins", hm: "7 hrs 30 mins", decimal: "7.50 hrs" },
];

const FAQS = [
  {
    question: "How does the calculator handle overnight or night shifts?",
    answer:
      "When your Clock Out Time is earlier than your Clock In Time (such as 10:00 PM to 06:00 AM), the calculator automatically treats the clock-out time as the next calendar day and computes the full shift duration.",
  },
  {
    question: "Why is 7 hours 30 minutes equal to 7.50 decimal hours?",
    answer:
      "Because an hour contains 60 minutes rather than 100, 30 minutes ÷ 60 equals 0.50 hours. Payroll systems multiply decimal hours (such as 7.50 × $20/hr = $150.00) rather than base-60 clock time.",
  },
  {
    question: "What happens if my unpaid break is longer than my shift?",
    answer:
      "The calculator prevents negative working hours by showing a validation error whenever the entered break duration exceeds the total shift duration.",
  },
  {
    question: "What if my Clock In and Clock Out times are identical?",
    answer:
      "Matching clock-in and clock-out times result in a 0-minute shift. If a break duration greater than 0 is entered, a validation error appears; otherwise, the calculator notifies you that the shift length is 0 minutes.",
  },
  {
    question: "Are paid rest breaks or employer rounding rules included automatically?",
    answer:
      "Only the unpaid break duration you enter is deducted. Short paid rest breaks should not be entered as unpaid breaks, and employers using 7-minute or 15-minute timeclock rounding may round slightly differently.",
  },
];

const RELATED_TOOLS = [
  {
    title: "Time Card Calculator",
    href: "/calculators/time-card",
    desc: "Total multiple shifts across Monday–Sunday with split-shift support and weekly pay.",
  },
  {
    title: "Weekly Pay Calculator",
    href: "/calculators/weekly-pay",
    desc: "Turn your daily decimal hours into weekly gross pay with overtime and weekend rates.",
  },
  {
    title: "Overtime Pay Calculator",
    href: "/calculators/overtime-pay",
    desc: "Check 1.5x or 2.0x pay once your weekly total exceeds your regular threshold.",
  },
  {
    title: "Hourly to Salary Calculator",
    href: "/calculators/hourly-to-salary",
    desc: "Estimate annual, monthly, and biweekly gross pay from your hourly rate and schedule.",
  },
];

export default function WorkHoursPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Work Hours Calculator",
          description: metadata.description,
          path: "/calculators/work-hours",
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
                  Work Hours Calculator
                </li>
              </ol>
            </nav>

            {/* Title, Description & Cross-Links */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Time &amp; Shift Calculator · Decimal &amp; H:M Output
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Work Hours Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Calculate exact shift duration from clock-in and clock-out
                times, deduct unpaid meal breaks, handle overnight shifts cleanly,
                and convert minutes into decimal hours for payroll.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/calculators/time-card"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Need a Full Week? Open Time Card Calculator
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
              <WorkHoursCalculator />
            </div>
          </div>
        </section>

        {/* How to Use + Methodology Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                How to Use This Tool
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Calculate Single-Shift Work Hours
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Follow three simple steps to verify any day or overnight shift
                in both standard Hours &amp; Minutes and payroll-ready decimal
                hours.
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
                    Key Shift Calculation Assumptions
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-700 sm:grid-cols-2 sm:gap-x-6">
                    <li>
                      • <strong className="text-[#102B4C]">Single 24-Hour Overnight Rollover:</strong>{" "}
                      Clock-out times earlier than clock-in roll forward to the next day (up to 24 hours).
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Exact Minute Precision:</strong>{" "}
                      Computes exact minute totals without applying employer 7-minute or 15-minute rounding.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Unpaid Breaks Only:</strong>{" "}
                      Deduct only unpaid meal periods—leave paid rest breaks at 0 minutes.
                    </li>
                    <li>
                      • <strong className="text-[#102B4C]">Two-Decimal Payroll Output:</strong>{" "}
                      Decimal hours round to two decimal places (for example, 20 mins = 0.33 hrs).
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
                Shift &amp; Decimal-Hour Formulas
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

        {/* Example Calculation & Shift Comparison Section */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
              <div className="grid lg:grid-cols-12">
                <div className="bg-[#102B4C] p-8 text-white sm:p-10 lg:col-span-5">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-white/15">
                    Worked Example
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    9:00 AM to 5:00 PM with 30-Minute Break
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    A standard workday from{" "}
                    <strong className="text-white">09:00 AM</strong> to{" "}
                    <strong className="text-white">05:00 PM</strong> spans 8
                    total hours. Subtracting a{" "}
                    <strong className="text-white">30-minute unpaid break</strong>{" "}
                    leaves 7.50 payable hours.
                  </p>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-xs uppercase tracking-wider text-cyan-200">
                      Net Working Time
                    </p>
                    <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                      7.50 hours
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      7 hours 30 minutes after deducting unpaid break.
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:p-10 lg:col-span-7">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B4C]">
                    Step-by-Step Shift Breakdown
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

            {/* Common Shift Reference Table */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102B4C] sm:text-2xl">
                Common U.S. Shift Schedules &amp; Decimal-Hour Conversions
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Compare net hours across typical day, extended, and overnight
                shift patterns after subtracting unpaid meal breaks.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-3 pr-4">Shift Type</th>
                      <th scope="col" className="px-4 py-3">Clock In – Out</th>
                      <th scope="col" className="px-4 py-3">Unpaid Break</th>
                      <th scope="col" className="px-4 py-3">Hours &amp; Minutes</th>
                      <th scope="col" className="py-3 pl-4 text-right">Decimal Hours</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                    {SHIFT_PRESETS_REFERENCE.map((row) => (
                      <tr key={row.shift} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4 font-sans font-semibold text-[#102B4C]">{row.shift}</td>
                        <td className="px-4 py-3">{row.times}</td>
                        <td className="px-4 py-3">{row.breakDur}</td>
                        <td className="px-4 py-3">{row.hm}</td>
                        <td className="py-3 pl-4 text-right font-bold text-[#2563EB]">{row.decimal}</td>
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
                Common questions about calculating shift durations, overnight
                hours, and decimal-hour timesheets.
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
              Combine your daily work hours with weekly timesheets and gross
              wage estimators.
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
