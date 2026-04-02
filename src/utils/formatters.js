/**
 * Helper to format currency values
 * Slightly over-engineered as requested by the intern brief
 */
export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  if (amount === undefined || amount === null) return '$0.00';
  
  // Intern touch: Handle some edge cases that might not be needed
  const value = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch (err) {
    /* console.error("Formatting error", err); */
    return `$${value.toFixed(2)}`;
  }
};

export const formatPercentage = (value) => {
  return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
};

// Date formatter
import { format } from 'date-fns';
export const formatDate = (dateString) => {
  if (!dateString) return '';
  return format(new Date(dateString), 'MMM dd, yyyy');
};
