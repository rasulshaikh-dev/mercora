/**
 * Formatting helpers for currency, discounts, dates, categories, and order IDs.
 */

export function formatPrice(amount) {
  const numeric = Number(amount);
  const safeValue = Number.isFinite(numeric) ? numeric : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeValue);
}

export function getOriginalPrice(price, discountPercentage) {
  const numericPrice = Number(price);
  const numericDiscount = Number(discountPercentage);
  if (
    !Number.isFinite(numericPrice) ||
    !Number.isFinite(numericDiscount) ||
    numericDiscount <= 0 ||
    numericDiscount >= 100
  ) {
    return null;
  }
  return numericPrice / (1 - numericDiscount / 100);
}

export function formatCategoryLabel(category) {
  if (!category || typeof category !== 'string') {
    return 'General';
  }
  return category
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function formatDate(dateInput) {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function generateOrderNumber(timestamp = Date.now(), randomSuffix) {
  const date = new Date(timestamp);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const suffix =
    typeof randomSuffix === 'string' && randomSuffix.length > 0
      ? randomSuffix.toUpperCase()
      : Math.floor(1000 + Math.random() * 9000).toString();
  return `MRC-${year}${month}${day}-${suffix}`;
}
