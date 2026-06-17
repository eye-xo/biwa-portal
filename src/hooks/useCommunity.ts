import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { communityService } from "@/services/communityService";
import type { ConnectionStatus } from "@/types";
import { qk } from "./queryKeys";

// ── Groups ──
export function useGroups() {
  return useQuery({ queryKey: qk.groups, queryFn: communityService.listGroups });
}
export function useGroup(id: string | undefined) {
  return useQuery({
    queryKey: qk.group(id ?? ""),
    queryFn: () => communityService.getGroup(id!),
    enabled: !!id,
  });
}
export function useGroupPosts(id: string | undefined) {
  return useQuery({
    queryKey: qk.groupPosts(id ?? ""),
    queryFn: () => communityService.listGroupPosts(id!),
    enabled: !!id,
  });
}

// ── Events ──
export function useEvents() {
  return useQuery({ queryKey: qk.events, queryFn: communityService.listEvents });
}
export function useEvent(id: string | undefined) {
  return useQuery({
    queryKey: qk.event(id ?? ""),
    queryFn: () => communityService.getEvent(id!),
    enabled: !!id,
  });
}

// ── Connections ──
export function useConnections() {
  return useQuery({
    queryKey: qk.connections,
    queryFn: communityService.listConnections,
  });
}
export function useConnectionRequests() {
  return useQuery({
    queryKey: qk.connectionRequests,
    queryFn: communityService.listConnectionRequests,
  });
}
export function useResolveRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: Exclude<ConnectionStatus, "pending">;
    }) => communityService.resolveRequest(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.connectionRequests });
      qc.invalidateQueries({ queryKey: qk.connections });
    },
  });
}

// ── Testimonials ──
export function useMemberTestimonials(memberId: string | undefined) {
  return useQuery({
    queryKey: qk.memberTestimonials(memberId ?? ""),
    queryFn: () => communityService.listForMember(memberId!),
    enabled: !!memberId,
  });
}
export function useGivenTestimonials() {
  return useQuery({
    queryKey: qk.testimonialsGiven,
    queryFn: communityService.listGiven,
  });
}
export function useReceivedTestimonials() {
  return useQuery({
    queryKey: qk.testimonialsReceived,
    queryFn: communityService.listReceived,
  });
}
function useTestimonialInvalidation() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: qk.testimonialsGiven });
    qc.invalidateQueries({ queryKey: qk.testimonialsReceived });
    qc.invalidateQueries({ queryKey: ["member"] });
  };
}
export function useCreateTestimonial() {
  const invalidate = useTestimonialInvalidation();
  return useMutation({
    mutationFn: ({ toMemberId, body }: { toMemberId: string; body: string }) =>
      communityService.createTestimonial(toMemberId, body),
    onSuccess: invalidate,
  });
}
export function useSetTestimonialDisplay() {
  const invalidate = useTestimonialInvalidation();
  return useMutation({
    mutationFn: ({ id, display }: { id: string; display: boolean }) =>
      communityService.setTestimonialDisplay(id, display),
    onSuccess: invalidate,
  });
}
export function useDeleteTestimonial() {
  const invalidate = useTestimonialInvalidation();
  return useMutation({
    mutationFn: (id: string) => communityService.deleteTestimonial(id),
    onSuccess: invalidate,
  });
}
