import Link from "next/link";
import { Briefcase, Calculator, ChevronRight } from "lucide-react";
import Footer from "@/components/Footer";
import JobsSearchClient from "@/components/JobsSearchClient";
import Navbar from "@/components/Navbar";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "USA Jobs Search | Find Your Next Opportunity - PayCalcify",
  description:
    "Search USA job opportunities by title, location, company, salary, and employment type with PayCalcify Jobs.",
  path: "/jobs",
  keywords: [
    "USA jobs search",
    "United States jobs",
    "job search by salary",
    "hourly and salaried jobs",
    "PayCalcify jobs",
  ],
});

export default function JobsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-white to-[#F8FAFC] pb-16 pt-8 sm:pb-20 sm:pt-12">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(37,99,235,0.10),transparent)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 min-[1600px]:max-w-[1560px]">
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
                <li aria-current="page" className="font-semibold text-[#0B1F3A]">
                  Jobs
                </li>
              </ol>
            </nav>

            {/* Header */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                U.S. Career Opportunities
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]">
                Find Your Next Opportunity
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Explore job opportunities across the United States and discover
                your next career move.
              </p>
            </div>

            {/* Interactive Search & Results */}
            <div className="mt-9">
              <JobsSearchClient />
            </div>

            {/* Related Pay Calculators Strip */}
            <div className="mt-12 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] ring-1 ring-blue-200/70">
                    <Calculator className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#0B1F3A]">
                      Compare Pay Offers Before You Apply
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Convert listed annual salaries to hourly rates or project weekly
                      and biweekly gross earnings with PayCalcify&apos;s free U.S.
                      calculators.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/calculators/salary-to-hourly"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-[#2563EB]"
                  >
                    Salary to Hourly
                  </Link>
                  <Link
                    href="/calculators/hourly-to-salary"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-[#2563EB]"
                  >
                    Hourly to Salary
                  </Link>
                  <Link
                    href="/calculators/overtime-pay"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-[#2563EB]"
                  >
                    Overtime Pay
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
