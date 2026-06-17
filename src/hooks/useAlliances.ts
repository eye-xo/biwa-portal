import { useQuery } from "@tanstack/react-query";
import { allianceService } from "@/services/allianceService";
import { qk } from "./queryKeys";

export function useAlliances() {
  return useQuery({ queryKey: qk.alliances, queryFn: allianceService.list });
}

export function useAlliance(id: string | undefined) {
  return useQuery({
    queryKey: qk.alliance(id ?? ""),
    queryFn: () => allianceService.getById(id!),
    enabled: !!id,
  });
}

export function useCountries() {
  return useQuery({ queryKey: qk.countries, queryFn: allianceService.countries });
}

export function useStates(countryId: string | undefined) {
  return useQuery({
    queryKey: qk.states(countryId ?? ""),
    queryFn: () => allianceService.states(countryId!),
    enabled: !!countryId,
  });
}

export function useCities(stateId: string | undefined) {
  return useQuery({
    queryKey: qk.cities(stateId ?? ""),
    queryFn: () => allianceService.cities(stateId!),
    enabled: !!stateId,
  });
}

export function useAlliancesByState(stateId: string | undefined) {
  return useQuery({
    queryKey: qk.alliancesByState(stateId ?? ""),
    queryFn: () => allianceService.byState(stateId!),
    enabled: !!stateId,
  });
}
