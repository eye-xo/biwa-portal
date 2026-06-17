import { Link, useParams } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react";
import { formatINR } from "@/lib/format";
import { useEvent } from "@/hooks/useCommunity";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";

export function EventDetailPage() {
  const { eventId } = useParams();
  const { data: event, isLoading } = useEvent(eventId);
  const toast = useToast();

  if (isLoading) return <Skeleton className="h-72 w-full" />;
  if (!event) return <EmptyState title="Event not found" />;

  const start = parseISO(event.startAt);
  const end = parseISO(event.endAt);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        to="/community"
        className="inline-flex items-center gap-1.5 text-small font-semibold text-body-mute hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Community
      </Link>

      <Card className="p-card-sm">
        <Badge tone="gold">{event.type}</Badge>
        <h1 className="mt-3 font-display text-h2 text-ink">{event.title}</h1>

        <dl className="mt-4 space-y-2.5 text-body text-body-2">
          <Row icon={CalendarDays}>{format(start, "EEEE, d MMMM yyyy")}</Row>
          <Row icon={Clock}>
            {format(start, "h:mm a")} – {format(end, "h:mm a")}
          </Row>
          <Row icon={MapPin}>{event.location}</Row>
        </dl>

        <p className="mt-4 border-t border-line pt-4 text-body text-body-2">
          {event.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-small text-body-mute">
          <span>
            Members:{" "}
            <span className="font-semibold text-ink">
              {event.costMembers ? formatINR(event.costMembers) : "Free"}
            </span>
          </span>
          {typeof event.costNonMembers === "number" && (
            <span>
              Non-members:{" "}
              <span className="font-semibold text-ink">
                {event.costNonMembers ? formatINR(event.costNonMembers) : "Free"}
              </span>
            </span>
          )}
        </div>

        <div className="mt-5">
          <Button onClick={() => toast.success("Registered", "See you there!")}>
            Register
          </Button>
        </div>
      </Card>
    </div>
  );
}

function Row({
  icon: Icon,
  children,
}: {
  icon: typeof MapPin;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="size-4 text-gold-2" aria-hidden="true" />
      {children}
    </div>
  );
}
