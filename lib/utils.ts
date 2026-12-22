import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Keeps 8 significant digits, so very low concentrations never round to zero.
export function roundPercent(value: number) {
  return Number(value.toPrecision(8));
}

// Two decimals from 1 upwards, three significant digits below that
// (0.00001 stays "0.00001" instead of becoming "0.00" or "1e-5").
export function formatAmount(value: number) {
  if (value === 0 || Math.abs(value) >= 1) return value.toFixed(2);
  return value.toLocaleString("en-US", { maximumSignificantDigits: 3 });
}
