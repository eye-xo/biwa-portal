import { format, parseISO } from "date-fns";
import { Eye, MapPin, Mic, UserPlus, Video } from "lucide-react";
import { formatINRCompact } from "@/lib/format";
import type { Meeting } from "@/types";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/shared/Eyebrow";

export function NextMeetingCard({ meeting }: { meeting: Meeting | null }) {
  if (!meeting) {
    return (
      <Card className="p-card-sm">
        <Eyebrow>Next Meeting</Eyebrow>
        <p className="mt-2 text-body text-body-mute">
          No upcoming meeting scheduled.
        </p>
      </Card>
    );
  }

  const date = parseISO(meeting.date);

  return (
    <Card className="p-card-sm">
      <div className="flex items-center justify-between">
        <Eyebrow>Next Meeting</Eyebrow>
        <Eye className="size-4 text-body-mute" aria-hidden="true" />
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-h1 leading-none text-ink">
          {format(date, "d")}
        </span>
        <span className="font-display text-h3 italic text-gold">
          {format(date, "MMM")}
        </span>
        <span className="ml-1 text-body text-body-2">
          {format(date, "EEEE · h:mm a")}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-body-2">
        <span className="inline-flex items-center gap-1.5">
          {meeting.type === "online" ? (
            <Video className="size-4 text-gold-2" />
          ) : (
            <MapPin className="size-4 text-gold-2" />
          )}
          {meeting.location}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        <Stat
          label="Alliance closed"
          value={formatINRCompact(meeting.chapterTotalClosedBusiness)}
        />
        <Stat
          icon={<Mic className="size-3.5" />}
          label="Speakers"
          value={meeting.speakerMemberIds.length}
        />
        <Stat
          icon={<UserPlus className="size-3.5" />}
          label="Visitors"
          value={meeting.expectedVisitorCount}
        />
      </div>
    </Card>
  );
}

function Stat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <p className="font-display text-h3 leading-none text-ink">{value}</p>
      <p className="mt-1 inline-flex items-center gap-1 text-small text-body-mute">
        {icon}
        {label}
      </p>
    </div>
  );
}
