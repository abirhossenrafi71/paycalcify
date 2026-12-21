import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import SalaryPreviewCard from "./SalaryPreviewCard";

const HERO_HIGHLIGHTS = [
  "100% Free U.S. Tools",
  "Instant Browser Math",
  "No Sign-Up Required",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-white to-white pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
      {/* Subtle architectural background accents */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_70%_0%,rgba(59,130,246,0.12),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-24 -z-0 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition and CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span>Your Work. Your Pay. Simplified.</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl lg:text-[3.2rem] lg:leading-[1.12]">
              Know What Every{" "}
              <span className="bg-gradient-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">
                Hour, Overtime Shift &amp; Paycheck
              </span>{" "}
              Is Worth.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              PayCalcify gives U.S. hourly workers, salaried employees,
              freelancers, and job seekers free, accurate calculators to convert
              hourly wages and annual salaries, estimate overtime pay, sum shift
              hours, and plan weekly or biweekly gross paychecks.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#calculators"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0B1F3A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Explore All 7 Calculators
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#preview"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] shadow-xs transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                View Sample Preview
              </a>
            </div>

            <ul
              aria-label="Platform highlights"
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-200/80 pt-6"
            >
              {HERO_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-600"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Salary Calculator Preview Card */}
          <div className="lg:col-span-6">
            <SalaryPreviewCard />
          </div>
        </div>
      </div>
    </section>
  );
}
