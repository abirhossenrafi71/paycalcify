export const ADZUNA_API_BASE_URL = "https://api.adzuna.com/v1/api";
export const ADZUNA_COUNTRY = "us";
export const JOBS_PER_PAGE = 15;
export const MAX_JOBS_PAGE = 100;
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 100;
const FETCH_TIMEOUT_MS = 10000;

export const ADZUNA_US_CATEGORIES = [
  { tag: "", label: "All Categories" },
  { tag: "it-jobs", label: "IT & Technology" },
  { tag: "engineering-jobs", label: "Engineering" },
  { tag: "healthcare-nursing-jobs", label: "Healthcare & Nursing" },
  { tag: "accounting-finance-jobs", label: "Accounting & Finance" },
  { tag: "sales-jobs", label: "Sales" },
  { tag: "customer-services-jobs", label: "Customer Service" },
  { tag: "admin-jobs", label: "Admin & Office" },
  { tag: "logistics-warehouse-jobs", label: "Logistics & Warehouse" },
  { tag: "manufacturing-jobs", label: "Manufacturing" },
  { tag: "trade-construction-jobs", label: "Trades & Construction" },
  { tag: "hospitality-catering-jobs", label: "Hospitality & Food Service" },
  { tag: "retail-jobs", label: "Retail" },
  { tag: "teaching-jobs", label: "Education & Teaching" },
  { tag: "hr-jobs", label: "Human Resources" },
  { tag: "pr-advertising-marketing-jobs", label: "Marketing & PR" },
  { tag: "legal-jobs", label: "Legal" },
];

export const DATE_POSTED_OPTIONS = [
  { value: "", label: "Any time" },
  { value: "1", label: "Last 24 hours" },
  { value: "3", label: "Last 3 days" },
  { value: "7", label: "Last 7 days" },
  { value: "14", label: "Last 14 days" },
  { value: "30", label: "Last 30 days" },
];

export const SORT_OPTIONS = [
  { value: "relevance", label: "Most Relevant" },
  { value: "date", label: "Newest First" },
];

const responseCache = new Map();

function parseBooleanFlag(value) {
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes";
}

function parseOptionalNonNegativeNumber(raw, fieldLabel) {
  if (raw === undefined || raw === null || String(raw).trim() === "") {
    return { value: null, error: null };
  }
  const num = Number(String(raw).trim());
  if (!Number.isFinite(num) || num < 0 || num > 10000000) {
    return {
      value: null,
      error: `${fieldLabel} must be a valid non-negative dollar amount.`,
    };
  }
  return { value: Math.round(num), error: null };
}

/**
 * Validate and normalize incoming search/filter query parameters.
 */
export function validateJobsSearchParams(input = {}) {
  const get = (key) =>
    typeof input.get === "function" ? input.get(key) : input[key];

  const what = String(get("what") ?? "")
    .trim()
    .slice(0, 120);
  const where = String(get("where") ?? "")
    .trim()
    .slice(0, 100);

  const rawPage = get("page");
  let page = 1;
  if (rawPage !== undefined && rawPage !== null && String(rawPage).trim() !== "") {
    const parsedPage = Number(String(rawPage).trim());
    if (!Number.isInteger(parsedPage) || parsedPage < 1 || parsedPage > MAX_JOBS_PAGE) {
      return {
        valid: false,
        error: `Page must be a whole number between 1 and ${MAX_JOBS_PAGE}.`,
      };
    }
    page = parsedPage;
  }

  const fullTime = parseBooleanFlag(get("full_time") ?? get("fullTime"));
  const partTime = parseBooleanFlag(get("part_time") ?? get("partTime"));
  const contract = parseBooleanFlag(get("contract"));
  const permanent = parseBooleanFlag(get("permanent"));

  const minResult = parseOptionalNonNegativeNumber(
    get("salary_min") ?? get("salaryMin"),
    "Minimum salary"
  );
  if (minResult.error) {
    return { valid: false, error: minResult.error };
  }

  const maxResult = parseOptionalNonNegativeNumber(
    get("salary_max") ?? get("salaryMax"),
    "Maximum salary"
  );
  if (maxResult.error) {
    return { valid: false, error: maxResult.error };
  }

  if (
    minResult.value !== null &&
    maxResult.value !== null &&
    maxResult.value < minResult.value
  ) {
    return {
      valid: false,
      error: "Maximum salary must be greater than or equal to minimum salary.",
    };
  }

  const rawMaxDaysOld = get("max_days_old") ?? get("maxDaysOld");
  let maxDaysOld = null;
  if (
    rawMaxDaysOld !== undefined &&
    rawMaxDaysOld !== null &&
    String(rawMaxDaysOld).trim() !== ""
  ) {
    const parsedDays = Number(String(rawMaxDaysOld).trim());
    if (!Number.isInteger(parsedDays) || parsedDays < 1 || parsedDays > 90) {
      return {
        valid: false,
        error: "Date posted filter must be between 1 and 90 days.",
      };
    }
    maxDaysOld = parsedDays;
  }

  const rawCategory = String(get("category") ?? "").trim();
  let category = "";
  if (rawCategory) {
    if (!/^[a-z0-9-]{2,64}$/i.test(rawCategory)) {
      return {
        valid: false,
        error: "Invalid job category parameter.",
      };
    }
    category = rawCategory.toLowerCase();
  }

  const rawSort = String(get("sort_by") ?? get("sortBy") ?? "relevance")
    .trim()
    .toLowerCase();
  let sortBy = "relevance";
  if (rawSort === "newest" || rawSort === "date") {
    sortBy = "date";
  } else if (rawSort === "relevance" || rawSort === "") {
    sortBy = "relevance";
  } else {
    return {
      valid: false,
      error: 'Sort order must be "relevance" or "date".',
    };
  }

  return {
    valid: true,
    params: {
      page,
      what,
      where,
      fullTime,
      partTime,
      contract,
      permanent,
      salaryMin: minResult.value,
      salaryMax: maxResult.value,
      maxDaysOld,
      category,
      sortBy,
    },
  };
}

