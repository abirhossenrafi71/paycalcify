import {
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
} from "./formatters.js";

export { formatHours, formatUSD, sanitizePositiveDecimalInput };

export const DEFAULT_HOURLY_INPUTS = {
  hourlyRate: "25",
  hoursPerWeek: "40",
  weeksPerYear: "52",
};

export function validateHourlyToSalaryInputs(inputs) {
  const errors = {};

  const hourlyRaw = String(inputs.hourlyRate ?? "").trim();
  const hoursRaw = String(inputs.hoursPerWeek ?? "").trim();
  const weeksRaw = String(inputs.weeksPerYear ?? "").trim();

  const hourlyRate = Number(hourlyRaw);
  const hoursPerWeek = Number(hoursRaw);
  const weeksPerYear = Number(weeksRaw);

  if (!hourlyRaw) {
    errors.hourlyRate = "Please enter an hourly rate.";
  } else if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
    errors.hourlyRate = "Hourly rate must be greater than $0.00.";
  }

  if (!hoursRaw) {
    errors.hoursPerWeek = "Please enter hours worked per week.";
  } else if (!Number.isFinite(hoursPerWeek) || hoursPerWeek <= 0) {
    errors.hoursPerWeek = "Hours per week must be greater than 0.";
  } else if (hoursPerWeek > 168) {
    errors.hoursPerWeek = "Hours per week cannot exceed 168 hours.";
  }

  if (!weeksRaw) {
    errors.weeksPerYear = "Please enter weeks worked per year.";
  } else if (!Number.isFinite(weeksPerYear) || weeksPerYear <= 0) {
    errors.weeksPerYear = "Weeks per year must be greater than 0.";
  } else if (weeksPerYear > 52) {
    errors.weeksPerYear = "Weeks per year cannot exceed 52 weeks.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    parsed: {
      hourlyRate,
      hoursPerWeek,
      weeksPerYear,
    },
  };
}

export function calculateHourlyToSalary({
  hourlyRate,
  hoursPerWeek,
  weeksPerYear,
}) {
  const weeklyPay = hourlyRate * hoursPerWeek;
  const annualSalary = weeklyPay * weeksPerYear;
  const monthlyPay = annualSalary / 12;
  const biweeklyPay = annualSalary / 26;
  const dailyPay = weeklyPay / 5;
  const totalAnnualHours = hoursPerWeek * weeksPerYear;

  return {
    weeklyPay,
    annualSalary,
    monthlyPay,
    biweeklyPay,
    dailyPay,
    totalAnnualHours,
  };
}

export function buildCalculationSummaryText(parsedInputs, results) {
  return [
    "PayCalcify — Hourly to Salary Estimate (Gross Pay Before Taxes)",
    "----------------------------------------------------------------",
    `Hourly Rate:    ${formatUSD(parsedInputs.hourlyRate)} / hr`,
    `Hours Per Week: ${formatHours(parsedInputs.hoursPerWeek)} hrs`,
    `Weeks Per Year: ${formatHours(parsedInputs.weeksPerYear)} wks (${formatHours(results.totalAnnualHours)} total hours/yr)`,
    "",
    "Estimated Gross Earnings:",
    `- Estimated Annual Salary: ${formatUSD(results.annualSalary)}`,
    `- Monthly Pay (÷ 12):      ${formatUSD(results.monthlyPay)}`,
    `- Biweekly Pay (÷ 26):     ${formatUSD(results.biweeklyPay)}`,
    `- Weekly Pay:              ${formatUSD(results.weeklyPay)}`,
    `- Daily Pay (5-day week):  ${formatUSD(results.dailyPay)}`,
    "",
    "Note: This calculator estimates gross pay using a single hourly rate before taxes and deductions. Daily Pay assumes a five-day workweek.",
  ].join("\n");
}
