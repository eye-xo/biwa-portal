import { useCallback } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { memberService } from "@/services/memberService";
import type { Member } from "@/types";
import { qk } from "./queryKeys";

export function useMembers() {
  return useQuery({ queryKey: qk.members, queryFn: memberService.list });
}

export function useRoster(allianceId: string | undefined) {
  return useQuery({
    queryKey: qk.roster(allianceId ?? ""),
    queryFn: () => memberService.listByAlliance(allianceId!),
    enabled: !!allianceId,
  });
}

export function useMemberSearch(query: string) {
  return useQuery({
    queryKey: qk.memberSearch(query),
    queryFn: () => memberService.search(query),
  });
}

export function useMember(slug: string | undefined) {
  return useQuery({
    queryKey: qk.member(slug ?? ""),
    queryFn: () => memberService.getBySlug(slug!),
    enabled: !!slug,
  });
}

export function useCurrentUser() {
  return useQuery({
    queryKey: qk.currentUser,
    queryFn: memberService.getCurrentUser,
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<Member>) => memberService.updateProfile(patch),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.currentUser });
      qc.invalidateQueries({ queryKey: ["member"] });
      qc.invalidateQueries({ queryKey: qk.members });
    },
  });
}

/**
 * A stable resolver from member id → Member, backed by the cached members list.
 * Lets list rows (SlipCard, notifications) display names without a fetch each.
 */
export function useMemberLookup() {
  const { data } = useMembers();
  return useCallback(
    (id: string): Member | undefined => data?.find((m) => m.id === id),
    [data],
  );
}
