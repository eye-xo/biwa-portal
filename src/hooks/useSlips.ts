import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { slipService } from "@/services/slipService";
import type {
  ClosedBusinessInput,
  LearningCreditInput,
  OneToOneInput,
  ReferralSlipInput,
  ReferralStatus,
} from "@/types";
import { qk } from "./queryKeys";

export function useFeed(direction: "given" | "received") {
  return useQuery({
    queryKey: qk.feed(direction),
    queryFn: () => slipService.listFeed(direction),
  });
}

export function useSlip(id: string | undefined) {
  return useQuery({
    queryKey: qk.slip(id ?? ""),
    queryFn: () => slipService.getById(id!),
    enabled: !!id,
  });
}

export function useMemberSlips(memberId: string | undefined) {
  return useQuery({
    queryKey: qk.memberSlips(memberId ?? ""),
    queryFn: () => slipService.listForMember(memberId!),
    enabled: !!memberId,
  });
}

/** Invalidate everything a new/changed slip can affect: feeds + dashboard counters. */
function useSlipInvalidation() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: qk.slips });
    qc.invalidateQueries({ queryKey: qk.dashboard });
    qc.invalidateQueries({ queryKey: ["member"] });
  };
}

export function useCreateReferral() {
  const invalidate = useSlipInvalidation();
  return useMutation({
    mutationFn: (input: ReferralSlipInput) => slipService.createReferral(input),
    onSuccess: invalidate,
  });
}

export function useCreateClosedBusiness() {
  const invalidate = useSlipInvalidation();
  return useMutation({
    mutationFn: (input: ClosedBusinessInput) =>
      slipService.createClosedBusiness(input),
    onSuccess: invalidate,
  });
}

export function useCreateLearningCredit() {
  const invalidate = useSlipInvalidation();
  return useMutation({
    mutationFn: (input: LearningCreditInput) =>
      slipService.createLearningCredit(input),
    onSuccess: invalidate,
  });
}

export function useCreateOneToOne() {
  const invalidate = useSlipInvalidation();
  return useMutation({
    mutationFn: (input: OneToOneInput) => slipService.createOneToOne(input),
    onSuccess: invalidate,
  });
}

export function useUpdateReferralStatus() {
  const invalidate = useSlipInvalidation();
  return useMutation({
    mutationFn: ({
      id,
      status,
      comment,
    }: {
      id: string;
      status: ReferralStatus;
      comment?: string;
    }) => slipService.updateReferralStatus(id, status, comment),
    onSuccess: invalidate,
  });
}