/**
 * Strip HTML tags and decode common entities returned in Adzuna snippets.
 */
export function sanitizeAdzunaText(text) {
  if (typeof text !== "string" || !text.trim()) return null;
  return text
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeExternalUrl(url) {
  if (typeof url !== "string" || !url.trim()) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Normalize a raw Adzuna job item without fabricating missing fields.
 */
export function normalizeAdzunaJob(raw) {
  if (!raw || typeof raw !== "object") return null;

  const title = sanitizeAdzunaText(raw.title);
  const redirectUrl = sanitizeExternalUrl(raw.redirect_url);
  if (!title || !redirectUrl) return null;

  const salaryMin =
    typeof raw.salary_min === "number" && Number.isFinite(raw.salary_min)
      ? raw.salary_min
      : null;
  const salaryMax =
    typeof raw.salary_max === "number" && Number.isFinite(raw.salary_max)
      ? raw.salary_max
      : null;

  return {
    id: raw.id !== undefined && raw.id !== null ? String(raw.id) : redirectUrl,
    title,
    company: sanitizeAdzunaText(raw.company?.display_name),
    location: sanitizeAdzunaText(raw.location?.display_name),
    salaryMin,
    salaryMax,
    salaryIsPredicted:
      raw.salary_is_predicted === "1" ||
      raw.salary_is_predicted === 1 ||
      raw.salary_is_predicted === true,
    contractTime: raw.contract_time || null,
    contractType: raw.contract_type || null,
    category: sanitizeAdzunaText(raw.category?.label),
    created: typeof raw.created === "string" && raw.created ? raw.created : null,
    description: sanitizeAdzunaText(raw.description),
    redirectUrl,
  };
}

/**
 * Build the Adzuna US Search API URL (including credentials server-side only).
 */
export function buildAdzunaSearchUrl(params, credentials) {
  const url = new URL(
    `${ADZUNA_API_BASE_URL}/jobs/${ADZUNA_COUNTRY}/search/${params.page}`
  );

  url.searchParams.set("app_id", credentials.appId);
  url.searchParams.set("app_key", credentials.appKey);
  url.searchParams.set("results_per_page", String(JOBS_PER_PAGE));
  url.searchParams.set("content-type", "application/json");

  if (params.what) url.searchParams.set("what", params.what);
  if (params.where) url.searchParams.set("where", params.where);
  if (params.fullTime) url.searchParams.set("full_time", "1");
  if (params.partTime) url.searchParams.set("part_time", "1");
  if (params.contract) url.searchParams.set("contract", "1");
  if (params.permanent) url.searchParams.set("permanent", "1");
  if (params.salaryMin !== null) {
    url.searchParams.set("salary_min", String(params.salaryMin));
  }
  if (params.salaryMax !== null) {
    url.searchParams.set("salary_max", String(params.salaryMax));
  }
  if (params.maxDaysOld !== null) {
    url.searchParams.set("max_days_old", String(params.maxDaysOld));
  }
  if (params.category) url.searchParams.set("category", params.category);
  if (params.sortBy) url.searchParams.set("sort_by", params.sortBy);

  return url.toString();
}

function getCacheKey(params) {
  return JSON.stringify(params);
}

export function clearJobsCache() {
  responseCache.clear();
}

/**
 * Query Adzuna US jobs with server-side TTL caching and graceful error handling.
 */
export async function searchAdzunaJobs(
  params,
  {
    appId = process.env.ADZUNA_APP_ID,
    appKey = process.env.ADZUNA_APP_KEY,
    fetchImpl = fetch,
    now = () => Date.now(),
    skipCache = false,
  } = {}
) {
  const cleanAppId = typeof appId === "string" ? appId.trim() : "";
  const cleanAppKey = typeof appKey === "string" ? appKey.trim() : "";

  if (!cleanAppId || !cleanAppKey) {
    return {
      ok: false,
      status: 503,
      code: "MISSING_CREDENTIALS",
      error:
        "Job search is not configured yet. Set ADZUNA_APP_ID and ADZUNA_APP_KEY in your server environment.",
    };
  }

  const cacheKey = getCacheKey(params);
  const currentTime = now();

  if (!skipCache) {
    const cached = responseCache.get(cacheKey);
    if (cached && cached.expiresAt > currentTime) {
      return {
        ...cached.payload,
        cached: true,
      };
    }
    if (cached) {
      responseCache.delete(cacheKey);
    }
  }

  const targetUrl = buildAdzunaSearchUrl(params, {
    appId: cleanAppId,
    appKey: cleanAppKey,
  });

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const upstream = await fetchImpl(targetUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: controller.signal,
      cache: "no-store",
    });

    if (upstream.status === 429) {
      return {
        ok: false,
        status: 429,
        code: "RATE_LIMITED",
        error:
          "Too many job search requests were sent to our job provider. Please wait a moment and try again.",
      };
    }

    if (upstream.status === 401 || upstream.status === 403) {
      return {
        ok: false,
        status: 502,
        code: "UPSTREAM_AUTH_ERROR",
        error:
          "Unable to authenticate with the job listings provider. Please verify server API credentials.",
      };
    }

    if (!upstream.ok) {
      return {
        ok: false,
        status: 502,
        code: "UPSTREAM_ERROR",
        error: `Job listings provider returned an unexpected error (HTTP ${upstream.status}).`,
      };
    }

    const data = await upstream.json();
    const rawResults = Array.isArray(data?.results) ? data.results : [];
    const jobs = rawResults.map(normalizeAdzunaJob).filter(Boolean);
    const totalResults =
      typeof data?.count === "number" && Number.isFinite(data.count)
        ? Math.max(0, data.count)
        : jobs.length;

    const totalPages =
      totalResults > 0
        ? Math.min(MAX_JOBS_PAGE, Math.ceil(totalResults / JOBS_PER_PAGE))
        : 0;

    const payload = {
      ok: true,
      status: 200,
      jobs,
      totalResults,
      page: params.page,
      perPage: JOBS_PER_PAGE,
      totalPages,
      hasNextPage: params.page < totalPages && jobs.length > 0,
      hasPrevPage: params.page > 1,
      meanSalary:
        typeof data?.mean === "number" && Number.isFinite(data.mean)
          ? Math.round(data.mean)
          : null,
      cached: false,
    };

    if (!skipCache) {
      if (responseCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = responseCache.keys().next().value;
        if (oldestKey !== undefined) responseCache.delete(oldestKey);
      }
      responseCache.set(cacheKey, {
        expiresAt: currentTime + CACHE_TTL_MS,
        payload,
      });
    }

    return payload;
  } catch (err) {
    if (err && err.name === "AbortError") {
      return {
        ok: false,
        status: 504,
        code: "UPSTREAM_TIMEOUT",
        error:
          "The job search request timed out while contacting the provider. Please try again.",
      };
    }
    return {
      ok: false,
      status: 502,
      code: "UPSTREAM_NETWORK_ERROR",
      error:
        "Unable to connect to the job listings provider right now. Please try again shortly.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
