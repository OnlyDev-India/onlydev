import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Parse Decimal.js-style object { s: sign, e: exponent, d: digits[] } to number.
 * Used when backend sends Prisma Decimal as serialized object.
 * Value = s * sum(d[i] * 10^(exp - i)) with exp = e - 2 (serialized e is often +2 vs logical exponent).
 */
function decimalObjectToNumber(obj: { s?: number; e?: number; d?: number[] }): number {
  const s = obj.s ?? 1;
  const e = obj.e ?? 0;
  const d = obj.d;
  if (!Array.isArray(d) || d.length === 0) return 0;
  const exp = e - 2;
  let n = 0;
  for (let i = 0; i < d.length; i++) {
    n += (d[i] ?? 0) * Math.pow(10, exp - i);
  }
  return s * n;
}

/**
 * Normalize price from API (may be string, number, or Decimal-like object) to string for display or form input.
 */
export function priceToString(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (typeof value === "object" && value !== null) {
    const o = value as Record<string, unknown>;
    // Decimal.js / Prisma Decimal serialized as { s, e, d }
    if (typeof o.e === "number" && Array.isArray(o.d)) {
      const n = decimalObjectToNumber(o as { s?: number; e?: number; d?: number[] });
      return String(n);
    }
  }
  const s = String(value);
  return s === "[object Object]" ? "" : s;
}

/** Format price for display (e.g. in table). Returns "—" when null/empty. */
export function formatPriceDisplay(value: unknown): string {
  const s = priceToString(value);
  return s === "" ? "—" : `$${s}`;
}
