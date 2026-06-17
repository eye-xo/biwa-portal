import {
  ArrowLeftRight,
  GraduationCap,
  HandCoins,
  Send,
  type LucideIcon,
} from "lucide-react";
import type { Slip, SlipType } from "@/types";

export const SLIP_ICONS: Record<SlipType, LucideIcon> = {
  referral: Send,
  closed_business: HandCoins,
  learning_credit: GraduationCap,
  one_to_one: ArrowLeftRight,
};

/** The other member involved in a slip (recipient / thanked / met-with), if any. */
export function counterpartId(slip: Slip): string | null {
  switch (slip.type) {
    case "referral":
    case "closed_business":
      return slip.toMemberId;
    case "one_to_one":
      return slip.withMemberId;
    case "learning_credit":
      return null;
  }
}
