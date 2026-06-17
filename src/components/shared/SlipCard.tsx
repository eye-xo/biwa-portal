import { Link } from "react-router-dom";
import {
  REFERRAL_STATUS_LABELS,
  REFERRAL_TIERS,
  SLIP_TYPES,
} from "@/lib/constants";
import { formatINR, timeAgo } from "@/lib/format";
import { useMemberLookup } from "@/hooks/useMembers";
import type { Slip } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { SLIP_ICONS, counterpartId } from "./slipMeta";

/**
 * One activity-feed row. Renders any of the four slip types via a type switch.
 * `hideCounterpartName` enforces the closed-business privacy rule (PRD §6) when
 * viewing slips of a member outside your Alliance.
 */
export function SlipCard({
  slip,
  hideCounterpartName,
}: {
  slip: Slip;
  hideCounterpartName?: boolean;
}) {
  const lookup = useMemberLookup();
  const Icon = SLIP_ICONS[slip.type];
  const otherId = counterpartId(slip);
  const otherName = otherId
    ? hideCounterpartName
      ? "Confidential"
      : (lookup(otherId)?.name ?? "A member")
    : null;

  let headline = "";
  if (slip.type === "closed_business") headline = formatINR(slip.amount);
  else if (slip.type === "referral") headline = `Referral · ${slip.contact.name}`;
  else if (slip.type === "one_to_one") headline = slip.topicsOfConversation;
  else headline = slip.creditType;

  return (
    <Link
      to={`/slips/${slip.id}`}
      className="group flex items-start gap-3.5 rounded-card border border-line bg-paper p-4 transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ivory-2 text-gold-2">
        <Icon className="size-[18px]" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-small font-semibold text-ink">
            {SLIP_TYPES[slip.type].label}
            {otherName && (
              <span className="font-normal text-body-mute"> · {otherName}</span>
            )}
          </p>
          <span className="shrink-0 text-small text-body-mute">
            {timeAgo(slip.createdAt)}
          </span>
        </div>
        <p className="mt-0.5 truncate text-body text-body-2">{headline}</p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {"referralType" in slip && (
            <Badge tone="neutral">{REFERRAL_TIERS[slip.referralType].label}</Badge>
          )}
          {slip.type === "referral" && (
            <Badge
              tone={
                slip.referralStatus === "got_the_business" ? "success" : "gold"
              }
            >
              {REFERRAL_STATUS_LABELS[slip.referralStatus]}
            </Badge>
          )}
          {slip.type === "closed_business" && (
            <Badge tone="neutral">
              {slip.businessType === "new" ? "New" : "Repeat"}
            </Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
