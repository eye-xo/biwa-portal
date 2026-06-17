import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { visitorService } from "@/services/visitorService";
import type { VisitorInviteInput } from "@/types";
import { qk } from "./queryKeys";

export function useMyInvites() {
  return useQuery({ queryKey: qk.visitors, queryFn: visitorService.listMine });
}

export function useCreateInvite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: VisitorInviteInput) => visitorService.createInvite(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.visitors });
      qc.invalidateQueries({ queryKey: qk.dashboard });
    },
  });
}
