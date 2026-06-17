import { useCurrentUser, useMembers, useRoster } from "@/hooks/useMembers";

/** Members the signed-in user can pick as a slip counterpart. */
export function useRosterOptions(scope: "alliance" | "all" = "alliance") {
  const { data: me } = useCurrentUser();
  const roster = useRoster(scope === "alliance" ? me?.allianceId : undefined);
  const all = useMembers();
  const source = scope === "alliance" ? roster.data : all.data;
  const options = (source ?? [])
    .filter((m) => m.id !== me?.id)
    .map((m) => ({ id: m.id, label: `${m.name} · ${m.classification}` }));
  return { options, isLoading: scope === "alliance" ? roster.isLoading : all.isLoading };
}
