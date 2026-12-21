import Link from "next/link";
import {
  ArrowRightLeft,
  BookOpen,
  ChevronRight,
  Clock,
  HelpCircle,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WorkHoursCalculator from "@/components/WorkHoursCalculator";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Work Hours Calculator - Free Time and Hours Calculator | PayCalcify",
  description:
    "Calculate your total working hours, subtract unpaid meal breaks, handle overnight shifts, and convert shift duration to decimal hours with PayCalcify.",
  path: "/calculators/work-hours",
  keywords: [
    "work hours calculator",
    "shift hours calculator",
    "hours and minutes to decimal hours",
    "overnight shift calculator",
  ],
});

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

const FAQS = [
  {
    question: "How does the calculator handle overnight or night shifts?",
    answer:
      "When your Clock Out Time is earlier than your Clock In Time (such as 10:00 PM to 06:00 AM), the calculator automatically treats the clock-out time as the next calendar day and computes the full shift duration.",
  },
  {
    question: "Why is 7 hours 30 minutes equal to 7.50 decimal hours?",
    answer:
      "There are 60 minutes in an hour, so 30 minutes ÷ 60 equals 0.50 hours. Payroll systems multiply decimal hours (such as 7.50) by your hourly rate to compute gross wages.",
  },
  {
    question: "What happens if my unpaid break is longer than my shift?",
    answer:
      "The calculator prevents negative working hours by showing a validation error whenever the entered break duration exceeds the total shift duration.",
  },
  {
    question: "What if my Clock In and Clock Out times are the same?",
    answer:
      "Matching clock-in and clock-out times result in a 0-minute shift. If a break duration greater than 0 is entered, a validation error appears; otherwise, the calculator notifies you that the shift length is 0 minutes.",
  },
  {
    question: "Can I enter a 60-minute break in Break Duration Minutes?",
    answer:
      "Yes. You can enter 1 hour and 0 minutes, or 0 hours and 60 minutes—both total 60 unpaid break minutes.",
  },
];

export default function WorkHoursPage() {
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
                Calculate your total working hours from clock-in time, clock-out
                time, and unpaid breaks—with automatic overnight shift support
                and instant decimal-hour conversion.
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
                  href="/calculators/overtime-pay"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#102B4C] shadow-xs transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:text-[#2563EB]"
                >
                  <ArrowRightLeft
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  Overtime Pay Calculator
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
              <WorkHoursCalculator />
            </div>
          </div>
        </section>

        {/* How to Calculate Work Hours Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Methodology
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Calculate Work Hours
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Subtract clock-in from clock-out to get total shift length,
                deduct unpaid breaks, and divide remaining minutes by 60 for
                payroll-ready decimal hours.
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
      </main>

      <Footer />
    </div>
  );
}
