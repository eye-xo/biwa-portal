import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { useAlliances } from "@/hooks/useAlliances";
import { useCurrentUser, useMemberSearch, useRoster } from "@/hooks/useMembers";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { SkeletonList } from "@/components/ui/Skeleton";
import { Tabs } from "@/components/ui/Tabs";
import { MemberCard } from "@/components/shared/MemberCard";
import { SectionHeader } from "@/components/shared/SectionHeader";

type Scope = "roster" | "worldwide";

export function MembersPage() {
  const [scope, setScope] = useState<Scope>("roster");
  const [query, setQuery] = useState("");
  const { data: me } = useCurrentUser();
  const { data: alliances } = useAlliances();

  const roster = useRoster(me?.allianceId);
  const worldwide = useMemberSearch(query);

  const allianceName = useMemo(() => {
    const map = new Map(alliances?.map((a) => [a.id, a.name]));
    return (id: string) => map.get(id) ?? "";
  }, [alliances]);

  const q = query.trim().toLowerCase();
  const rosterFiltered = roster.data?.filter((m) =>
    `${m.name} ${m.classification} ${m.specialty} ${m.company}`
      .toLowerCase()
      .includes(q),
  );

  const isLoading = scope === "roster" ? roster.isLoading : worldwide.isLoading;
  const list = scope === "roster" ? rosterFiltered : worldwide.data;

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Directory"
        title="Members"
        description="Your Alliance roster and the wider BIWA network."
      />

      <Tabs<Scope>
        items={[
          { value: "roster", label: "Alliance Roster" },
          { value: "worldwide", label: "Worldwide Search" },
        ]}
        value={scope}
        onChange={setScope}
      />

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-body-mute" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            scope === "roster"
              ? "Search your Alliance…"
              : "Search by name, category or specialty…"
          }
          className="pl-9"
          aria-label="Search members"
        />
      </div>

      {isLoading ? (
        <SkeletonList rows={6} />
      ) : !list?.length ? (
        <EmptyState
          icon={Users}
          title="No members found"
          description="Try a different search term."
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {list.map((m) => (
            <MemberCard
              key={m.id}
              member={m}
              allianceName={scope === "worldwide" ? allianceName(m.allianceId) : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
