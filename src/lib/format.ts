import { format, formatDistanceToNowStrict, parseISO } from "date-fns";

/** ₹ currency — Indian grouping (lakh/crore commas), no decimals. */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Compact ₹ for big stat numbers: ₹12.5L, ₹4.2Cr. */
export function formatINRCompact(amount: number): string {
  if (amount >= 1_00_00_000) return `₹${(amount / 1_00_00_000).toFixed(1)}Cr`;
  if (amount >= 1_00_000) return `₹${(amount / 1_00_000).toFixed(1)}L`;
  if (amount >= 1_000) return `₹${(amount / 1_000).toFixed(0)}K`;
  return `₹${amount}`;
}

/** "29 May 2026" */
export function formatDate(iso: string): string {
  return format(parseISO(iso), "d MMM yyyy");
}

/** "Fri, 29 May · 7:30 AM" */
export function formatMeetingDate(iso: string): string {
  return format(parseISO(iso), "EEE, d MMM · h:mm a");
}

/** "March 2024" from a yyyy-mm or full ISO. */
export function formatMonth(iso: string): string {
  const value = iso.length === 7 ? `${iso}-01` : iso;
  return format(parseISO(value), "MMMM yyyy");
}

/** "3 days ago" */
export function timeAgo(iso: string): string {
  return `${formatDistanceToNowStrict(parseISO(iso))} ago`;
}

/** Initials fallback for avatars: "Ujjwal Chugh" → "UC". */
export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
