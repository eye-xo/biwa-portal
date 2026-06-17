import { Link } from "react-router-dom";
import { Building2, MapPin } from "lucide-react";
import type { Member } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";

/** Roster / search row. `allianceName` shown for worldwide results. */
export function MemberCard({
  member,
  allianceName,
}: {
  member: Member;
  allianceName?: string;
}) {
  return (
    <Link
      to={`/members/${member.slug}`}
      className="group flex items-start gap-3 rounded-card border border-line bg-paper p-3.5 transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:gap-4 sm:p-4"
    >
      <Avatar
        name={member.name}
        src={member.avatarUrl}
        size="lg"
        className="mt-0.5 size-12 sm:size-14"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="min-w-0 font-display text-h4 leading-snug text-ink group-hover:text-gold-2">
            {member.name}
          </p>
          <Badge tone="gold" className="mt-0.5 shrink-0">
            {member.credibilityScore}
          </Badge>
        </div>
        <p className="mt-0.5 line-clamp-2 text-small text-body-2">
          {member.classification} · {member.specialty}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-body-mute">
          <span className="inline-flex min-w-0 items-center gap-1">
            <Building2 className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{member.company}</span>
          </span>
          {allianceName && (
            <span className="inline-flex min-w-0 items-center gap-1">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{allianceName}</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
