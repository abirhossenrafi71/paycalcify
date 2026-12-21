import {
  formatHours,
  formatUSD,
  sanitizePositiveDecimalInput,
} from "./formatters.js";
import {
  formatDecimalHours,
  formatHoursMinutes,
  formatShortDuration,
  formatTime12Hour,
  parseTimeToMinutes,
  sanitizeNonNegativeIntegerInput,
} from "./workHours.js";

export {
  formatDecimalHours,
  formatHours,
  formatHoursMinutes,
  formatShortDuration,
  formatTime12Hour,
  formatUSD,
  sanitizeNonNegativeIntegerInput,
  sanitizePositiveDecimalInput,
};

export const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const DEFAULT_TIME_CARD_SETTINGS = {
  hourlyRate: "22",
  regularHoursThreshold: "40",
  overtimeMultiplier: "1.5",
};

export function createDefaultShifts() {
  return [
    { id: "mon-1", day: "Monday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
    { id: "tue-1", day: "Tuesday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
    { id: "wed-1", day: "Wednesday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
    { id: "thu-1", day: "Thursday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
    { id: "fri-1", day: "Friday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
  ];
}

export const TIME_CARD_PRESETS = [
  {
    label: "Standard 40h Week",
    detail: "Mon–Fri · 8.00 hrs/day",
    createShifts: () => createDefaultShifts(),
  },
  {
    label: "Overtime Week (45h)",
    detail: "Mon–Fri · 9.00 hrs/day",
    createShifts: () => [
      { id: "mon-ot-1", day: "Monday", clockIn: "08:00", clockOut: "17:30", breakMinutes: "30" },
      { id: "tue-ot-1", day: "Tuesday", clockIn: "08:00", clockOut: "17:30", breakMinutes: "30" },
      { id: "wed-ot-1", day: "Wednesday", clockIn: "08:00", clockOut: "17:30", breakMinutes: "30" },
      { id: "thu-ot-1", day: "Thursday", clockIn: "08:00", clockOut: "17:30", breakMinutes: "30" },
      { id: "fri-ot-1", day: "Friday", clockIn: "08:00", clockOut: "17:30", breakMinutes: "30" },
    ],
  },
  {
    label: "Split Shift Example",
    detail: "Fri split shift + Sat morning",
    createShifts: () => [
      { id: "mon-sp-1", day: "Monday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
      { id: "tue-sp-1", day: "Tuesday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
      { id: "wed-sp-1", day: "Wednesday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
      { id: "thu-sp-1", day: "Thursday", clockIn: "08:30", clockOut: "17:00", breakMinutes: "30" },
      { id: "fri-sp-1", day: "Friday", clockIn: "08:00", clockOut: "12:00", breakMinutes: "0" },
      { id: "fri-sp-2", day: "Friday", clockIn: "13:00", clockOut: "17:00", breakMinutes: "0" },
      { id: "sat-sp-1", day: "Saturday", clockIn: "09:00", clockOut: "13:00", breakMinutes: "0" },
    ],
  },
];

export function evaluateShift(shift) {
  const clockInMinutes = parseTimeToMinutes(shift.clockIn);
  const clockOutMinutes = parseTimeToMinutes(shift.clockOut);
  const breakRaw = String(shift.breakMinutes ?? "").trim();
  const breakMinutes = breakRaw === "" ? 0 : Number(breakRaw);

  if (clockInMinutes === null || clockOutMinutes === null) {
    return {
      isValid: false,
      error: "Please enter valid clock-in and clock-out times.",
      grossMinutes: 0,
      breakMinutes: 0,
      netMinutes: 0,
      isOvernight: false,
    };
  }

  if (
    breakRaw !== "" &&
    (!Number.isInteger(breakMinutes) || breakMinutes < 0)
  ) {
    return {
      isValid: false,
      error: "Break minutes must be a whole number (0 or more).",
      grossMinutes: 0,
      breakMinutes: 0,
      netMinutes: 0,
      isOvernight: false,
    };
  }

  let grossMinutes = 0;
  let isOvernight = false;

  if (clockOutMinutes < clockInMinutes) {
    grossMinutes = clockOutMinutes + 24 * 60 - clockInMinutes;
    isOvernight = true;
  } else {
    grossMinutes = clockOutMinutes - clockInMinutes;
  }

  if (breakMinutes > grossMinutes) {
    return {
      isValid: false,
      error: `Unpaid break (${breakMinutes}m) cannot exceed shift duration (${formatShortDuration(grossMinutes)}).`,
      grossMinutes,
      breakMinutes,
      netMinutes: 0,
      isOvernight,
    };
  }

  return {
    isValid: true,
    error: null,
    grossMinutes,
    breakMinutes,
    netMinutes: grossMinutes - breakMinutes,
    isOvernight,
  };
}

export function validateTimeCard(settings, shifts) {
  const settingsErrors = {};
  const shiftErrors = {};

  const rateRaw = String(settings.hourlyRate ?? "").trim();
  const thresholdRaw = String(settings.regularHoursThreshold ?? "").trim();
  const multiplierRaw = String(settings.overtimeMultiplier ?? "").trim();

  const hourlyRate = Number(rateRaw);
  const regularHoursThreshold = Number(thresholdRaw);
  const overtimeMultiplier = Number(multiplierRaw);

  if (!rateRaw) {
    settingsErrors.hourlyRate = "Please enter an hourly pay rate.";
  } else if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
    settingsErrors.hourlyRate = "Hourly pay rate must be greater than $0.00.";
  }

  if (!thresholdRaw) {
    settingsErrors.regularHoursThreshold = "Please enter a weekly regular hours threshold.";
  } else if (
    !Number.isFinite(regularHoursThreshold) ||
    regularHoursThreshold <= 0
  ) {
    settingsErrors.regularHoursThreshold =
      "Regular hours threshold must be greater than 0.";
  } else if (regularHoursThreshold > 168) {
    settingsErrors.regularHoursThreshold =
      "Regular hours threshold cannot exceed 168 hours.";
  }

  if (!multiplierRaw) {
    settingsErrors.overtimeMultiplier = "Please enter an overtime multiplier.";
  } else if (!Number.isFinite(overtimeMultiplier) || overtimeMultiplier <= 0) {
    settingsErrors.overtimeMultiplier = "Overtime multiplier must be greater than 0.";
  }

  const evaluatedShifts = {};
  let totalWeeklyMinutes = 0;

  for (const shift of shifts) {
    const evaluated = evaluateShift(shift);
    evaluatedShifts[shift.id] = evaluated;
    if (!evaluated.isValid) {
      shiftErrors[shift.id] = evaluated.error;
    } else {
      totalWeeklyMinutes += evaluated.netMinutes;
    }
  }

  if (totalWeeklyMinutes > 168 * 60) {
    settingsErrors.weeklyTotal = `Total weekly working hours (${formatDecimalHours(totalWeeklyMinutes)} hrs) cannot exceed 168 hours in a 7-day week.`;
  }

  const isValid =
    Object.keys(settingsErrors).length === 0 &&
    Object.keys(shiftErrors).length === 0;

  return {
    isValid,
    settingsErrors,
    shiftErrors,
    evaluatedShifts,
    parsedSettings: {
      hourlyRate,
      regularHoursThreshold,
      overtimeMultiplier,
    },
  };
}

export function calculateTimeCard(parsedSettings, shifts, evaluatedShifts) {
  const dailyTotals = DAYS_OF_WEEK.map((day) => {
    const dayShifts = shifts.filter((shift) => shift.day === day);
    const totalMinutes = dayShifts.reduce((sum, shift) => {
      const ev = evaluatedShifts[shift.id];
      return sum + (ev && ev.isValid ? ev.netMinutes : 0);
    }, 0);

    return {
      day,
      shiftCount: dayShifts.length,
      totalMinutes,
      decimalHours: totalMinutes / 60,
      formattedDecimal: formatDecimalHours(totalMinutes),
      formattedHoursMinutes: formatHoursMinutes(totalMinutes),
    };
  });

  const totalWeeklyMinutes = dailyTotals.reduce(
    (sum, item) => sum + item.totalMinutes,
    0
  );
  const totalWeeklyHours = totalWeeklyMinutes / 60;
  const totalBreakMinutes = shifts.reduce((sum, shift) => {
    const ev = evaluatedShifts[shift.id];
    return sum + (ev && ev.isValid ? ev.breakMinutes : 0);
  }, 0);

  const regularHours = Math.min(
    totalWeeklyHours,
    parsedSettings.regularHoursThreshold
  );
  const overtimeHours = Math.max(
    totalWeeklyHours - parsedSettings.regularHoursThreshold,
    0
  );
  const regularPay = regularHours * parsedSettings.hourlyRate;
  const overtimeHourlyRate =
    parsedSettings.hourlyRate * parsedSettings.overtimeMultiplier;
  const overtimePay = overtimeHours * overtimeHourlyRate;
  const totalGrossPay = regularPay + overtimePay;

  return {
    dailyTotals,
    totalWeeklyMinutes,
    totalWeeklyHours,
    totalBreakMinutes,
    regularHours,
    overtimeHours,
    regularPay,
    overtimeHourlyRate,
    overtimePay,
    totalGrossPay,
  };
}

export function buildTimeCardSummaryText(parsedSettings, results) {
  const dailyLines = results.dailyTotals
    .filter((d) => d.shiftCount > 0 || d.totalMinutes > 0)
    .map(
      (d) =>
        `  - ${d.day.padEnd(10, " ")} ${d.formattedDecimal} hrs (${d.shiftCount} ${
          d.shiftCount === 1 ? "shift" : "shifts"
        })`
    );

  return [
    "PayCalcify — Weekly Time Card Summary (Estimated Gross Pay Before Taxes)",
    "-------------------------------------------------------------------------",
    `Hourly Rate:             ${formatUSD(parsedSettings.hourlyRate)} / hr`,
    `Overtime Threshold:      ${formatHours(parsedSettings.regularHoursThreshold)} hrs / week`,
    `Overtime Multiplier:     ${formatHours(parsedSettings.overtimeMultiplier)}x (${formatUSD(results.overtimeHourlyRate)} / hr)`,
    "",
    "Daily Hours Breakdown:",
    ...(dailyLines.length > 0 ? dailyLines : ["  - No shifts logged"]),
    "",
    "Weekly Totals:",
    `- Total Working Hours:   ${formatDecimalHours(results.totalWeeklyMinutes)} hrs (${formatHoursMinutes(results.totalWeeklyMinutes)})`,
    `- Total Unpaid Breaks:   ${formatShortDuration(results.totalBreakMinutes)}`,
    `- Regular Hours:         ${results.regularHours.toFixed(2)} hrs`,
    `- Overtime Hours:        ${results.overtimeHours.toFixed(2)} hrs`,
    `- Estimated Regular Pay: ${formatUSD(results.regularPay)}`,
    `- Estimated Overtime Pay:${formatUSD(results.overtimePay)}`,
    `- Total Gross Pay:       ${formatUSD(results.totalGrossPay)}`,
    "",
    "Note: Overtime rules vary by jurisdiction and employer policy. Figures are simplified gross estimates before taxes and deductions.",
  ].join("\n");
}
