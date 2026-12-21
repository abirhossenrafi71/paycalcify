import {
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
} from "./formatters.js";

export { formatHours, formatUSD, sanitizePositiveDecimalInput };

export const WEEK_DAYS = [
  { key: "monday", label: "Monday", shortLabel: "Mon", isWeekend: false },
  { key: "tuesday", label: "Tuesday", shortLabel: "Tue", isWeekend: false },
  { key: "wednesday", label: "Wednesday", shortLabel: "Wed", isWeekend: false },
  { key: "thursday", label: "Thursday", shortLabel: "Thu", isWeekend: false },
  { key: "friday", label: "Friday", shortLabel: "Fri", isWeekend: false },
  { key: "saturday", label: "Saturday", shortLabel: "Sat", isWeekend: true },
  { key: "sunday", label: "Sunday", shortLabel: "Sun", isWeekend: true },
];

export const DEFAULT_WEEKLY_PAY_INPUTS = {
  hourlyRate: "25",
  dailyHours: {
    monday: "8",
    tuesday: "8",
    wednesday: "8",
    thursday: "8",
    friday: "8",
    saturday: "0",
    sunday: "0",
  },
  regularHoursThreshold: "40",
  overtimeMultiplier: "1.5",
  enableWeekendPremium: true,
  weekendMultiplier: "1.25",
};

export const OVERTIME_MULTIPLIER_OPTIONS = [
  { label: "1.5x", value: "1.5" },
  { label: "2.0x", value: "2.0" },
];

export const WEEKEND_MULTIPLIER_OPTIONS = [
  { label: "1.25x", value: "1.25" },
  { label: "1.5x", value: "1.5" },
  { label: "2.0x", value: "2.0" },
];

export const WEEKLY_PAY_PRESETS = [
  {
    label: "Standard 40h",
    detail: "Mon–Fri 8h/day (40h)",
    dailyHours: {
      monday: "8",
      tuesday: "8",
      wednesday: "8",
      thursday: "8",
      friday: "8",
      saturday: "0",
      sunday: "0",
    },
  },
  {
    label: "Part-Time 24h",
    detail: "Mon/Wed/Fri 8h/day (24h)",
    dailyHours: {
      monday: "8",
      tuesday: "0",
      wednesday: "8",
      thursday: "0",
      friday: "8",
      saturday: "0",
      sunday: "0",
    },
  },
  {
    label: "Overtime 45h",
    detail: "Mon–Fri 9h/day (45h)",
    dailyHours: {
      monday: "9",
      tuesday: "9",
      wednesday: "9",
      thursday: "9",
      friday: "9",
      saturday: "0",
      sunday: "0",
    },
  },
  {
    label: "Weekend Shift 40h",
    detail: "Tue–Sat 8h/day (40h)",
    dailyHours: {
      monday: "0",
      tuesday: "8",
      wednesday: "8",
      thursday: "8",
      friday: "8",
      saturday: "8",
      sunday: "0",
    },
  },
];

