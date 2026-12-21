export const DEFAULT_WORK_HOURS_INPUTS = {
  clockIn: "09:00",
  clockOut: "17:00",
  breakHours: "0",
  breakMinutes: "30",
};

export const WORK_HOURS_PRESETS = [
  {
    label: "Standard Shift",
    detail: "09:00 AM – 05:00 PM · 30m break",
    clockIn: "09:00",
    clockOut: "17:00",
    breakHours: "0",
    breakMinutes: "30",
  },
  {
    label: "Full Shift",
    detail: "08:00 AM – 05:00 PM · 60m break",
    clockIn: "08:00",
    clockOut: "17:00",
    breakHours: "1",
    breakMinutes: "0",
  },
  {
    label: "Short Shift",
    detail: "09:00 AM – 03:00 PM · 30m break",
    clockIn: "09:00",
    clockOut: "15:00",
    breakHours: "0",
    breakMinutes: "30",
  },
  {
    label: "Night Shift",
    detail: "10:00 PM – 06:00 AM · 30m break",
    clockIn: "22:00",
    clockOut: "06:00",
    breakHours: "0",
    breakMinutes: "30",
  },
];

export function sanitizeNonNegativeIntegerInput(rawValue) {
  return String(rawValue).replace(/[^0-9]/g, "");
}

export function parseTimeToMinutes(timeStr) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(timeStr ?? "").trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  return hours * 60 + minutes;
}

export function formatTime12Hour(timeStr) {
  const totalMinutes = parseTimeToMinutes(timeStr);
  if (totalMinutes === null) return "—";
  const hours24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const hh = String(hours12).padStart(2, "0");
  const mm = String(mins).padStart(2, "0");
  return `${hh}:${mm} ${period}`;
}

export function formatHoursMinutes(totalMinutes) {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return "0 hours 0 minutes";
  }
  const rounded = Math.round(totalMinutes);
  const hrs = Math.floor(rounded / 60);
  const mins = rounded % 60;
  const hrLabel = hrs === 1 ? "hour" : "hours";
  const minLabel = mins === 1 ? "minute" : "minutes";
  return `${hrs} ${hrLabel} ${mins} ${minLabel}`;
}

export function formatShortDuration(totalMinutes) {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return "0 minutes";
  }
  const rounded = Math.round(totalMinutes);
  const hrs = Math.floor(rounded / 60);
  const mins = rounded % 60;
  if (hrs === 0) {
    return `${mins} ${mins === 1 ? "minute" : "minutes"}`;
  }
  if (mins === 0) {
    return `${hrs} ${hrs === 1 ? "hour" : "hours"}`;
  }
  return `${hrs} ${hrs === 1 ? "hour" : "hours"} ${mins} ${mins === 1 ? "minute" : "minutes"}`;
}

export function formatDecimalHours(totalMinutes) {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return "0.00";
  }
  return (totalMinutes / 60).toFixed(2);
}

export function validateWorkHoursInputs(inputs) {
  const errors = {};

  const clockInMinutes = parseTimeToMinutes(inputs.clockIn);
  const clockOutMinutes = parseTimeToMinutes(inputs.clockOut);

  if (clockInMinutes === null) {
    errors.clockIn = "Please select a valid clock-in time.";
  }

  if (clockOutMinutes === null) {
    errors.clockOut = "Please select a valid clock-out time.";
  }

  const breakHoursRaw = String(inputs.breakHours ?? "").trim();
  const breakMinutesRaw = String(inputs.breakMinutes ?? "").trim();

  const breakHours = breakHoursRaw === "" ? 0 : Number(breakHoursRaw);
  const breakMinutes = breakMinutesRaw === "" ? 0 : Number(breakMinutesRaw);

  if (breakHoursRaw !== "" && (!Number.isInteger(breakHours) || breakHours < 0)) {
    errors.breakHours = "Break hours must be a whole number (0 or more).";
  }

  if (
    breakMinutesRaw !== "" &&
    (!Number.isInteger(breakMinutes) || breakMinutes < 0)
  ) {
    errors.breakMinutes = "Break minutes must be a whole number (0 or more).";
  }

  let totalShiftMinutes = 0;
  let isOvernight = false;
  let isEqualTimes = false;

  if (clockInMinutes !== null && clockOutMinutes !== null) {
    if (clockOutMinutes === clockInMinutes) {
      totalShiftMinutes = 0;
      isEqualTimes = true;
    } else if (clockOutMinutes < clockInMinutes) {
      totalShiftMinutes = clockOutMinutes + 24 * 60 - clockInMinutes;
      isOvernight = true;
    } else {
      totalShiftMinutes = clockOutMinutes - clockInMinutes;
    }
  }

  const totalBreakMinutes =
    Number.isFinite(breakHours) && Number.isFinite(breakMinutes)
      ? breakHours * 60 + breakMinutes
      : 0;

  if (
    !errors.clockIn &&
    !errors.clockOut &&
    !errors.breakHours &&
    !errors.breakMinutes &&
    totalBreakMinutes > totalShiftMinutes
  ) {
    errors.breakDuration = isEqualTimes
      ? "Clock-in and clock-out times are equal (0-minute shift), so break duration cannot exceed 0 minutes."
      : `Unpaid break (${formatShortDuration(totalBreakMinutes)}) cannot exceed total shift duration (${formatShortDuration(totalShiftMinutes)}).`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    parsed: {
      clockIn: inputs.clockIn,
      clockOut: inputs.clockOut,
      clockInMinutes,
      clockOutMinutes,
      breakHours,
      breakMinutes,
      totalBreakMinutes,
      totalShiftMinutes,
      isOvernight,
      isEqualTimes,
    },
  };
}

export function calculateWorkHours(parsed) {
  const {
    clockIn,
    clockOut,
    totalShiftMinutes,
    totalBreakMinutes,
    isOvernight,
    isEqualTimes,
  } = parsed;

  const netWorkingMinutes = Math.max(totalShiftMinutes - totalBreakMinutes, 0);

  return {
    clockInFormatted: formatTime12Hour(clockIn),
    clockOutFormatted: formatTime12Hour(clockOut),
    totalShiftMinutes,
    totalBreakMinutes,
    netWorkingMinutes,
    totalShiftFormatted: formatShortDuration(totalShiftMinutes),
    unpaidBreakFormatted: formatShortDuration(totalBreakMinutes),
    netHoursMinutesFormatted: formatHoursMinutes(netWorkingMinutes),
    decimalHoursFormatted: formatDecimalHours(netWorkingMinutes),
    isOvernight,
    isEqualTimes,
  };
}

export function buildWorkHoursSummaryText(results) {
  return [
    "PayCalcify — Work Hours Summary",
    "--------------------------------",
    `Clock In:            ${results.clockInFormatted}`,
    `Clock Out:           ${results.clockOutFormatted}${results.isOvernight ? " (Next Day)" : ""}`,
    `Total Shift:         ${results.totalShiftFormatted}`,
    `Unpaid Break:        ${results.unpaidBreakFormatted}`,
    `Net Working Time:    ${results.netHoursMinutesFormatted}`,
    `Decimal Hours:       ${results.decimalHoursFormatted} hours`,
  ].join("\n");
}
