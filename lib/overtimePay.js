import {
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
} from "./formatters.js";

export { formatHours, formatUSD, sanitizePositiveDecimalInput };

export const DEFAULT_OVERTIME_INPUTS = {
  regularHourlyRate: "20",
  totalHoursWorked: "50",
  regularHoursThreshold: "40",
  overtimeMultiplier: "1.5",
};

export const OVERTIME_MULTIPLIER_OPTIONS = [
  { label: "1.5x", value: "1.5" },
  { label: "2.0x", value: "2.0" },
];

export const OVERTIME_SCHEDULE_PRESETS = [
  {
    label: "Standard Overtime",
    detail: "50h total · 40h regular · 1.5×",
    totalHoursWorked: "50",
    regularHoursThreshold: "40",
    overtimeMultiplier: "1.5",
  },
  {
    label: "Extended Overtime",
    detail: "55h total · 40h regular · 1.5×",
    totalHoursWorked: "55",
    regularHoursThreshold: "40",
    overtimeMultiplier: "1.5",
  },
  {
    label: "Double Time Estimate",
    detail: "50h total · 40h regular · 2.0×",
    totalHoursWorked: "50",
    regularHoursThreshold: "40",
    overtimeMultiplier: "2.0",
  },
];

export function validateOvertimePayInputs(inputs) {
  const errors = {};

  const rateRaw = String(inputs.regularHourlyRate ?? "").trim();
  const totalHoursRaw = String(inputs.totalHoursWorked ?? "").trim();
  const thresholdRaw = String(inputs.regularHoursThreshold ?? "").trim();
  const multiplierRaw = String(inputs.overtimeMultiplier ?? "").trim();

  const regularHourlyRate = Number(rateRaw);
  const totalHoursWorked = Number(totalHoursRaw);
  const regularHoursThreshold = Number(thresholdRaw);
  const overtimeMultiplier = Number(multiplierRaw);

  if (!rateRaw) {
    errors.regularHourlyRate = "Please enter a regular hourly rate.";
  } else if (!Number.isFinite(regularHourlyRate) || regularHourlyRate <= 0) {
    errors.regularHourlyRate = "Regular hourly rate must be greater than $0.00.";
  }

  if (!totalHoursRaw) {
    errors.totalHoursWorked = "Please enter total hours worked.";
  } else if (!Number.isFinite(totalHoursWorked) || totalHoursWorked <= 0) {
    errors.totalHoursWorked = "Total hours worked must be greater than 0.";
  } else if (totalHoursWorked > 168) {
    errors.totalHoursWorked = "Total hours worked cannot exceed 168 hours.";
  }

  if (!thresholdRaw) {
    errors.regularHoursThreshold = "Please enter a regular hours threshold.";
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

  if (!multiplierRaw) {
    errors.overtimeMultiplier = "Please enter an overtime multiplier.";
  } else if (!Number.isFinite(overtimeMultiplier) || overtimeMultiplier <= 0) {
    errors.overtimeMultiplier = "Overtime multiplier must be greater than 0.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    parsed: {
      regularHourlyRate,
      totalHoursWorked,
      regularHoursThreshold,
      overtimeMultiplier,
    },
  };
}

export function calculateOvertimePay({
  regularHourlyRate,
  totalHoursWorked,
  regularHoursThreshold,
  overtimeMultiplier,
}) {
  const regularHours = Math.min(totalHoursWorked, regularHoursThreshold);
  const overtimeHours = Math.max(totalHoursWorked - regularHoursThreshold, 0);
  const regularPay = regularHours * regularHourlyRate;
  const overtimeHourlyRate = regularHourlyRate * overtimeMultiplier;
  const overtimePay = overtimeHours * overtimeHourlyRate;
  const totalWeeklyGrossPay = regularPay + overtimePay;

  return {
    regularHours,
    overtimeHours,
    regularPay,
    overtimeHourlyRate,
    overtimePay,
    totalWeeklyGrossPay,
  };
}

export function buildOvertimeSummaryText(parsedInputs, results) {
  return [
    "PayCalcify — Overtime Pay Estimate (Gross Weekly Pay Before Taxes)",
    "-------------------------------------------------------------------",
    `Regular Hourly Rate:     ${formatUSD(parsedInputs.regularHourlyRate)} / hr`,
    `Total Hours Worked:      ${formatHours(parsedInputs.totalHoursWorked)} hrs`,
    `Regular Hours Threshold: ${formatHours(parsedInputs.regularHoursThreshold)} hrs`,
    `Overtime Multiplier:     ${formatHours(parsedInputs.overtimeMultiplier)}x`,
    "",
    "Estimated Weekly Gross Breakdown:",
    `- Regular Hours:          ${formatHours(results.regularHours)} hrs`,
    `- Overtime Hours:         ${formatHours(results.overtimeHours)} hrs`,
    `- Regular Pay:            ${formatUSD(results.regularPay)}`,
    `- Overtime Hourly Rate:   ${formatUSD(results.overtimeHourlyRate)} / hr`,
    `- Overtime Pay:           ${formatUSD(results.overtimePay)}`,
    `- Total Weekly Gross Pay: ${formatUSD(results.totalWeeklyGrossPay)}`,
    "",
    "Note: This calculator provides a simplified gross estimate based on your inputs before taxes and deductions. It does not determine legal overtime entitlement.",
  ].join("\n");
}
