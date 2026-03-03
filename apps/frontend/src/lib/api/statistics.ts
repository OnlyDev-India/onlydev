import type { StatisticRow } from "@/lib/api-types";
import { get, post } from "./client";

export async function getStoreStats(storeId: string): Promise<StatisticRow[]> {
  return get<StatisticRow[]>(`/api/stores/${storeId}/stats`);
}

export async function refreshStoreStats(
  storeId: string
): Promise<StatisticRow[]> {
  return post<StatisticRow[]>(`/api/stores/${storeId}/stats/refresh`, {});
}
