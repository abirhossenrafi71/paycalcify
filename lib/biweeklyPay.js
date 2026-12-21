import {
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
} from "./formatters.js";

export { formatHours, formatUSD, sanitizePositiveDecimalInput };

export const DEFAULT_BIWEEKLY_INPUTS = {
  hourlyRate: "25",
  regularHoursPerWeek: "40",
  overtimeHoursPerWeek: "0",
  overtimeMultiplier: "1.5",
};

export const BIWEEKLY_MULTIPLIER_OPTIONS = [
  { label: "1.5x", value: "1.5" },
  { label: "2.0x", value: "2.0" },
];

export const BIWEEKLY_PAY_PRESETS = [
  {
    label: "Standard Full-Time",
    detail: "40h/wk reg · 0h OT · 1.5×",
    regularHoursPerWeek: "40",
    overtimeHoursPerWeek: "0",
    overtimeMultiplier: "1.5",
  },
  {
    label: "Part-Time (24h/wk)",
    detail: "24h/wk reg · 0h OT · 1.5×",
    regularHoursPerWeek: "24",
    overtimeHoursPerWeek: "0",
    overtimeMultiplier: "1.5",
  },
  {
    label: "Overtime (45h/wk)",
    detail: "40h/wk reg · 5h OT · 1.5×",
    regularHoursPerWeek: "40",
    overtimeHoursPerWeek: "5",
    overtimeMultiplier: "1.5",
  },
  {
    label: "Double-Time OT (45h/wk)",
    detail: "40h/wk reg · 5h OT · 2.0×",
    regularHoursPerWeek: "40",
    overtimeHoursPerWeek: "5",
    overtimeMultiplier: "2.0",
  },
];

export function validateBiweeklyPayInputs(inputs) {
  const errors = {};

  const rateRaw = String(inputs.hourlyRate ?? "").trim();
  const regRaw = String(inputs.regularHoursPerWeek ?? "").trim();
  const otRaw = String(inputs.overtimeHoursPerWeek ?? "").trim();
  const multRaw = String(inputs.overtimeMultiplier ?? "").trim();

  const hourlyRate = Number(rateRaw);
  const regularHoursPerWeek = regRaw === "" ? 0 : Number(regRaw);
  const overtimeHoursPerWeek = otRaw === "" ? 0 : Number(otRaw);
  const overtimeMultiplier = Number(multRaw);

  if (!rateRaw) {
    errors.hourlyRate = "Please enter an hourly wage.";
  } else if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
    errors.hourlyRate = "Hourly wage must be greater than $0.00.";
  }

  if (
    regRaw !== "" &&
    (!Number.isFinite(regularHoursPerWeek) || regularHoursPerWeek < 0)
  ) {
    errors.regularHoursPerWeek = "Regular hours per week cannot be negative.";
  } else if (regularHoursPerWeek > 168) {
    errors.regularHoursPerWeek = "Regular hours per week cannot exceed 168.";
  }

  if (
    otRaw !== "" &&
    (!Number.isFinite(overtimeHoursPerWeek) || overtimeHoursPerWeek < 0)
  ) {
    errors.overtimeHoursPerWeek = "Overtime hours per week cannot be negative.";
  } else if (overtimeHoursPerWeek > 168) {
    errors.overtimeHoursPerWeek = "Overtime hours per week cannot exceed 168.";
  }

  if (
    !errors.regularHoursPerWeek &&
    !errors.overtimeHoursPerWeek &&
    regularHoursPerWeek + overtimeHoursPerWeek > 168
  ) {
    errors.totalWeeklyHours =
      "Combined regular and overtime hours per week cannot exceed 168.";
  }

  if (!multRaw) {
    errors.overtimeMultiplier = "Please enter an overtime multiplier.";
  } else if (!Number.isFinite(overtimeMultiplier) || overtimeMultiplier <= 0) {
    errors.overtimeMultiplier = "Overtime multiplier must be greater than 0.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    parsed: {
      hourlyRate,
      regularHoursPerWeek,
      overtimeHoursPerWeek,
      overtimeMultiplier,
    },
  };
}

export function calculateBiweeklyPay({
  hourlyRate,
  regularHoursPerWeek,
  overtimeHoursPerWeek,
  overtimeMultiplier,
}) {
  const biweeklyRegularHours = regularHoursPerWeek * 2;
  const biweeklyOvertimeHours = overtimeHoursPerWeek * 2;
  const totalBiweeklyHours = biweeklyRegularHours + biweeklyOvertimeHours;

  const regularPay = hourlyRate * regularHoursPerWeek * 2;
  const overtimeHourlyRate = hourlyRate * overtimeMultiplier;
  const overtimePay =
    hourlyRate * overtimeHoursPerWeek * overtimeMultiplier * 2;
  const totalBiweeklyGrossPay = regularPay + overtimePay;
  const estimatedAnnualGrossPay = totalBiweeklyGrossPay * 26;
  const estimatedMonthlyGrossPay = estimatedAnnualGrossPay / 12;

  return {
    biweeklyRegularHours,
    biweeklyOvertimeHours,
    totalBiweeklyHours,
    overtimeHourlyRate,
    regularPay,
    overtimePay,
    totalBiweeklyGrossPay,
    estimatedAnnualGrossPay,
    estimatedMonthlyGrossPay,
  };
}

export function buildBiweeklySummaryText(parsed, results) {
  return [
    "PayCalcify — Biweekly Pay Estimate (14-Day Gross Pay Before Taxes)",
    "--------------------------------------------------------------------",
    `Hourly Wage:              ${formatUSD(parsed.hourlyRate)} / hr`,
    `Regular Hours / Week:     ${formatHours(parsed.regularHoursPerWeek)} hrs (${formatHours(results.biweeklyRegularHours)} hrs / 14 days)`,
    `Overtime Hours / Week:    ${formatHours(parsed.overtimeHoursPerWeek)} hrs (${formatHours(results.biweeklyOvertimeHours)} hrs / 14 days)`,
    `Overtime Multiplier:      ${formatHours(parsed.overtimeMultiplier)}x (${formatUSD(results.overtimeHourlyRate)} / hr)`,
    "",
    "Estimated Gross Earnings:",
    `- Regular Pay (14 days):      ${formatUSD(results.regularPay)}`,
    `- Overtime Pay (14 days):     ${formatUSD(results.overtimePay)}`,
    `- Total Biweekly Gross Pay:   ${formatUSD(results.totalBiweeklyGrossPay)}`,
    `- Estimated Monthly Gross:    ${formatUSD(results.estimatedMonthlyGrossPay)}`,
    `- Estimated Annual Gross:     ${formatUSD(results.estimatedAnnualGrossPay)} (26 pay periods)`,
    "",
    "Note: This is an estimated gross-pay calculator and does not deduct federal, state, or local taxes, FICA, or other payroll deductions.",
  ].join("\n");
}
