import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MessageSquare, Users } from "lucide-react";
import { timeAgo } from "@/lib/format";
import { useGroup, useGroupPosts } from "@/hooks/useCommunity";
import { useMemberLookup } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";

export function GroupDetailPage() {
  const { groupId } = useParams();
  const { data: group, isLoading } = useGroup(groupId);
  const { data: posts } = useGroupPosts(groupId);
  const lookup = useMemberLookup();

  if (isLoading) return <Skeleton className="h-72 w-full" />;
  if (!group) return <EmptyState title="Group not found" />;

  return (
    <div className="space-y-5">
      <Link
        to="/community"
        className="inline-flex items-center gap-1.5 text-small font-semibold text-body-mute hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Community
      </Link>

      <Card className="p-card-sm">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-h2 text-ink">{group.name}</h1>
          <Badge tone="neutral">{group.type}</Badge>
          <Badge tone={group.accessType === "private" ? "gold" : "neutral"}>
            {group.accessType}
          </Badge>
        </div>
        <p className="mt-2 text-body text-body-2">{group.description}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-small text-body-mute">
          <Users className="size-4" /> {group.memberCount} members · {group.language}
        </p>
      </Card>

      <section>
        <h2 className="mb-3 font-display text-h3 text-ink">Discussion</h2>
        {!posts?.length ? (
          <EmptyState icon={MessageSquare} title="No posts yet" />
        ) : (
          <div className="flex flex-col gap-3">
            {posts.map((p) => {
              const author = lookup(p.authorMemberId);
              return (
                <Card key={p.id} className="p-card-sm">
                  <div className="flex items-center gap-2">
                    <Avatar name={author?.name ?? "?"} src={author?.avatarUrl} size="sm" />
                    <span className="text-small font-semibold text-ink">
                      {author?.name}
                    </span>
                    <span className="text-small text-body-mute">
                      · {timeAgo(p.createdAt)}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-h4 text-ink">{p.title}</h3>
                  <p className="mt-1 text-body text-body-2">{p.body}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-small text-body-mute">
                    <MessageSquare className="size-3.5" /> {p.commentCount} comments
                  </p>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
