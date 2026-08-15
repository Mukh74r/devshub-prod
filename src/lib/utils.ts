import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrizeAmount(amount: number, currency: string = 'USD'): string {
  const curr = (currency || 'USD').toUpperCase();
  const validIso = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'INR', 'SGD', 'CHF'];
  
  if (validIso.includes(curr)) {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: curr,
        maximumFractionDigits: 0,
      }).format(amount);
    } catch {
      return `$${amount.toLocaleString()} ${curr}`;
    }
  }

  return `$${amount.toLocaleString()} ${curr}`;
}
