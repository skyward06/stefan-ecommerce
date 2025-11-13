import { formatDistanceStrict } from "date-fns/formatDistanceStrict";

/**
 * Get the difference date format
 * @param  date | number | string
 * @returns formatted date string
 */

export function getDateDifference(date: string | number | Date) {
  const distance = formatDistanceStrict(new Date(), new Date(date));
  return distance + " ago";
}

/**
 * Calculate price with product discount then return new product prices
 * @param price - product price
 * @param discount - discount percent
 * @returns - return new price
 */

export function calculateDiscount(price: number, discount: number) {
  const afterDiscount = Number((price - price * (discount / 100)).toFixed(2));
  return currency(afterDiscount);
}

/**
 * Change the currency format
 * @param price - product price
 * @param fraction - how many fraction want to show
 * @returns - return price with currency
 */

export function currency(price: number, fraction: number = 2) {
  return Intl.NumberFormat("en-US", {
    currency: "USD",
    style: "currency",
    maximumFractionDigits: fraction
  }).format(price);
}

/**
 * Create slug from string
 * @param inputString - string
 * @returns - slug
 */

export function createSlug(inputString: string) {
  let slug = inputString.trim(); // Remove leading and trailing whitespaces
  slug = slug.replace(/\s+/g, "-"); // Replace spaces with hyphens
  // Remove special characters and make lowercase
  slug = slug.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
  return slug;
}

export function parseJson<T>(json = "{}"): T {
  try {
    return JSON.parse(json) as T;
  } catch (error: unknown) {
    console.error(error);
    return {} as T;
  }
}

/**
 * Generate a unique, human-readable Order ID
 * Example: ORD-20240607-8F3K2L
 * - Prefix: "ORD"
 * - Date: YYYYMMDD
 * - Random: 6 uppercase alphanumeric chars
 */
export function generateOrderId(prefix = "ORD") {
  const date = new Date();
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD

  // Generate a 6-character random alphanumeric string
  const randomPart = Array.from({ length: 6 }, () =>
    Math.floor(Math.random() * 36)
      .toString(36)
      .toUpperCase()
  ).join("");

  return `${prefix}-${datePart}-${randomPart}`;
}
