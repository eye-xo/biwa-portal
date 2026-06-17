import { useState } from "react";
import { Inbox, Plus } from "lucide-react";
import { useFeed } from "@/hooks/useSlips";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonList } from "@/components/ui/Skeleton";
import { Tabs } from "@/components/ui/Tabs";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SlipCard } from "@/components/shared/SlipCard";
import { NewSlipMenu } from "./NewSlipMenu";

type Direction = "given" | "received";

export function SlipsFeedPage() {
  const [tab, setTab] = useState<Direction>("given");
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: slips, isLoading } = useFeed(tab);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Activity"
        title="Slips"
        description="Your referral ledger — given and received."
        action={
          <Button onClick={() => setMenuOpen(true)}>
            <Plus className="size-4" /> New Slip
          </Button>
        }
      />

      <Tabs<Direction>
        items={[
          { value: "given", label: "Given" },
          { value: "received", label: "Received" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {isLoading ? (
        <SkeletonList rows={5} />
      ) : !slips?.length ? (
        <EmptyState
          icon={Inbox}
          title={tab === "given" ? "No slips given yet" : "Nothing received yet"}
          description={
            tab === "given"
              ? "Record a referral or thank a member to start your ledger."
              : "When members refer you or log closed business, it appears here."
          }
          action={
            tab === "given" ? (
              <Button onClick={() => setMenuOpen(true)}>
                <Plus className="size-4" /> New Slip
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {slips.map((s) => (
            <SlipCard key={s.id} slip={s} />
          ))}
        </div>
      )}

      <NewSlipMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