export function validateWeeklyPayInputs(inputs) {
  const errors = {};
  const dailyErrors = {};

  const rateRaw = String(inputs.hourlyRate ?? "").trim();
  const thresholdRaw = String(inputs.regularHoursThreshold ?? "").trim();
  const otMultiplierRaw = String(inputs.overtimeMultiplier ?? "").trim();
  const weekendMultiplierRaw = String(inputs.weekendMultiplier ?? "").trim();
  const enableWeekendPremium = Boolean(inputs.enableWeekendPremium);

  const hourlyRate = Number(rateRaw);
  const regularHoursThreshold = Number(thresholdRaw);
  const overtimeMultiplier = Number(otMultiplierRaw);
  const weekendMultiplier = Number(weekendMultiplierRaw);

  if (!rateRaw) {
    errors.hourlyRate = "Please enter an hourly pay rate.";
  } else if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
    errors.hourlyRate = "Hourly pay rate must be greater than $0.00.";
  }

  if (!thresholdRaw) {
    errors.regularHoursThreshold = "Please enter a weekly regular hours threshold.";
  } else if (
    !Number.isFinite(regularHoursThreshold) ||
    regularHoursThreshold <= 0
  ) {
    errors.regularHoursThreshold =
      "Regular hours threshold must be greater than 0.";
  } else if (regularHoursThreshold > 168) {
    errors.regularHoursThreshold =
      "Regular hours threshold cannot exceed 168 hours.";
  }

  if (!otMultiplierRaw) {
    errors.overtimeMultiplier = "Please enter an overtime multiplier.";
  } else if (!Number.isFinite(overtimeMultiplier) || overtimeMultiplier <= 0) {
    errors.overtimeMultiplier = "Overtime multiplier must be greater than 0.";
  }

  if (enableWeekendPremium) {
    if (!weekendMultiplierRaw) {
      errors.weekendMultiplier = "Please enter a weekend multiplier.";
    } else if (!Number.isFinite(weekendMultiplier) || weekendMultiplier < 1) {
      errors.weekendMultiplier =
        "Weekend multiplier must be at least 1.0x (1.0x = no extra premium).";
    }
  }

  const parsedDailyHours = {};
  let totalWeeklyHours = 0;

  for (const day of WEEK_DAYS) {
    const raw = String(inputs.dailyHours?.[day.key] ?? "").trim();
    const val = raw === "" ? 0 : Number(raw);

    if (raw !== "" && (!Number.isFinite(val) || val < 0)) {
      dailyErrors[day.key] = `${day.label} hours cannot be negative.`;
      parsedDailyHours[day.key] = 0;
    } else if (val > 24) {
      dailyErrors[day.key] = `${day.label} hours cannot exceed 24 hours.`;
      parsedDailyHours[day.key] = val;
    } else {
      parsedDailyHours[day.key] = val;
      totalWeeklyHours += val;
    }
  }

  if (totalWeeklyHours > 168) {
    errors.weeklyHours = "Total weekly hours cannot exceed 168 hours.";
  }

  const isValid =
    Object.keys(errors).length === 0 && Object.keys(dailyErrors).length === 0;

  return {
    isValid,
    errors,
    dailyErrors,
    parsed: {
      hourlyRate,
      dailyHours: parsedDailyHours,
      totalWeeklyHours,
      regularHoursThreshold,
      overtimeMultiplier,
      enableWeekendPremium,
      weekendMultiplier: enableWeekendPremium ? weekendMultiplier : 1,
    },
  };
}

/**
 * Calculates weekly gross earnings with explicit non-stacking rules:
 * - Walks Monday -> Sunday chronologically.
 * - Hours up to regularHoursThreshold are Regular Hours earning 1.0x hourlyRate.
 * - Hours above regularHoursThreshold are Overtime Hours earning overtimeMultiplier x hourlyRate.
 * - When Weekend Premium is enabled (> 1.0x), Regular Hours worked on Saturday/Sunday
 *   earn the additional differential (weekendMultiplier - 1.0) x hourlyRate as Weekend Premium.
 * - Overtime hours on weekends earn the Overtime Multiplier without stacking Weekend Premium
 *   on top, preventing double-counting.
 */
