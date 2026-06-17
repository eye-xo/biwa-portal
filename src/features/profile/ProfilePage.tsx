import { Link } from "react-router-dom";
import { Pencil, Settings } from "lucide-react";
import { formatMonth } from "@/lib/format";
import { useAlliances } from "@/hooks/useAlliances";
import { useCurrentUser } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { GainsSection } from "@/features/members/GainsSection";
import { TopsSection } from "@/features/members/TopsSection";

export function ProfilePage() {
  const { data: me, isLoading } = useCurrentUser();
  const { data: alliances } = useAlliances();

  if (isLoading || !me) return <Skeleton className="h-96 w-full" />;
  const alliance = alliances?.find((a) => a.id === me.allianceId);

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-4 bg-ink p-card-sm text-cream sm:flex-row sm:items-center">
          <Avatar name={me.name} src={me.avatarUrl} size="xl" />
          <div className="min-w-0 flex-1">
            <Eyebrow>{me.classification}{alliance && ` · ${alliance.name} Alliance`}</Eyebrow>
            <h1 className="mt-1.5 font-display text-h2 text-cream">{me.name}</h1>
            <p className="text-body text-mist">
              {me.company} · Member since {formatMonth(me.joinedAt)}
            </p>
          </div>
          <div className="flex gap-2">
            <Link to={`/members/${me.slug}`} className={buttonClasses({ variant: "ghost-cream", size: "sm" })}>
              View public profile
            </Link>
            <Link to="/settings" className={buttonClasses({ variant: "ghost-cream", size: "sm" })}>
              <Settings className="size-4" /> Settings
            </Link>
          </div>
        </div>
      </Card>

      <Card as="section" className="p-card-sm">
        <h2 className="font-display text-h3 text-ink">My Business</h2>
        <p className="mt-3 text-body text-body-2">{me.businessDescription}</p>
        {me.services.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {me.services.map((s) => (
              <Badge key={s} tone="neutral">
                {s}
              </Badge>
            ))}
          </div>
        )}
      </Card>

      <div className="space-y-3">
        <EditLink to="/profile/gains" label="Edit GAINS" />
        <GainsSection gains={me.gains} />
      </div>

      <div className="space-y-3">
        <EditLink to="/profile/tops" label="Edit TOPS" />
        <TopsSection tops={me.tops} />
      </div>
    </div>
  );
}

function EditLink({ to, label }: { to: string; label: string }) {
  return (
    <div className="flex justify-end">
      <Link
        to={to}
        className="inline-flex items-center gap-1.5 text-small font-semibold text-gold-2 hover:text-gold"
      >
        <Pencil className="size-3.5" /> {label}
      </Link>
    </div>
  );
}
