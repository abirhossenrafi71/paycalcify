import Link from "next/link";
import {
  ChevronRight,
  ExternalLink,
  Mail,
  MessageCircle,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact PayCalcify | Get in Touch",
  description:
    "Get in touch with the PayCalcify team via email or Facebook for questions, feedback, or suggestions about our free U.S. work hours and pay calculators.",
  path: "/contact",
  keywords: [
    "PayCalcify contact",
    "PayCalcify support",
    "pay calculator help",
    "contact PayCalcify",
  ],
});

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-white to-[#F8FAFC] pb-20 pt-8 sm:pb-24 sm:pt-12">
          {/* Subtle background accent */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[400px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(37,99,235,0.10),transparent)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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
                  Contact Us
                </li>
              </ol>
            </nav>

            {/* Header */}
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/80">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                PayCalcify Support
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[2.75rem]">
                Get in Touch
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Have a question about one of our calculators, spotted something
                we can improve, or want to share feedback? Reach out directly by
                email or connect with us on Facebook—we&apos;re glad to hear
                from you.
              </p>
            </div>

            {/* Support Cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {/* Email Support Card */}
              <article className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-lg sm:p-8">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100/80 text-[#2563EB] ring-1 ring-blue-200/70 transition-colors duration-200 group-hover:from-[#0B1F3A] group-hover:to-[#2563EB] group-hover:text-white group-hover:ring-transparent">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h2 className="mt-6 text-xl font-bold tracking-tight text-[#0B1F3A]">
                    Email Support
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Send us your questions, calculator feedback, or feature
                    suggestions anytime using our dedicated support inbox.
                  </p>

                  <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/75 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Support Email
                    </p>
                    <p className="mt-1 break-all font-mono text-sm font-semibold text-[#0B1F3A]">
                      supportpaycalcify@gmail.com
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="mailto:supportpaycalcify@gmail.com"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2563EB] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email Us
                  </a>
                </div>
              </article>

              {/* Facebook Support Card */}
              <article className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-lg sm:p-8">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-cyan-100/80 text-[#2563EB] ring-1 ring-sky-200/80 transition-colors duration-200 group-hover:from-[#0B1F3A] group-hover:to-[#2563EB] group-hover:text-white group-hover:ring-transparent">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h2 className="mt-6 text-xl font-bold tracking-tight text-[#0B1F3A]">
                    Facebook Support
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Connect with PayCalcify on Facebook for quick messages,
                    updates, and general inquiries about our free tools.
                  </p>

                  <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/75 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Official Page
                    </p>
                    <p className="mt-1 break-all font-mono text-sm font-semibold text-[#0B1F3A]">
                      web.facebook.com/paycalcify
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="https://web.facebook.com/paycalcify"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#0B1F3A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    Visit Facebook Page
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
