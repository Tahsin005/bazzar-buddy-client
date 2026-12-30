export const normalizePriceInput = (value) => String(value ?? '').trim();

/**
 * Prices are decimal dollars with at most two decimal places and a minimum of
 * $0.01. The string is sent as-is to the API so no floating-point rounding is
 * introduced before validation.
 */
export const isValidPriceInput = (value) => {
  const trimmed = normalizePriceInput(value);
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) return false;
  const amount = Number(trimmed);
  return Number.isFinite(amount) && amount >= 0.01;
};
