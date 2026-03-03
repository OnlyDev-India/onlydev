import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getStoreStats, refreshStoreStats } from "@/lib/api";

export function useStoreStats(storeId: string | null) {
  return useQuery({
    queryKey: ["stores", storeId, "stats"],
    queryFn: () => getStoreStats(storeId!),
    enabled: !!storeId,
  });
}

export function useRefreshStoreStats(storeId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => refreshStoreStats(storeId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["stores", storeId, "stats"] });
    },
  });
}
