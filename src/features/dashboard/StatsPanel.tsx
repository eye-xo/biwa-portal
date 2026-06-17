import { useState } from "react";
import { formatINR } from "@/lib/format";
import type { StatBlock, StatPeriod } from "@/types";
import { Card } from "@/components/ui/Card";
import { PeriodToggle } from "@/components/shared/PeriodToggle";

export function StatsPanel({
  stats,
}: {
  stats: Record<StatPeriod, StatBlock>;
}) {
  const [period, setPeriod] = useState<StatPeriod>("6m");
  const s = stats[period];

  const items: { label: string; value: string | number }[] = [
    { label: "One-to-Ones", value: s.oneToOnes },
    { label: "Referrals Given", value: s.referralsGiven },
    { label: "Referrals Received", value: s.referralsReceived },
    { label: "Closed Business Given", value: s.closedBusinessGivenCount },
    { label: "Revenue Received", value: formatINR(s.revenueReceived) },
    { label: "Visitors", value: s.visitors },
    { label: "Learning Credits", value: s.learningCredits },
  ];

  return (
    <Card className="p-card-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-h3 text-ink">Performance</h2>
        <PeriodToggle value={period} onChange={setPeriod} />
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.label}>
            <dd className="font-display text-h2 leading-none text-ink">
              {it.value}
            </dd>
            <dt className="mt-1.5 text-small text-body-mute">{it.label}</dt>
          </div>
        ))}
      </dl>
    </Card>
  );
}
