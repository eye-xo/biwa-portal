import { useState } from "react";
import { Sparkles } from "lucide-react";
import { formatDate } from "@/lib/format";
import { useTips } from "@/hooks/useNotifications";
import type { Tip } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SkeletonList } from "@/components/ui/Skeleton";
import { Tabs } from "@/components/ui/Tabs";
import { SectionHeader } from "@/components/shared/SectionHeader";

type Filter = "all" | Tip["category"];

export function TipsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const { data: tips, isLoading } = useTips();

  const list =
    filter === "all" ? tips : tips?.filter((t) => t.category === filter);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Grow"
        title="Tips"
        description="Short reads to sharpen your networking."
      />

      <Tabs<Filter>
        items={[
          { value: "all", label: "All" },
          { value: "networking", label: "Networking" },
          { value: "membership", label: "Membership" },
          { value: "product", label: "Product" },
        ]}
        value={filter}
        onChange={setFilter}
      />

      {isLoading ? (
        <SkeletonList rows={4} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {list?.map((tip) => (
            <Card key={tip.id} className="p-card-sm">
              <div className="flex items-center justify-between">
                <Sparkles className="size-5 text-gold" aria-hidden="true" />
                <Badge tone="neutral">{tip.category}</Badge>
              </div>
              <h3 className="mt-3 font-display text-h4 text-ink">{tip.title}</h3>
              <p className="mt-1.5 text-body text-body-2">{tip.body}</p>
              <p className="mt-3 text-small text-body-mute">{formatDate(tip.date)}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
