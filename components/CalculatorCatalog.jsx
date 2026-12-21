"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  Clock,
  DollarSign,
  Landmark,
  Search,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import {
  CALCULATOR_CATEGORIES,
  CALCULATOR_TOOLS,
} from "@/data/calculators";

const ICON_MAP = {
  DollarSign,
  Briefcase,
  TrendingUp,
  Clock,
  CalendarClock,
  Wallet,
  Landmark,
};

export default function CalculatorCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categoryCounts = useMemo(() => {
    return {
      all: CALCULATOR_TOOLS.length,
      Pay: CALCULATOR_TOOLS.filter((tool) => tool.category === "Pay").length,
      Time: CALCULATOR_TOOLS.filter((tool) => tool.category === "Time").length,
    };
  }, []);

  const activeCategoryMeta = useMemo(
    () =>
      CALCULATOR_CATEGORIES.find((cat) => cat.id === activeCategory) ||
      CALCULATOR_CATEGORIES[0],
    [activeCategory]
  );

  const filteredTools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return CALCULATOR_TOOLS.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        tool.title.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query) ||
        tool.formulaHint.toLowerCase().includes(query) ||
        tool.keywords.some((keyword) => keyword.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, activeCategory]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
  };

  return (
    <section
      id="calculators"
      className="scroll-mt-20 border-t border-slate-100 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 ring-1 ring-blue-200/80">
            Free Calculator Suite
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
            U.S. Pay &amp; Work Hours Calculators
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Compare job offers, calculate overtime, log daily time cards, and
            estimate weekly or biweekly paychecks. Search or filter by category
            below.
          </p>
        </div>

        {/* Search and category controls */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          {/* Search input */}
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search calculators (e.g., overtime, biweekly, hours)..."
              aria-label="Search calculators"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm text-[#0B1F3A] placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Category filter pills */}
          <div
            role="group"
            aria-label="Filter calculators by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CALCULATOR_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count = categoryCounts[category.id];

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${
                    isActive
                      ? "bg-[#0B1F3A] text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60 hover:text-[#0B1F3A]"
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                      isActive
                        ? "bg-white/15 text-sky-200"
                        : "bg-white text-slate-500 ring-1 ring-slate-200/70"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category description & result summary bar */}
        <div className="mt-5 flex flex-col justify-between gap-2 text-sm text-slate-600 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-slate-600">
            {activeCategoryMeta.description}
          </p>
          <div className="flex shrink-0 items-center gap-4 text-slate-500">
            <p>
              Showing{" "}
              <span className="font-semibold text-[#0B1F3A] tabular-nums">
                {filteredTools.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#0B1F3A] tabular-nums">
                {CALCULATOR_TOOLS.length}
              </span>{" "}
              calculators
            </p>
            {(searchQuery || activeCategory !== "all") && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-semibold text-blue-700 transition-colors hover:text-blue-900"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Calculator cards grid or empty state */}
        {filteredTools.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const IconComponent = ICON_MAP[tool.icon] || DollarSign;
              const isPay = tool.category === "Pay";
              const isLive = Boolean(tool.href);

              const cardContent = (
                <>
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100/70 text-blue-700 ring-1 ring-blue-200/70 transition-colors duration-200 group-hover:from-[#0B1F3A] group-hover:to-blue-700 group-hover:text-white group-hover:ring-transparent">
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                          isPay
                            ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200/70"
                            : "bg-sky-50 text-sky-800 ring-1 ring-sky-200/80"
                        }`}
                      >
                        {tool.category}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0B1F3A] transition-colors group-hover:text-blue-700">
                      {tool.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate font-mono text-xs text-slate-500">
                        {tool.formulaHint}
                      </span>
                      {isLive ? (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#2563EB]/10 px-3.5 py-2 text-xs font-semibold text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                          Open Tool
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-sky-500"
                            aria-hidden="true"
                          />
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </>
              );

              if (isLive) {
                return (
                  <Link
                    key={tool.id}
                    id={tool.id}
                    href={tool.href}
                    className="group flex scroll-mt-24 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-lg hover:shadow-blue-950/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <article
                  key={tool.id}
                  id={tool.id}
                  className="group flex scroll-mt-24 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-lg hover:shadow-blue-950/5"
                >
                  {cardContent}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">
              No matching calculators found
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
              Try searching for terms like &ldquo;salary&rdquo;, &ldquo;overtime&rdquo;,
              &ldquo;biweekly&rdquo;, or &ldquo;time card&rdquo;, or reset your
              category filter.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Show All 7 Calculators
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
