import {
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
} from "./formatters.js";

export { formatHours, formatUSD, sanitizePositiveDecimalInput };

export const DEFAULT_SALARY_INPUTS = {
  annualSalary: "52000",
  hoursPerWeek: "40",
  weeksPerYear: "52",
};

export const SALARY_SCHEDULE_PRESETS = [
  { label: "Full-Time", detail: "40 hrs/wk · 52 wks/yr", hoursPerWeek: "40", weeksPerYear: "52" },
  { label: "Part-Time", detail: "25 hrs/wk · 52 wks/yr", hoursPerWeek: "25", weeksPerYear: "52" },
  { label: "50 Weeks", detail: "40 hrs/wk · 50 wks/yr", hoursPerWeek: "40", weeksPerYear: "50" },
];

export function validateSalaryToHourlyInputs(inputs) {
  const errors = {};

  const salaryRaw = String(inputs.annualSalary ?? "").trim();
  const hoursRaw = String(inputs.hoursPerWeek ?? "").trim();
  const weeksRaw = String(inputs.weeksPerYear ?? "").trim();

  const annualSalary = Number(salaryRaw);
  const hoursPerWeek = Number(hoursRaw);
  const weeksPerYear = Number(weeksRaw);

  if (!salaryRaw) {
    errors.annualSalary = "Please enter an annual salary.";
  } else if (!Number.isFinite(annualSalary) || annualSalary <= 0) {
    errors.annualSalary = "Annual salary must be greater than $0.00.";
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
      annualSalary,
      hoursPerWeek,
      weeksPerYear,
    },
  };
}

export function calculateSalaryToHourly({
  annualSalary,
  hoursPerWeek,
  weeksPerYear,
}) {
  const totalAnnualWorkingHours = hoursPerWeek * weeksPerYear;
  const hourlyRate = annualSalary / totalAnnualWorkingHours;
  const weeklyPay = annualSalary / weeksPerYear;
  const biweeklyPay = annualSalary / (weeksPerYear / 2);
  const monthlyPay = annualSalary / 12;
  const dailyPay = weeklyPay / 5;

  return {
    totalAnnualWorkingHours,
    hourlyRate,
    annualSalary,
    monthlyPay,
    biweeklyPay,
    weeklyPay,
    dailyPay,
  };
}

export function buildSalarySummaryText(parsedInputs, results) {
  return [
    "PayCalcify — Salary to Hourly Estimate (Gross Earnings Before Taxes)",
    "----------------------------------------------------------------------",
    `Annual Salary:  ${formatUSD(parsedInputs.annualSalary)}`,
    `Hours Per Week: ${formatHours(parsedInputs.hoursPerWeek)} hrs`,
    `Weeks Per Year: ${formatHours(parsedInputs.weeksPerYear)} wks (${formatHours(results.totalAnnualWorkingHours)} total working hours/yr)`,
    "",
    "Estimated Gross Earnings:",
    `- Estimated Hourly Rate: ${formatUSD(results.hourlyRate)} / hr`,
    `- Annual Salary:         ${formatUSD(results.annualSalary)}`,
    `- Monthly Pay (÷ 12):    ${formatUSD(results.monthlyPay)}`,
    `- Biweekly Pay:          ${formatUSD(results.biweeklyPay)}`,
    `- Weekly Pay:            ${formatUSD(results.weeklyPay)}`,
    `- Daily Pay (5-day wk):  ${formatUSD(results.dailyPay)}`,
    "",
    "Note: This calculator provides estimated gross earnings before taxes and deductions. Daily Pay assumes a five-day workweek.",
  ].join("\n");
}
