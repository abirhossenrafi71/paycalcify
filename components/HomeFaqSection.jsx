import { HelpCircle } from "lucide-react";
import { HOME_FAQS } from "@/data/calculators";

export default function HomeFaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200/80">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Frequently Asked Questions
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Common Questions About Pay &amp; Work Hours
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Clear answers on how PayCalcify handles U.S. wage conversions,
            overtime multipliers, shift breaks, and gross paycheck estimates.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {HOME_FAQS.map((faq) => (
            <article
              key={faq.question}
              className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6"
            >
              <h3 className="text-base font-bold text-[#0B1F3A]">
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
  );
}
