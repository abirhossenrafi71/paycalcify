"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  ChevronDown,
  ChevronUp,
  DollarSign,
  ExternalLink,
  MapPin,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Tag,
  X,
} from "lucide-react";
import {
  DATE_POSTED_OPTIONS,
  JOBS_CATEGORIES,
  SORT_OPTIONS,
  formatEmploymentLabels,
  formatJobSalaryRange,
  formatPostedDate,
  formatUsdWhole,
} from "@/lib/jobsOptions";

const INITIAL_FILTERS = {
  what: "",
  where: "",
  fullTime: false,
  partTime: false,
  contract: false,
  permanent: false,
  salaryMin: "",
  salaryMax: "",
  maxDaysOld: "",
  category: "",
  sortBy: "relevance",
};

function buildApiQueryString(filters, page) {
  const params = new URLSearchParams();
  params.set("page", String(page));

  if (filters.what.trim()) params.set("what", filters.what.trim());
  if (filters.where.trim()) params.set("where", filters.where.trim());
  if (filters.fullTime) params.set("full_time", "1");
  if (filters.partTime) params.set("part_time", "1");
  if (filters.contract) params.set("contract", "1");
  if (filters.permanent) params.set("permanent", "1");
  if (filters.salaryMin.trim()) params.set("salary_min", filters.salaryMin.trim());
  if (filters.salaryMax.trim()) params.set("salary_max", filters.salaryMax.trim());
  if (filters.maxDaysOld) params.set("max_days_old", filters.maxDaysOld);
  if (filters.category) params.set("category", filters.category);
  if (filters.sortBy && filters.sortBy !== "relevance") {
    params.set("sort_by", filters.sortBy);
  }

  return params.toString();
}

function validateClientFilters(filters) {
  const minRaw = filters.salaryMin.trim();
  const maxRaw = filters.salaryMax.trim();

  if (minRaw) {
    const minVal = Number(minRaw);
    if (!Number.isFinite(minVal) || minVal < 0) {
      return "Minimum salary must be zero or a positive dollar amount.";
    }
  }

  if (maxRaw) {
    const maxVal = Number(maxRaw);
    if (!Number.isFinite(maxVal) || maxVal < 0) {
      return "Maximum salary must be zero or a positive dollar amount.";
    }
  }

  if (minRaw && maxRaw && Number(maxRaw) < Number(minRaw)) {
    return "Maximum salary must be greater than or equal to minimum salary.";
  }

  return null;
}

function readFiltersFromUrl() {
  if (typeof window === "undefined") {
    return { filters: INITIAL_FILTERS, page: 1 };
  }
  const sp = new URLSearchParams(window.location.search);
  const rawPage = Number(sp.get("page") || "1");
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  return {
    page,
    filters: {
      what: sp.get("what") || "",
      where: sp.get("where") || "",
      fullTime: sp.get("full_time") === "1" || sp.get("full_time") === "true",
      partTime: sp.get("part_time") === "1" || sp.get("part_time") === "true",
      contract: sp.get("contract") === "1" || sp.get("contract") === "true",
      permanent: sp.get("permanent") === "1" || sp.get("permanent") === "true",
      salaryMin: sp.get("salary_min") || "",
      salaryMax: sp.get("salary_max") || "",
      maxDaysOld: sp.get("max_days_old") || "",
      category: sp.get("category") || "",
      sortBy: sp.get("sort_by") === "date" ? "date" : "relevance",
    },
  };
}

const AVATAR_TONES = [
  "bg-blue-50 text-[#1D4ED8] ring-1 ring-blue-200/80",
  "bg-sky-50 text-sky-700 ring-1 ring-sky-200/80",
  "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/80",
  "bg-slate-100 text-[#0B1F3A] ring-1 ring-slate-200/90",
];

function getCompanyInitials(company) {
  if (!company || typeof company !== "string") return "";
  const words = company
    .trim()
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w));
  if (words.length === 0) return "";
  if (words.length === 1) {
    return words[0].replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase();
  }
  return (
    (words[0].replace(/[^A-Za-z0-9]/g, "")[0] || "") +
    (words[1].replace(/[^A-Za-z0-9]/g, "")[0] || "")
  ).toUpperCase();
}

