import { Link } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { CalendarDays, MapPin } from "lucide-react";
import { useEvents } from "@/hooks/useCommunity";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonList } from "@/components/ui/Skeleton";

export function EventsTab() {
  const { data: events, isLoading } = useEvents();
  if (isLoading) return <SkeletonList rows={4} />;
  if (!events?.length)
    return <EmptyState icon={CalendarDays} title="No upcoming events" />;

  return (
    <div className="flex flex-col gap-3">
      {events.map((e) => {
        const start = parseISO(e.startAt);
        return (
          <Link
            key={e.id}
            to={`/community/events/${e.id}`}
            className="group flex items-center gap-4 rounded-card border border-line bg-paper p-card-sm transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-card bg-ink text-cream">
              <span className="font-display text-h3 leading-none text-gold">
                {format(start, "d")}
              </span>
              <span className="text-[0.625rem] uppercase tracking-wide text-mist">
                {format(start, "MMM")}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-display text-h4 text-ink group-hover:text-gold-2">
                {e.title}
              </h3>
              <p className="mt-0.5 inline-flex items-center gap-1 text-small text-body-mute">
                <MapPin className="size-3.5" /> {e.location}
              </p>
            </div>
            <Badge tone="neutral">{e.type}</Badge>
          </Link>
        );
      })}
    </div>
  );
}
