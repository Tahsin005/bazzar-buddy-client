export const formatMoney = (value, fallback = '—') => {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
