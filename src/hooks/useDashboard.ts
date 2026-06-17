import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";
import { qk } from "./queryKeys";

export function useDashboard() {
  return useQuery({ queryKey: qk.dashboard, queryFn: dashboardService.get });
}
