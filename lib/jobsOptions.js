export const JOBS_CATEGORIES = [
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

const usdWholeFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatUsdWhole(amount) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) return null;
  return usdWholeFormatter.format(amount);
}

export function formatJobSalaryRange(salaryMin, salaryMax, isPredicted = false) {
  const hasMin = typeof salaryMin === "number" && Number.isFinite(salaryMin);
  const hasMax = typeof salaryMax === "number" && Number.isFinite(salaryMax);
  if (!hasMin && !hasMax) return null;

  let rangeText = "";
  if (hasMin && hasMax) {
    if (Math.round(salaryMin) === Math.round(salaryMax)) {
      rangeText = `${usdWholeFormatter.format(salaryMin)} / yr`;
    } else {
      rangeText = `${usdWholeFormatter.format(salaryMin)} - ${usdWholeFormatter.format(salaryMax)} / yr`;
    }
  } else if (hasMin) {
    rangeText = `From ${usdWholeFormatter.format(salaryMin)} / yr`;
  } else {
    rangeText = `Up to ${usdWholeFormatter.format(salaryMax)} / yr`;
  }

  return isPredicted ? `${rangeText} (Estimated)` : rangeText;
}

export function formatEmploymentLabels(contractTime, contractType) {
  const labels = [];
  if (contractTime === "full_time") labels.push("Full-time");
  else if (contractTime === "part_time") labels.push("Part-time");

  if (contractType === "permanent") labels.push("Permanent");
  else if (contractType === "contract") labels.push("Contract");

  return labels;
}

export function formatPostedDate(isoDate) {
  if (!isoDate || typeof isoDate !== "string") return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
