import Link from "next/link";
import {
  ArrowRightLeft,
  BookOpen,
  CalendarClock,
  ChevronRight,
  HelpCircle,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TimeCardCalculator from "@/components/TimeCardCalculator";

export const metadata = {
  title:
    "Time Card Calculator - Free Weekly Timesheet & Pay Calculator | PayCalcify",
  description:
    "Log daily clock-in and clock-out shifts, deduct unpaid breaks, and calculate total weekly hours, overtime, and estimated gross pay with PayCalcify's free time card calculator.",
};

const INSTRUCTIONS = [
  {
    step: "1. Set Pay Rate & Overtime Rules",
    detail:
      "Enter your base hourly pay rate, weekly regular hours threshold (commonly 40 hours), and overtime multiplier (such as 1.5x or 2.0x).",
  },
  {
    step: "2. Enter Daily Clock-In & Out Times",
    detail:
      "Review or edit shifts from Monday through Sunday, enter unpaid break minutes per shift, or click Add Shift to log multiple shifts on the same day.",
  },
  {
    step: "3. Review Weekly Hours & Gross Pay",
    detail:
      "View automatic daily totals, total weekly working hours, regular vs. overtime hours, and estimated gross weekly pay—then copy or reset anytime.",
  },
];

const FAQS = [
  {
    question: "Can I log more than one shift on the same day?",
    answer:
      "Yes. Click Add Shift on any day card to record split shifts (such as a morning shift and an evening shift) with separate clock-in, clock-out, and unpaid break entries.",
  },
  {
    question: "Does the time card calculator support overnight shifts?",
    answer:
      "Yes. If a shift's clock-out time is earlier than its clock-in time (for example, 10:00 PM to 06:00 AM), the shift is automatically treated as ending the next day and labeled Overnight.",
  },
  {
    question: "How are regular hours and overtime hours split?",
    answer:
      "By default, total weekly working hours up to your configured Weekly OT Threshold (40 hours) are counted as regular hours, and hours above that threshold are multiplied by your Overtime Multiplier. Because overtime rules vary by state, jurisdiction, and employer policy, you can customize both the threshold and multiplier.",
  },
  {
    question: "Does this calculator guarantee legal payroll compliance?",
    answer:
      "No. PayCalcify's Time Card Calculator provides simplified gross pre-tax planning estimates based strictly on the shifts and rules you configure. Some jurisdictions require daily overtime calculations, meal-break rules, or blended regular rates.",
  },
];

export default function TimeCardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Header + Interactive Time Card */}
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
                <li aria-current="page" className="font-semibold text-[#102B4C]">
                  Time Card Calculator
                </li>
              </ol>
            </nav>

            {/* Title, Description & Internal Links */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                Weekly Timesheet &amp; Pay Estimator · Gross Pre-Tax
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.65rem]">
                Time Card Calculator
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Track multiple daily clock-in and clock-out shifts across the
                week, subtract unpaid breaks, and estimate regular pay,
                overtime pay, and total weekly gross earnings.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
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

            {/* Interactive Time Card Calculator */}
            <div className="mt-10">
              <TimeCardCalculator />
            </div>
          </div>
        </section>

        {/* Instructions Section */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Instructions
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
                How to Use the Weekly Time Card Calculator
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Organize daily shifts, account for unpaid meal breaks, and
                estimate gross weekly pay using your configured overtime
                threshold. Note that overtime rules vary by jurisdiction and
                employer policy.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {INSTRUCTIONS.map((item) => (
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
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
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
                Answers to common questions about weekly timesheets, split
                shifts, overnight hours, and gross pay estimates.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {FAQS.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6"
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