function getAvatarTone(company) {
  if (!company || typeof company !== "string") return AVATAR_TONES[0];
  let hash = 0;
  for (let i = 0; i < company.length; i += 1) {
    hash = (hash * 31 + company.charCodeAt(i)) >>> 0;
  }
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

function CompanyAvatar({ company, logoUrl, size = "md" }) {
  const [imgFailed, setImgFailed] = useState(false);
  const validLogo =
    !imgFailed &&
    typeof logoUrl === "string" &&
    /^https?:\/\//i.test(logoUrl.trim())
      ? logoUrl.trim()
      : null;

  const sizeClass = size === "lg" ? "h-12 w-12 text-sm" : "h-10 w-10 text-xs";

  if (validLogo) {
    return (
      <div
        className={`flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white p-1 shadow-2xs`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={validLogo}
          alt={company ? `${company} logo` : "Company logo"}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const initials = getCompanyInitials(company);
  const toneClass = getAvatarTone(company);

  return (
    <div
      aria-hidden="true"
      className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-xl font-bold tracking-tight ${toneClass}`}
    >
      {initials || <Building2 className="h-4 w-4" />}
    </div>
  );
}

function JobCardSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col justify-between rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(16,43,76,0.12)] sm:p-6">
      <div>
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-200" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-3.5 w-32 rounded bg-slate-100" />
            <div className="h-3 w-24 rounded bg-slate-100" />
          </div>
        </div>
        <div className="mt-3.5 h-5 w-4/5 rounded-md bg-slate-200" />
        <div className="mt-3 h-7 w-40 rounded-xl bg-emerald-50" />
        <div className="mt-3.5 flex flex-wrap gap-2">
          <div className="h-6 w-20 rounded-full bg-slate-100" />
          <div className="h-6 w-24 rounded-full bg-slate-100" />
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-3.5 w-full rounded bg-slate-100" />
          <div className="h-3.5 w-11/12 rounded bg-slate-100" />
          <div className="h-3.5 w-4/5 rounded bg-slate-100" />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-slate-100 pt-4">
        <div className="h-9 w-28 rounded-xl bg-slate-200" />
        <div className="h-9 w-28 rounded-xl bg-slate-100" />
      </div>
    </div>
  );
}

export default function JobsSearchClient() {
  const [draftFilters, setDraftFilters] = useState(INITIAL_FILTERS);
  const [activeFilters, setActiveFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validationError, setValidationError] = useState(null);
  const [responseData, setResponseData] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  const abortControllerRef = useRef(null);
  const isFetchingRef = useRef(false);
  const lastRequestedKeyRef = useRef("");
  const resultsSectionRef = useRef(null);
  const closeModalButtonRef = useRef(null);

  const activeAdvancedCount = useMemo(() => {
    let count = 0;
    if (activeFilters.fullTime) count += 1;
    if (activeFilters.partTime) count += 1;
    if (activeFilters.contract) count += 1;
    if (activeFilters.permanent) count += 1;
    if (activeFilters.salaryMin.trim()) count += 1;
    if (activeFilters.salaryMax.trim()) count += 1;
    if (activeFilters.maxDaysOld) count += 1;
    if (activeFilters.category) count += 1;
    if (activeFilters.sortBy !== "relevance") count += 1;
    return count;
  }, [activeFilters]);

  const executeFetch = useCallback(
    async (nextFilters, nextPage, { force = false, syncUrl = true } = {}) => {
      const clientValidation = validateClientFilters(nextFilters);
      if (clientValidation) {
        setValidationError(clientValidation);
        return;
      }
      setValidationError(null);

      const queryString = buildApiQueryString(nextFilters, nextPage);
      if (!force && lastRequestedKeyRef.current === queryString && isFetchingRef.current) {
        return;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;
      lastRequestedKeyRef.current = queryString;
      isFetchingRef.current = true;

      if (syncUrl && typeof window !== "undefined") {
        const displayParams = new URLSearchParams(queryString);
        if (displayParams.get("page") === "1") displayParams.delete("page");
        const suffix = displayParams.toString();
        const nextUrl = suffix ? `/jobs?${suffix}` : "/jobs";
        window.history.replaceState(null, "", nextUrl);
      }

      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/jobs?${queryString}`, {
          method: "GET",
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        const json = await res.json().catch(() => null);

        if (!res.ok) {
          setResponseData(null);
          setError({
            message:
              json?.error ||
              "Unable to load job listings right now. Please try again.",
            code: json?.code || "REQUEST_FAILED",
          });
          return;
        }

        setResponseData(json);
      } catch (err) {
        if (err && err.name === "AbortError") {
          return;
        }
        setResponseData(null);
        setError({
          message:
            "A network error occurred while searching for jobs. Please check your connection and try again.",
          code: "NETWORK_ERROR",
        });
      } finally {
        if (abortControllerRef.current === controller) {
          isFetchingRef.current = false;
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    let active = true;
    const { filters: urlFilters, page: urlPage } = readFiltersFromUrl();

    Promise.resolve().then(() => {
      if (!active) return;
      setDraftFilters(urlFilters);
      setActiveFilters(urlFilters);
      setPage(urlPage);
      if (
        urlFilters.fullTime ||
        urlFilters.partTime ||
        urlFilters.contract ||
        urlFilters.permanent ||
        urlFilters.salaryMin ||
        urlFilters.salaryMax ||
        urlFilters.maxDaysOld ||
        urlFilters.category ||
        urlFilters.sortBy !== "relevance"
      ) {
        setFiltersOpen(true);
      }
      executeFetch(urlFilters, urlPage, { force: true, syncUrl: false });
    });

    return () => {
      active = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [executeFetch]);

  useEffect(() => {
    if (!selectedJob) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeModalButtonRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setSelectedJob(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedJob]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const validationMsg = validateClientFilters(draftFilters);
    if (validationMsg) {
      setValidationError(validationMsg);
      return;
    }
    setActiveFilters(draftFilters);
    setPage(1);
    executeFetch(draftFilters, 1, { force: true });
  }

  function handleToggleFilterAndApply(updater) {
    setDraftFilters((prev) => {
      const updated = typeof updater === "function" ? updater(prev) : updater;
      const validationMsg = validateClientFilters(updated);
      if (!validationMsg) {
        setActiveFilters(updated);
        setPage(1);
        executeFetch(updated, 1, { force: true });
      } else {
        setValidationError(validationMsg);
      }
      return updated;
    });
  }

  function handleClearSearch() {
    setValidationError(null);
    setDraftFilters(INITIAL_FILTERS);
    setActiveFilters(INITIAL_FILTERS);
    setPage(1);
    executeFetch(INITIAL_FILTERS, 1, { force: true });
  }

  function handlePageChange(nextPage) {
    if (loading || nextPage < 1) return;
    setPage(nextPage);
    executeFetch(activeFilters, nextPage, { force: true });
    resultsSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const hasAnySearchOrFilter =
    Boolean(draftFilters.what.trim()) ||
    Boolean(draftFilters.where.trim()) ||
    Boolean(draftFilters.fullTime) ||
    Boolean(draftFilters.partTime) ||
    Boolean(draftFilters.contract) ||
    Boolean(draftFilters.permanent) ||
    Boolean(draftFilters.salaryMin.trim()) ||
    Boolean(draftFilters.salaryMax.trim()) ||
    Boolean(draftFilters.maxDaysOld) ||
    Boolean(draftFilters.category) ||
    draftFilters.sortBy !== "relevance";

  const jobs = responseData?.jobs || [];
  const totalResults = responseData?.totalResults ?? 0;
  const totalPages = responseData?.totalPages ?? 0;
  const hasPrevPage = Boolean(responseData?.hasPrevPage);
  const hasNextPage = Boolean(responseData?.hasNextPage);
  const meanSalary = responseData?.meanSalary ?? null;

  return (
    <div className="space-y-8">
      {/* Search & Filter Card */}
      <section
        aria-label="Job search and filters"
        className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_18px_45px_-20px_rgba(16,43,76,0.12)] sm:p-7"
      >
        <form onSubmit={handleSearchSubmit} noValidate>
          <div className="grid gap-3.5 lg:grid-cols-[1fr_1fr_auto]">
            {/* Job Title / Keywords */}
            <div>
              <label
                htmlFor="jobs-what"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Job Title, Skills, or Company
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="jobs-what"
                  name="what"
                  type="text"
                  value={draftFilters.what}
                  onChange={(e) =>
                    setDraftFilters((prev) => ({ ...prev, what: e.target.value }))
                  }
                  placeholder="e.g. Registered Nurse, Warehouse, Software Engineer"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-[#0B1F3A] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-blue-500/15"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="jobs-where"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Location (United States)
              </label>
              <div className="relative">
                <MapPin
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="jobs-where"
                  name="where"
                  type="text"
                  value={draftFilters.where}
                  onChange={(e) =>
                    setDraftFilters((prev) => ({ ...prev, where: e.target.value }))
                  }
                  placeholder="City, state, or ZIP (e.g. Austin, TX)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-[#0B1F3A] placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-3 focus:ring-blue-500/15"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-end gap-2.5">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 lg:flex-none"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                {loading ? "Searching..." : "Search Jobs"}
              </button>

              {hasAnySearchOrFilter && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  disabled={loading}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B1F3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:opacity-60"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Filter Bar Toggle + Quick Sort */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              aria-controls="jobs-advanced-filters"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-blue-300 hover:bg-blue-50/60"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              Advanced Filters
              {activeAdvancedCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-[11px] font-bold text-white">
                  {activeAdvancedCount}
                </span>
              )}
              {filtersOpen ? (
                <ChevronUp className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
            </button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="jobs-sort-quick"
                className="text-xs font-semibold text-slate-500"
              >
                Sort by:
              </label>
              <select
                id="jobs-sort-quick"
                value={draftFilters.sortBy}
                onChange={(e) => {
                  const val = e.target.value;
                  handleToggleFilterAndApply((prev) => ({ ...prev, sortBy: val }));
                }}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Expandable Advanced Filters Panel */}
          {filtersOpen && (
            <div
              id="jobs-advanced-filters"
              className=" space-y-5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5"
            >
              {/* Employment Type Checkboxes */}
              <div>
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Employment Type
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { key: "fullTime", label: "Full-time" },
                    { key: "partTime", label: "Part-time" },
                    { key: "contract", label: "Contract" },
                    { key: "permanent", label: "Permanent" },
                  ].map((item) => {
                    const checked = Boolean(draftFilters[item.key]);
                    return (
                      <label
                        key={item.key}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          checked
                            ? "border-[#2563EB] bg-blue-50 text-[#1D4ED8]"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const isChecked = e.target.checked;
                            handleToggleFilterAndApply((prev) => ({
                              ...prev,
                              [item.key]: isChecked,
                            }));
                          }}
                          className="h-3.5 w-3.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                        />
                        {item.label}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Salary, Date Posted, Category */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="jobs-salary-min"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Minimum Annual Salary ($)
                  </label>
                  <div className="relative">
                    <DollarSign
                      className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="jobs-salary-min"
                      type="number"
                      min="0"
                      step="1000"
                      inputMode="numeric"
                      value={draftFilters.salaryMin}
                      onChange={(e) =>
                        setDraftFilters((prev) => ({
                          ...prev,
                          salaryMin: e.target.value,
                        }))
                      }
                      placeholder="e.g. 50000"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-8 pr-3 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="jobs-salary-max"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Maximum Annual Salary ($)
                  </label>
                  <div className="relative">
                    <DollarSign
                      className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="jobs-salary-max"
                      type="number"
                      min="0"
                      step="1000"
                      inputMode="numeric"
                      value={draftFilters.salaryMax}
                      onChange={(e) =>
                        setDraftFilters((prev) => ({
                          ...prev,
                          salaryMax: e.target.value,
                        }))
                      }
                      placeholder="e.g. 120000"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-8 pr-3 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="jobs-date-posted"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Date Posted
                  </label>
                  <select
                    id="jobs-date-posted"
                    value={draftFilters.maxDaysOld}
                    onChange={(e) => {
                      const val = e.target.value;
                      handleToggleFilterAndApply((prev) => ({
                        ...prev,
                        maxDaysOld: val,
                      }));
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                  >
                    {DATE_POSTED_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="jobs-category"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Job Category
                  </label>
                  <select
                    id="jobs-category"
                    value={draftFilters.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      handleToggleFilterAndApply((prev) => ({
                        ...prev,
                        category: val,
                      }));
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                  >
                    {JOBS_CATEGORIES.map((cat) => (
                      <option key={cat.tag} value={cat.tag}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200/70 pt-3">
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200/60 hover:text-[#0B1F3A]"
                >
                  Reset All Filters
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173660] disabled:opacity-60"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {validationError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}
        </form>
      </section>

      {/* Results Area */}
      <section ref={resultsSectionRef} aria-label="Job search results">
        {/* Status Bar & Attribution */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            {!loading && !error && responseData && (
              <p className="text-sm font-medium text-slate-600">
                {totalResults > 0 ? (
                  <>
                    Showing{" "}
                    <span className="font-bold text-[#0B1F3A]">
                      {(page - 1) * responseData.perPage + 1}–
                      {Math.min(
                        (page - 1) * responseData.perPage + jobs.length,
                        totalResults
                      )}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-[#0B1F3A]">
                      {totalResults.toLocaleString("en-US")}
                    </span>{" "}
                    U.S. job listings
                    {meanSalary ? (
                      <span className="ml-2 hidden text-xs text-slate-500 sm:inline">
                        • Avg. listed salary:{" "}
                        <strong className="text-[#0B1F3A]">
                          {formatUsdWhole(meanSalary)}/yr
                        </strong>
                      </span>
                    ) : null}
                  </>
                ) : (
                  "0 matching U.S. job listings found"
                )}
              </p>
            )}
            {loading && (
              <p className="text-sm font-medium text-slate-500">
                Searching live U.S. job listings...
              </p>
            )}
          </div>

          <a
            href="https://www.adzuna.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-[#2563EB]"
          >
            Jobs by <span className="font-bold text-[#0B1F3A]">Adzuna</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 min-[1600px]:grid-cols-4"
            aria-busy="true"
          >
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            role="alert"
            className="rounded-3xl border border-amber-200 bg-amber-50/70 p-8 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#0B1F3A]">
              Could Not Load Job Listings
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-700">
              {error.message}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => executeFetch(activeFilters, page, { force: true })}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173660]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Retry Search
              </button>
              {hasAnySearchOrFilter && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        )}

        {/* Empty Results State */}
        {!loading && !error && responseData && jobs.length === 0 && (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
              <Briefcase className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#0B1F3A]">
              No matching jobs found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              We couldn&apos;t find live U.S. openings matching those exact criteria.
              Try broadening your keywords, widening your location, or clearing
              filters.
            </p>
            {hasAnySearchOrFilter && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Reset Search & Filters
              </button>
            )}
          </div>
        )}

        {/* Job Cards Grid */}
        {!loading && !error && jobs.length > 0 && (
          <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 min-[1600px]:grid-cols-4">
              {jobs.map((job) => {
                const salaryLabel = formatJobSalaryRange(
                  job.salaryMin,
                  job.salaryMax,
                  job.salaryIsPredicted
                );
                const employmentLabels = formatEmploymentLabels(
                  job.contractTime,
                  job.contractType
                );
                const postedLabel = formatPostedDate(job.created);

                return (
                  <article
                    key={job.id}
                    className="group flex h-full flex-col justify-between rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-[0_10px_28px_-18px_rgba(16,43,76,0.16)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/90 hover:shadow-[0_20px_38px_-18px_rgba(37,99,235,0.22)] sm:p-6"
                  >
                    <div>
                      {/* Top Header: Company Logo/Avatar + Company & Location */}
                      <div className="flex items-start gap-3">
                        <CompanyAvatar
                          company={job.company}
                          logoUrl={job.companyLogo || job.logo}
                        />
                        <div className="min-w-0 flex-1">
                          {job.company ? (
                            <p className="flex items-center gap-1.5 truncate text-xs font-semibold text-slate-700">
                              <Building2
                                className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                                aria-hidden="true"
                              />
                              <span className="truncate">{job.company}</span>
                            </p>
                          ) : (
                            <p className="text-xs font-semibold text-slate-500">
                              Employer Listing
                            </p>
                          )}

                          {job.location && (
                            <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                              <MapPin
                                className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                              <span className="truncate">{job.location}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Prominent Job Title */}
                      <h2 className="mt-3.5 text-[1.0625rem] font-bold leading-snug text-[#0B1F3A] transition-colors group-hover:text-[#2563EB]">
                        <button
                          type="button"
                          onClick={() => setSelectedJob(job)}
                          className="line-clamp-2 cursor-pointer text-left focus:outline-none focus-visible:underline"
                        >
                          {job.title}
                        </button>
                      </h2>

                      {/* Subtle Green Salary Highlight */}
                      {salaryLabel && (
                        <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-xl border border-emerald-200/80 bg-emerald-50/85 px-3 py-1.5 text-xs font-bold text-emerald-800">
                          <DollarSign
                            className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span className="truncate">{salaryLabel}</span>
                        </div>
                      )}

                      {/* Badges: Employment type, Category, Posted Date */}
                      {(employmentLabels.length > 0 || job.category || postedLabel) && (
                        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                          {employmentLabels.map((label) => (
                            <span
                              key={label}
                              className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB] ring-1 ring-blue-200/70"
                            >
                              {label}
                            </span>
                          ))}
                          {job.category && (
                            <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                              <Tag
                                className="h-3 w-3 shrink-0 text-slate-500"
                                aria-hidden="true"
                              />
                              <span className="truncate">{job.category}</span>
                            </span>
                          )}
                          {postedLabel && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200/70">
                              <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                              {postedLabel}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Short Description */}
                      {job.description && (
                        <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                          {job.description}
                        </p>
                      )}
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedJob(job)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:flex-none"
                      >
                        View Job Details
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={job.redirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-blue-200/90 bg-blue-50/50 px-3 py-2 text-xs font-semibold text-[#2563EB] transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-[#1D4ED8] sm:flex-none"
                      >
                        Apply on Original Site
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination */}
            {(hasPrevPage || hasNextPage || totalPages > 1) && (
              <nav
                aria-label="Job results pagination"
                className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={!hasPrevPage || loading}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>

                <p className="text-sm font-semibold text-slate-600">
                  Page{" "}
                  <span className="font-bold text-[#0B1F3A]">{page}</span>
                  {totalPages > 0 ? (
                    <>
                      {" "}
                      of <span className="font-bold text-[#0B1F3A]">{totalPages}</span>
                    </>
                  ) : null}
                </p>

                <button
                  type="button"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={!hasNextPage || loading}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Next
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </section>

      {/* Job Details Modal */}
      {selectedJob && (
        <div
          className="fixed mt-15 inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-modal-title"
        >
          <div
            onClick={() => setSelectedJob(null)}
            className="fixed inset-0 bg-[#0B1F3A]/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-5">
              <div className="flex items-start gap-3.5">
                <CompanyAvatar
                  company={selectedJob.company}
                  logoUrl={selectedJob.companyLogo || selectedJob.logo}
                  size="lg"
                />
                <div>
                  {selectedJob.category && (
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      {selectedJob.category}
                    </p>
                  )}
                  <h2
                    id="job-modal-title"
                    className="mt-1 text-xl font-extrabold leading-snug text-[#0B1F3A] sm:text-2xl"
                  >
                    {selectedJob.title}
                  </h2>
                  {(selectedJob.company || selectedJob.location) && (
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600">
                      {selectedJob.company && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                          <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                          {selectedJob.company}
                        </span>
                      )}
                      {selectedJob.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                          {selectedJob.location}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <button
                ref={closeModalButtonRef}
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close job details"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1F3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Metadata Pills */}
              <div className="flex flex-wrap gap-2">
                {formatJobSalaryRange(
                  selectedJob.salaryMin,
                  selectedJob.salaryMax,
                  selectedJob.salaryIsPredicted
                ) && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200/80">
                    <DollarSign className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatJobSalaryRange(
                      selectedJob.salaryMin,
                      selectedJob.salaryMax,
                      selectedJob.salaryIsPredicted
                    )}
                  </span>
                )}

                {formatEmploymentLabels(
                  selectedJob.contractTime,
                  selectedJob.contractType
                ).map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200/70"
                  >
                    {label}
                  </span>
                ))}

                {formatPostedDate(selectedJob.created) && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    Posted {formatPostedDate(selectedJob.created)}
                  </span>
                )}
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Job Overview
                </h3>
                {selectedJob.description ? (
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {selectedJob.description}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-slate-500">
                    Full description is available on the original job listing.
                  </p>
                )}
              </div>

              {/* PayCalcify Calculator Cross-Promo */}
              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-2xs">
                    <Calculator className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="text-xs leading-relaxed text-slate-600">
                    <p className="font-semibold text-[#0B1F3A]">
                      Want to convert this offer into hourly, weekly, or biweekly pay?
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-3 font-semibold text-[#2563EB]">
                      <Link
                        href="/calculators/salary-to-hourly"
                        className="hover:underline"
                      >
                        Salary to Hourly Calculator →
                      </Link>
                      <Link
                        href="/calculators/hourly-to-salary"
                        className="hover:underline"
                      >
                        Hourly to Salary Calculator →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Listing sourced via Adzuna. Clicking &ldquo;Apply / View Original Job&rdquo;
                opens the employer or partner job board in a new tab—applications are
                not submitted through PayCalcify.
              </p>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4">
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Close
              </button>

              <a
                href={selectedJob.redirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
              >
                Apply / View Original Job
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
