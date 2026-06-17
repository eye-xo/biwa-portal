import { Bell } from "lucide-react";
import { cn } from "@/lib/cn";
import { timeAgo } from "@/lib/format";
import {
  useMarkAllNotificationsRead,
  useNotifications,
} from "@/hooks/useNotifications";
import { useMemberLookup } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonList } from "@/components/ui/Skeleton";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function NotificationsPage() {
  const { data: items, isLoading } = useNotifications();
  const markAll = useMarkAllNotificationsRead();
  const lookup = useMemberLookup();
  const hasUnread = items?.some((n) => !n.read);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Activity"
        title="Notifications"
        action={
          hasUnread ? (
            <Button variant="secondary" size="sm" onClick={() => markAll.mutate()}>
              Mark all read
            </Button>
          ) : undefined
        }
      />

      {isLoading ? (
        <SkeletonList rows={5} />
      ) : !items?.length ? (
        <EmptyState icon={Bell} title="You're all caught up" />
      ) : (
        <div className="flex flex-col gap-2">
          {items.map((n) => {
            const actor = n.actorMemberId ? lookup(n.actorMemberId) : undefined;
            return (
              <Card
                key={n.id}
                className={cn(
                  "flex items-start gap-3 p-4",
                  !n.read && "border-gold/40 bg-gold-3/10",
                )}
              >
                {actor ? (
                  <Avatar name={actor.name} src={actor.avatarUrl} size="md" />
                ) : (
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-ivory-2 text-gold-2">
                    <Bell className="size-4" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-body text-body">{n.message}</p>
                  <p className="mt-0.5 text-small text-body-mute">
                    {timeAgo(n.createdAt)}
                  </p>
                </div>
                {!n.read && (
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-gold" />
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
