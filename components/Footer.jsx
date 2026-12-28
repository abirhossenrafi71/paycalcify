import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { CALCULATOR_TOOLS } from "@/data/calculators";

export default function Footer() {
  const payTools = CALCULATOR_TOOLS.filter((tool) => tool.category === "Pay");
  const timeTools = CALCULATOR_TOOLS.filter((tool) => tool.category === "Time");

  return (
    <footer className="border-t border-slate-200 bg-[#0B1F3A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              aria-label="PayCalcify home"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 text-sm font-semibold text-sky-300">
              Your Work. Your Pay. Simplified.
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-400">
              A clean, free online wage and time calculator platform built to
              help U.S. workers translate hours into clear gross pay estimates.
            </p>
          </div>

          {/* Pay Calculators */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Pay Calculators
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {payTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={tool.href || `/#${tool.id}`}
                    className="text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Time Calculators */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Time Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {timeTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={tool.href || `/#${tool.id}`}
                    className="text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Navigation */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#preview"
                  className="text-slate-400 transition-colors hover:text-sky-300"
                >
                  Salary Preview
                </Link>
              </li>
              <li>
                <Link
                  href="/#calculators"
                  className="text-slate-400 transition-colors hover:text-sky-300"
                >
                  All Calculators
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-paycalcify"
                  className="text-slate-400 transition-colors hover:text-sky-300"
                >
                  Why PayCalcify
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-slate-400 transition-colors hover:text-sky-300"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs"
                  className="text-slate-400 transition-colors hover:text-sky-300"
                >
                  USA Jobs Search
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 transition-colors hover:text-sky-300"
                >
                  About PayCalcify
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 transition-colors hover:text-sky-300"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom legal / planning note */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; 2026 PayCalcify. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            Figures shown are gross pre-tax planning estimates based on U.S.
            standard payroll schedules and do not constitute tax, legal, or
            payroll advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
