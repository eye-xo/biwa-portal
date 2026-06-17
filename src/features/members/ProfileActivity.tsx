import { useState } from "react";
import { Quote } from "lucide-react";
import { timeAgo } from "@/lib/format";
import { useMemberSlips } from "@/hooks/useSlips";
import { useMemberTestimonials } from "@/hooks/useCommunity";
import { useMemberLookup } from "@/hooks/useMembers";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { SlipCard } from "@/components/shared/SlipCard";

/** Recent slip activity for a member, honouring the closed-business privacy rule. */
export function ProfileRecentActivity({
  memberId,
  hideCounterpartNames,
}: {
  memberId: string;
  hideCounterpartNames: boolean;
}) {
  const { data: slips, isLoading } = useMemberSlips(memberId);
  if (isLoading) return <Skeleton className="h-40 w-full" />;
  if (!slips?.length) return null;

  return (
    <section>
      <h2 className="mb-3 font-display text-h3 text-ink">Recent Activity</h2>
      <div className="flex flex-col gap-3">
        {slips.map((s) => (
          <SlipCard key={s.id} slip={s} hideCounterpartName={hideCounterpartNames} />
        ))}
      </div>
    </section>
  );
}

/** Testimonials received by a member, with a "see more" toggle. */
export function ProfileTestimonials({ memberId }: { memberId: string }) {
  const { data: testimonials, isLoading } = useMemberTestimonials(memberId);
  const lookup = useMemberLookup();
  const [expanded, setExpanded] = useState(false);

  if (isLoading) return <Skeleton className="h-32 w-full" />;
  if (!testimonials?.length) return null;

  const shown = expanded ? testimonials : testimonials.slice(0, 2);

  return (
    <section>
      <h2 className="mb-3 font-display text-h3 text-ink">Testimonials</h2>
      <div className="flex flex-col gap-3">
        {shown.map((t) => {
          const author = lookup(t.fromMemberId);
          return (
            <Card key={t.id} className="p-card-sm">
              <Quote className="size-5 text-gold" aria-hidden="true" />
              <p className="mt-2 text-body text-body-2">{t.body}</p>
              <p className="mt-3 text-small font-semibold text-ink">
                {author?.name ?? "A member"}
                {author && (
                  <span className="font-normal text-body-mute">
                    {" "}· {author.company}
                  </span>
                )}
              </p>
              <p className="text-small text-body-mute">{timeAgo(t.createdAt)}</p>
            </Card>
          );
        })}
      </div>
      {testimonials.length > 2 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 text-small font-semibold text-gold-2 hover:text-gold"
        >
          {expanded ? "See less" : `See all ${testimonials.length}`}
        </button>
      )}
    </section>
  );
}
