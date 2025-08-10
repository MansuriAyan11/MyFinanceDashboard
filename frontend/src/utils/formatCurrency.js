// src/utils/formatCurrency.js

export function formatCurrency(amount, trimDecimals = false) {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
    minimumFractionDigits: trimDecimals ? 0 : 2,
  });
}
