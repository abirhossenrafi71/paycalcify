import { ShieldCheck, Smartphone, Sparkles, Zap } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/calculators";

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
  Smartphone,
  Zap,
};

export default function WhyChooseSection() {
  return (
    <section
      id="why-paycalcify"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200/80">
              Why Choose PayCalcify
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Designed for Precision, Speed, and Everyday Work Decisions
            </h2>
          </div>
          <p className="max-w-md text-base text-slate-600">
            Whether you are reviewing a job offer, checking weekly shift totals,
            or budgeting around a biweekly paycheck, clarity matters.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || ShieldCheck;

            return (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50 p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-bold text-[#0B1F3A]">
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
