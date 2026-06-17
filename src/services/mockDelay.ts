import { MOCK_LATENCY } from "@/lib/constants";

/**
 * Simulate network latency so loading states are visible and Phase-2 behaviour
 * (real HTTP) matches. Uses a fixed-ish window; varied by call to feel organic.
 */
export function mockDelay(ms?: number): Promise<void> {
  const { min, max } = MOCK_LATENCY;
  const delay = ms ?? min + Math.floor((max - min) * 0.6);
  return new Promise((resolve) => setTimeout(resolve, delay));
}
