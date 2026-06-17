import type { TopsProfile } from "@/types";
import { Card } from "@/components/ui/Card";

export function TopsSection({ tops }: { tops: TopsProfile }) {
  const rows: { label: string; value?: string }[] = [
    { label: "Ideal Referral", value: tops.idealReferral },
    { label: "Top Product", value: tops.topProduct },
    { label: "Top Problem Solved", value: tops.topProblemSolved },
    { label: "Favourite Story", value: tops.favouriteStory },
    { label: "Ideal Referral Partner", value: tops.idealReferralPartner },
  ];

  return (
    <Card as="section" className="p-card-sm">
      <h2 className="font-display text-h3 text-ink">TOPS Profile</h2>
      <dl className="mt-4 space-y-3.5">
        {rows
          .filter((r) => r.value)
          .map((r) => (
            <div key={r.label}>
              <dt className="text-small font-semibold text-body-mute">{r.label}</dt>
              <dd className="mt-0.5 text-body text-body-2">{r.value}</dd>
            </div>
          ))}
      </dl>
    </Card>
  );
}
