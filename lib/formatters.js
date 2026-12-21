const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export function formatUSD(amount) {
  if (!Number.isFinite(amount)) {
    return usdFormatter.format(0);
  }
  return usdFormatter.format(amount);
}

export function formatHours(value) {
  if (!Number.isFinite(value)) {
    return "0";
  }
  return numberFormatter.format(value);
}

/**
 * Sanitizes numeric text input to prevent negative signs, exponents,
 * and non-numeric characters while allowing decimal entry.
 */
export function sanitizePositiveDecimalInput(rawValue) {
  const cleaned = String(rawValue).replace(/[^0-9.]/g, "");
  const firstDotIndex = cleaned.indexOf(".");
  if (firstDotIndex === -1) {
    return cleaned;
  }
  const beforeDot = cleaned.slice(0, firstDotIndex + 1);
  const afterDot = cleaned.slice(firstDotIndex + 1).replace(/\./g, "");
  return `${beforeDot}${afterDot}`;
}
