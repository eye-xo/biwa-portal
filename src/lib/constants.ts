import type {
  ReferralStatus,
  ReferralTier,
  SlipType,
  StatPeriod,
} from "@/types";

/**
 * The single mode flag. Services branch on this and nothing else.
 * Phase 2: set VITE_API_MODE=live in .env — no component changes needed.
 */
export const API_MODE = (import.meta.env.VITE_API_MODE ?? "mock") as
  | "mock"
  | "live";

/** Simulated network latency window (ms) for mock mode. */
export const MOCK_LATENCY = { min: 200, max: 500 } as const;

/** Annual membership fee (₹) — business rule, PRD §6. */
export const ANNUAL_FEE = 30_000;

/** Slip-type display config: label, route segment, accent. */
export const SLIP_TYPES: Record<
  SlipType,
  { label: string; short: string; route: string; tier2?: boolean }
> = {
  referral: { label: "Referral", short: "Referrals", route: "referral" },
  closed_business: {
    label: "Closed Business",
    short: "Closed Business",
    route: "closed-business",
  },
  learning_credit: {
    label: "Learning Credit",
    short: "Learning Credits",
    route: "learning-credit",
    tier2: true,
  },
  one_to_one: {
    label: "One-to-One",
    short: "One-to-Ones",
    route: "one-to-one",
    tier2: true,
  },
};

/** Referral tier labels (PRD §5.3). */
export const REFERRAL_TIERS: Record<
  ReferralTier,
  { label: string; help: string }
> = {
  inside: { label: "Inside", help: "Same Alliance" },
  outside: { label: "Outside", help: "Another Alliance" },
  tier3: { label: "Tier 3", help: "External network" },
};

/** Statuses a referral can be moved to from the slip detail screen. */
export const REFERRAL_STATUS_OPTIONS: { value: ReferralStatus; label: string }[] =
  [
    { value: "no_response", label: "No Response" },
    { value: "got_the_business", label: "Got The Business" },
    { value: "did_not_get_the_business", label: "Did Not Get The Business" },
    { value: "not_a_good_fit", label: "Not A Good Fit" },
    { value: "confidential", label: "Confidential" },
  ];

/** Human labels for every referral status (for chips). */
export const REFERRAL_STATUS_LABELS: Record<ReferralStatus, string> = {
  open: "Open",
  told_them_you_would_call: "Told them you'd call",
  given_your_card: "Gave your card",
  no_response: "No Response",
  got_the_business: "Got The Business",
  did_not_get_the_business: "Didn't Get The Business",
  not_a_good_fit: "Not A Good Fit",
  confidential: "Confidential",
};

/** Initial-status choices presented on the referral create form. */
export const REFERRAL_INITIAL_STATUS: { value: ReferralStatus; label: string }[] =
  [
    { value: "told_them_you_would_call", label: "Told them you would call" },
    { value: "given_your_card", label: "Gave them your card" },
  ];

export const STAT_PERIODS: { value: StatPeriod; label: string }[] = [
  { value: "6m", label: "6 Months" },
  { value: "12m", label: "12 Months" },
  { value: "lifetime", label: "Lifetime" },
];