export function calculateWeeklyPay(parsed) {
  const {
    hourlyRate,
    dailyHours,
    regularHoursThreshold,
    overtimeMultiplier,
    enableWeekendPremium,
    weekendMultiplier,
  } = parsed;

  const weekendDifferentialRate =
    enableWeekendPremium && weekendMultiplier > 1
      ? hourlyRate * (weekendMultiplier - 1)
      : 0;
  const overtimeHourlyRate = hourlyRate * overtimeMultiplier;

  let cumulativeHours = 0;
  let totalWeeklyHours = 0;
  let regularHours = 0;
  let overtimeHours = 0;
  let regularPay = 0;
  let overtimePay = 0;
  let weekendPremium = 0;
  let regularWeekendHours = 0;
  let overtimeWeekendHours = 0;

  const dailyBreakdown = WEEK_DAYS.map((day) => {
    const hours = dailyHours[day.key] ?? 0;
    const remainingRegularCapacity = Math.max(
      regularHoursThreshold - cumulativeHours,
      0
    );
    const dayRegularHours = Math.min(hours, remainingRegularCapacity);
    const dayOvertimeHours = Math.max(hours - dayRegularHours, 0);

    const dayRegularPay = dayRegularHours * hourlyRate;
    const dayOvertimePay = dayOvertimeHours * overtimeHourlyRate;
    const dayWeekendPremium = day.isWeekend
      ? dayRegularHours * weekendDifferentialRate
      : 0;
    const dayTotalPay = dayRegularPay + dayOvertimePay + dayWeekendPremium;

    cumulativeHours += hours;
    totalWeeklyHours += hours;
    regularHours += dayRegularHours;
    overtimeHours += dayOvertimeHours;
    regularPay += dayRegularPay;
    overtimePay += dayOvertimePay;
    weekendPremium += dayWeekendPremium;

    if (day.isWeekend) {
      regularWeekendHours += dayRegularHours;
      overtimeWeekendHours += dayOvertimeHours;
    }

    return {
      key: day.key,
      label: day.label,
      shortLabel: day.shortLabel,
      isWeekend: day.isWeekend,
      hours,
      regularHours: dayRegularHours,
      overtimeHours: dayOvertimeHours,
      regularPay: dayRegularPay,
      overtimePay: dayOvertimePay,
      weekendPremium: dayWeekendPremium,
      totalPay: dayTotalPay,
    };
  });

  const totalWeeklyGrossPay = regularPay + overtimePay + weekendPremium;

  return {
    dailyBreakdown,
    totalWeeklyHours,
    regularHours,
    overtimeHours,
    regularWeekendHours,
    overtimeWeekendHours,
    hourlyRate,
    overtimeHourlyRate,
    weekendDifferentialRate,
    regularPay,
    overtimePay,
    weekendPremium,
    totalWeeklyGrossPay,
  };
}

export function buildWeeklyPaySummaryText(parsed, results) {
  const dayLines = results.dailyBreakdown.map(
    (d) =>
      `  - ${d.label.padEnd(10, " ")} ${d.hours.toFixed(2)} hrs -> ${formatUSD(d.totalPay)}`
  );

  return [
    "PayCalcify — Weekly Pay Summary (Estimated Gross Pay Before Taxes)",
    "-------------------------------------------------------------------",
    `Hourly Rate:         ${formatUSD(parsed.hourlyRate)} / hr`,
    `Regular Threshold:   ${formatHours(parsed.regularHoursThreshold)} hrs / week`,
    `Overtime Multiplier: ${formatHours(parsed.overtimeMultiplier)}x (${formatUSD(results.overtimeHourlyRate)} / hr)`,
    `Weekend Premium:     ${
      parsed.enableWeekendPremium
        ? `${formatHours(parsed.weekendMultiplier)}x on regular weekend hours`
        : "Disabled"
    }`,
    "",
    "Daily Earnings Breakdown:",
    ...dayLines,
    "",
    "Weekly Summary:",
    `- Total Working Hours:    ${results.totalWeeklyHours.toFixed(2)} hrs`,
    `- Regular Hours:          ${results.regularHours.toFixed(2)} hrs`,
    `- Overtime Hours:         ${results.overtimeHours.toFixed(2)} hrs`,
    `- Regular Pay:            ${formatUSD(results.regularPay)}`,
    `- Overtime Pay:           ${formatUSD(results.overtimePay)}`,
    `- Weekend Premium:        ${formatUSD(results.weekendPremium)}`,
    `- Total Weekly Gross Pay: ${formatUSD(results.totalWeeklyGrossPay)}`,
    "",
    "Note: Estimated gross pay before taxes and deductions. Weekend premium applies only to regular weekend hours to avoid double-counting with overtime.",
  ].join("\n");
}
