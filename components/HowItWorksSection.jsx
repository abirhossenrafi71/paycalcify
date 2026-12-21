import { SlidersHorizontal, Calculator, CopyCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Calculator,
    title: "Choose a Pay or Time Tool",
    description:
      "Select from seven specialized U.S. calculators—whether you are converting an hourly offer, checking overtime, or totaling daily shifts.",
  },
  {
    step: "02",
    icon: SlidersHorizontal,
    title: "Enter Your Hours & Pay Rate",
    description:
      "Type your hourly wage, annual salary, clock-in/out times, unpaid breaks, or schedule presets with instant browser-side validation.",
  },
  {
    step: "03",
    icon: CopyCheck,
    title: "Review & Copy Your Breakdown",
    description:
      "Inspect clear step-by-step gross pay formulas and copy a formatted summary to your clipboard in one click.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200/80">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
            From Work Hours to Clear Pay Estimates in Seconds
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed for U.S. hourly workers, salaried employees, freelancers,
            and job seekers who want fast answers without spreadsheets.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] ring-1 ring-blue-100">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-300">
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
  );
}
