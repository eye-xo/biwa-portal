import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, UserPlus } from "lucide-react";
import { ANNUAL_FEE } from "@/lib/constants";
import { formatINR } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function VisitorsHubPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Grow the Alliance"
        title="Visitors"
        description="Bring quality guests to your next meeting."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <HubCard
          to="/visitors/invite"
          icon={UserPlus}
          title="Invite to my Alliance"
          description="Send a guest invitation by email, SMS, or a shareable link."
        />
        <HubCard
          to="/visitors/register"
          icon={CalendarCheck}
          title="Register a Visit"
          description="Register yourself or a guest for an upcoming meeting."
        />
      </div>

      <Card className="bg-ivory/60 p-card-sm">
        <h2 className="font-display text-h4 text-ink">Visitor policy</h2>
        <ul className="mt-2 space-y-1.5 text-body text-body-2">
          <li>· A visitor may attend up to 2 meetings before applying to join.</li>
          <li>· One member per business category is admitted per Alliance.</li>
          <li>· Annual membership is {formatINR(ANNUAL_FEE)} per year.</li>
        </ul>
      </Card>
    </div>
  );
}

function HubCard({
  to,
  icon: Icon,
  title,
  description,
}: {
  to: string;
  icon: typeof UserPlus;
  title: string;
  description: string;
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col rounded-card border border-line bg-paper p-card-sm transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <span className="inline-flex size-11 items-center justify-center rounded-full bg-ivory-2 text-gold-2">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-display text-h3 text-ink group-hover:text-gold-2">
        {title}
      </h2>
      <p className="mt-1.5 flex-1 text-body text-body-mute">{description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-small font-semibold text-gold-2">
        Continue <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}
