import { Link } from "react-router-dom";
import { Lock, MessageSquare, Users } from "lucide-react";
import { timeAgo } from "@/lib/format";
import { useGroups } from "@/hooks/useCommunity";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonList } from "@/components/ui/Skeleton";

export function GroupsTab() {
  const { data: groups, isLoading } = useGroups();
  if (isLoading) return <SkeletonList rows={4} />;
  if (!groups?.length)
    return <EmptyState icon={Users} title="No groups yet" />;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {groups.map((g) => (
        <Link
          key={g.id}
          to={`/community/groups/${g.id}`}
          className="group flex flex-col rounded-card border border-line bg-paper p-card-sm transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <div className="flex items-center gap-2">
            <h3 className="font-display text-h4 text-ink group-hover:text-gold-2">
              {g.name}
            </h3>
            {g.accessType === "private" && (
              <Lock className="size-3.5 text-body-mute" aria-hidden="true" />
            )}
          </div>
          <p className="mt-1.5 flex-1 text-small text-body-mute">{g.description}</p>
          <div className="mt-3 flex items-center gap-3 text-small text-body-mute">
            <Badge tone="neutral">{g.type}</Badge>
            <span className="inline-flex items-center gap-1">
              <Users className="size-3.5" /> {g.memberCount}
            </span>
            {g.lastPostAt && (
              <span className="inline-flex items-center gap-1">
                <MessageSquare className="size-3.5" /> {timeAgo(g.lastPostAt)}
              </span>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
