import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "@/services/notificationService";
import { qk } from "./queryKeys";

export function useNotifications() {
  return useQuery({
    queryKey: qk.notifications,
    queryFn: notificationService.list,
  });
}

export function useMarkAllNotificationsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: notificationService.markAllRead,
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.notifications }),
  });
}

export function useTips() {
  return useQuery({ queryKey: qk.tips, queryFn: notificationService.tips });
}
