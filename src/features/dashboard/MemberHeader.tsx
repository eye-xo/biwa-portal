import { CalendarClock } from "lucide-react";
import { formatDate } from "@/lib/format";
import { useAlliances } from "@/hooks/useAlliances";
import type { Member } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import type { BadgeTone } from "@/components/ui/Badge";

const STATUS_TONE: Record<Member["status"], BadgeTone> = {
  active: "success",
  pending: "gold",
  lapsed: "danger",
  expired: "danger",
};

export function MemberHeader({ member }: { member: Member }) {
  const { data: alliances } = useAlliances();
  const alliance = alliances?.find((a) => a.id === member.allianceId);

  return (
    <div className="flex flex-col gap-4 rounded-card border border-line bg-ink p-card-sm text-cream sm:flex-row sm:items-center">
      <Avatar name={member.name} src={member.avatarUrl} size="xl" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-h2 text-cream">{member.name}</h1>
          <Badge tone={STATUS_TONE[member.status]}>{member.status}</Badge>
        </div>
        <p className="mt-1 text-body text-mist">
          {member.classification}
          {alliance && (
            <>
              {" · "}
              <span className="text-cream">{alliance.name} Alliance</span>
            </>
          )}
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-small text-mist">
          <CalendarClock className="size-4" aria-hidden="true" />
          Membership renews {formatDate(member.renewalDueAt)}
        </p>
      </div>
      <div className="shrink-0 rounded-card border border-line-ink bg-ink-2 px-5 py-3 text-center">
        <p className="text-eyebrow uppercase tracking-wide text-mist">
          Credibility
        </p>
        <p className="mt-1 font-display text-h1 leading-none text-gold">
          {member.credibilityScore}
        </p>
      </div>
    </div>
  );
}
