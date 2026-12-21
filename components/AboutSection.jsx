import { CalendarRange, Clock4, DollarSign } from "lucide-react";

const PILLARS = [
  {
    icon: DollarSign,
    title: "Hourly & Salary Translation",
    detail:
      "Compare job offers on equal footing by converting hourly rates and annual salaries across identical work-hour assumptions.",
  },
  {
    icon: Clock4,
    title: "Accurate Time & Break Tracking",
    detail:
      "Account for daily shift lengths, unpaid meal breaks, and extra hours without wrestling with clunky spreadsheets.",
  },
  {
    icon: CalendarRange,
    title: "U.S. Paycheck Cadences",
    detail:
      "Understand how regular and overtime hours translate into weekly (52/yr) and biweekly (26/yr) gross paycheck amounts.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-slate-100 bg-gradient-to-b from-[#F4F8FF] to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-20px_rgba(11,31,58,0.12)]">
          <div className="grid lg:grid-cols-12">
            {/* Left narrative panel */}
            <div className="flex flex-col justify-between bg-[#0B1F3A] p-8 text-white sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300 ring-1 ring-white/15">
                  About PayCalcify
                </span>
                <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                  Making Pay Math Effortless for U.S. Workers
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Understanding how your hours turn into gross income shouldn&apos;t
                  require guesswork or cluttered ad-heavy websites. PayCalcify
                  brings wage conversion, overtime estimation, and time-card
                  math together in one calm, dependable workspace.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Built around standard U.S. workplace schedules—40-hour weeks,
                  2,080 annual hours, and weekly or biweekly payroll cycles—every
                  tool is structured to help you plan ahead with confidence.
                </p>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-sm font-semibold tracking-wide text-sky-300">
                  Your Work. Your Pay. Simplified.
                </p>
              </div>
            </div>

            {/* Right structured pillars */}
            <div className="flex flex-col justify-center bg-white p-8 sm:p-10 lg:col-span-6 lg:p-12">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                What PayCalcify Covers
              </h3>
              <div className="mt-6 space-y-6">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-[#0B1F3A]">
                          {pillar.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
