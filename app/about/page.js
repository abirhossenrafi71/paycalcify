import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  CopyCheck,
  PlayCircle,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CALCULATOR_TOOLS } from "@/data/calculators";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About PayCalcify | How It Works",
  description:
    "Discover PayCalcify, watch the overview video, and learn how our seven free U.S. hourly, salary, overtime, work hours, time card, weekly, and biweekly calculators work.",
  path: "/about",
  keywords: [
    "About PayCalcify",
    "how PayCalcify works",
    "free US pay calculators",
    "work hours and salary tools",
  ],
});

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: Calculator,
    title: "Choose a Calculator",
    description:
      "Pick the tool that fits your question—hourly-to-salary, salary-to-hourly, overtime pay, work hours, time card, weekly pay, or biweekly pay.",
  },
  {
    step: "02",
    icon: SlidersHorizontal,
    title: "Enter Your Information",
    description:
      "Type your wage, salary, shift clock-in and clock-out times, unpaid breaks, or weekly schedule—or apply a built-in preset with one click.",
  },
  {
    step: "03",
    icon: CopyCheck,
    title: "Get Results in Seconds",
    description:
      "Review instant gross pay estimates, inspect the step-by-step formula breakdown, and copy your formatted summary on desktop, tablet, or mobile.",
  },
];

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Free to Use ($0)",
    detail:
      "All seven calculators are completely free with no account sign-up, paywall, or complicated setup.",
  },
  {
    icon: Sparkles,
    title: "Instant Browser Math",
    detail:
      "Calculations update live as you type and run directly in your browser with clear input validation.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Gross Estimates",
    detail:
      "Every result clearly displays pre-tax gross earnings and formulas—never hidden assumptions about withholdings.",
  },
  {
    icon: Smartphone,
    title: "Desktop, Tablet & Mobile",
    detail:
      "Check a shift duration on your phone or compare job offers side by side on a desktop screen.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Intro & Central Video Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-white to-[#F8FAFC] pb-16 pt-8 sm:pb-20 sm:pt-12">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(37,99,235,0.10),transparent)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                <li>
                  <Link
                    href="/"
                    className="font-medium transition-colors hover:text-[#0B1F3A]"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </li>
                <li
                  aria-current="page"
                  className="font-semibold text-[#0B1F3A]"
                >
                  About PayCalcify
                </li>
              </ol>
            </nav>

            {/* Page Title & Intro */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Your Work. Your Pay. Simplified.
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]">
                About PayCalcify &amp; How It Works
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                PayCalcify is a free online platform built to help U.S. workers,
                salaried employees, freelancers, and job seekers calculate
                earnings and manage working hours with ease—no sign-up or
                complicated setup required.
              </p>
            </div>

            {/* Central Explanation Video Card */}
            <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_22px_55px_-20px_rgba(11,31,58,0.16)]">
              <div className="border-b border-slate-100 bg-gradient-to-r from-[#0B1F3A] via-[#102B4C] to-[#173D70] px-6 py-5 text-white sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/15">
                      <PlayCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                        Discover PayCalcify
                      </h2>
                      <p className="text-xs text-sky-100/90 sm:text-sm">
                        Watch this quick overview video to see how PayCalcify
                        turns hourly wages, salaries, overtime, and shift
                        schedules into clear gross-pay estimates.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-2 sm:p-4">
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0B1F3A]">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    className="h-full w-full object-contain"
                    aria-label="Discover PayCalcify overview video"
                  >
                    <source src="/paycalcify-guide.mp4" type="video/mp4" />
                    Your browser does not support the HTML5 video player.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works (3 Steps) */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200/80">
                How It Works
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
                Simple, Fast, and Easy to Use
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every PayCalcify calculator follows a clean three-step workflow
                designed to give you dependable numbers in seconds.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] ring-1 ring-blue-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-bold text-slate-400">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* All 7 Available Calculators */}
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200/80">
                What You Can Calculate
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
                Seven Free Pay &amp; Work Hours Tools
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Compare job offers, calculate overtime rates, track daily shifts
                with unpaid breaks, and plan weekly or biweekly paychecks.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CALCULATOR_TOOLS.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300/80 hover:shadow-md"
                >
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                        tool.category === "Pay"
                          ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200/70"
                          : "bg-sky-50 text-sky-800 ring-1 ring-sky-200/80"
                      }`}
                    >
                      {tool.category}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#0B1F3A] transition-colors group-hover:text-[#2563EB]">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                    <span>Open Calculator</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Practical Benefits & Gross Pay Transparency */}
        <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200/80">
                  Why PayCalcify
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
                  Built for Everyday U.S. Pay Decisions
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Whether you are weighing an hourly rate against a salaried
                  offer, checking extra overtime hours, or verifying weekly time
                  cards, PayCalcify keeps the math fast and clear.
                </p>
                <div className="mt-6 space-y-2.5 text-sm text-slate-600">
                  <p className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>
                      All calculations provide estimated gross pay before
                      federal, state, or FICA taxes and deductions.
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>
                      Need help or have feedback? Visit our{" "}
                      <Link
                        href="/contact"
                        className="font-semibold text-[#2563EB] underline-offset-2 hover:underline"
                      >
                        Contact Us
                      </Link>{" "}
                      page anytime.
                    </span>
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/#calculators"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#2563EB]"
                  >
                    Explore All Calculators
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-blue-300 hover:bg-blue-50/60"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] ring-1 ring-blue-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-[#0B1F3A]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
