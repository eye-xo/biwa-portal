import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Globe, Send, Share2, UserPlus } from "lucide-react";
import { useAlliances } from "@/hooks/useAlliances";
import { useCurrentUser, useMember } from "@/hooks/useMembers";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { GainsSection } from "./GainsSection";
import { TopsSection } from "./TopsSection";
import { ProfileRecentActivity, ProfileTestimonials } from "./ProfileActivity";

export function MemberProfilePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { data: member, isLoading } = useMember(slug);
  const { data: me } = useCurrentUser();
  const { data: alliances } = useAlliances();

  if (isLoading) return <Skeleton className="h-96 w-full" />;
  if (!member)
    return <EmptyState title="Member not found" description="This profile may have moved." />;

  const alliance = alliances?.find((a) => a.id === member.allianceId);
  const sameAlliance = me?.allianceId === member.allianceId;
  const isSelf = me?.id === member.id;

  function share() {
    const url = `${window.location.origin}/members/${member!.slug}`;
    void navigator.clipboard?.writeText(url);
    toast.success("Link copied", "Profile link is on your clipboard.");
  }

  return (
    <div className="space-y-6">
      <Link
        to="/members"
        className="inline-flex items-center gap-1.5 text-small font-semibold text-body-mute hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Directory
      </Link>

      {/* Header */}
      <Card className="overflow-hidden">
        <div className="bg-ink p-card-sm text-cream">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar name={member.name} src={member.avatarUrl} size="xl" />
            <div className="min-w-0 flex-1">
              <Eyebrow>
                {member.classification}
                {alliance && ` · ${alliance.name} Alliance`}
              </Eyebrow>
              <h1 className="mt-1.5 font-display text-h2 text-cream">{member.name}</h1>
              <p className="text-body text-mist">
                {member.company} · {member.specialty}
              </p>
            </div>
            <div className="shrink-0 text-center">
              <p className="text-eyebrow uppercase tracking-wide text-mist">Credibility</p>
              <p className="font-display text-h1 leading-none text-gold">
                {member.credibilityScore}
              </p>
            </div>
          </div>
        </div>
        {!isSelf && (
          <div className="flex flex-wrap gap-2 p-card-sm">
            <Button onClick={() => navigate(`/slips/new/referral?to=${member.id}`)}>
              <Send className="size-4" /> Refer
            </Button>
            <Button variant="secondary" onClick={() => toast.info("Request sent", "Connection request sent.")}>
              <UserPlus className="size-4" /> Connect
            </Button>
            <Button variant="ghost" onClick={share}>
              <Share2 className="size-4" /> Share
            </Button>
          </div>
        )}
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Business */}
        <Card as="section" className="p-card-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-h3 text-ink">My Business</h2>
            <Badge tone="success">{member.status}</Badge>
          </div>
          <p className="mt-3 text-body text-body-2">{member.businessDescription}</p>
          {member.website && (
            <a
              href={member.website}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-small font-semibold text-gold-2 hover:text-gold"
            >
              <Globe className="size-4" /> {member.website.replace(/^https?:\/\//, "")}
            </a>
          )}
          {member.services.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {member.services.map((s) => (
                <Badge key={s} tone="neutral">
                  {s}
                </Badge>
              ))}
            </div>
          )}
        </Card>

        <GainsSection gains={member.gains} />
        <TopsSection tops={member.tops} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ProfileTestimonials memberId={member.id} />
        <ProfileRecentActivity
          memberId={member.id}
          hideCounterpartNames={!sameAlliance && !isSelf}
        />
      </div>
    </div>
  );
}
