"use client";

import { useStoreStats, useRefreshStoreStats } from "@/hooks/use-api";
import { toast } from "@/lib/toast";
import { Button } from "@/components/ui/button";
import type { StatisticRow } from "@/lib/api-types";
import { Package, ShoppingCart, FileEdit, Archive, RefreshCw } from "lucide-react";

const OVERVIEW_KEYS = [
  { key: "total_products", label: "Total products", icon: Package },
  { key: "active_products", label: "Active", icon: Package },
  { key: "draft_products", label: "Draft", icon: FileEdit },
  { key: "archived_products", label: "Archived", icon: Archive },
  { key: "total_sales", label: "Sales", icon: ShoppingCart },
] as const;

function getStatValue(stats: StatisticRow[] | undefined, key: string): string {
  const row = stats?.find((s) => s.key === key);
  return row?.value ?? "—";
}

export function StoreStatsOverview({ storeId }: { storeId: string }) {
  const { data: stats, isLoading, error } = useStoreStats(storeId);
  const refreshStats = useRefreshStoreStats(storeId);

  const handleRefresh = async () => {
    try {
      await refreshStats.mutateAsync();
      toast.success("Stats refreshed");
    } catch (err) {
      toast.error("Failed to refresh stats", (err as Error).message);
    }
  };

  if (error) {
    return (
      <p className="text-destructive text-sm">
        Failed to load statistics: {(error as Error).message}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Store statistics</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={refreshStats.isPending || isLoading}
        >
          <RefreshCw
            className={`size-4 ${refreshStats.isPending ? "animate-spin" : ""}`}
          />
          {refreshStats.isPending ? "Refreshing..." : "Refresh"}
        </Button>
      </div>
      {isLoading ? (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {OVERVIEW_KEYS.map(({ key }) => (
            <div
              key={key}
              className="bg-muted/50 rounded-lg border p-3 animate-pulse"
            >
              <div className="h-4 w-24 rounded bg-muted" />
              <div className="mt-1.5 h-7 w-12 rounded bg-muted" />
            </div>
          ))}
        </div>
      ) : stats && stats.length > 0 ? (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {OVERVIEW_KEYS.map(({ key, label, icon: Icon }) => (
            <div
              key={key}
              className="border-border bg-card rounded-lg border p-3 shadow-sm"
            >
              <div className="flex items-center gap-2 text-muted-foreground">
                <Icon className="size-4" />
                <span className="text-xs font-medium">{label}</span>
              </div>
              <p className="mt-1 text-2xl font-semibold tabular-nums">
                {key === "total_sales"
                  ? (() => {
                      const v = getStatValue(stats, key);
                      return v === "—" ? "—" : `$${v}`;
                    })()
                  : getStatValue(stats, key)}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="border-border rounded-lg border border-dashed p-6 text-center">
          <p className="text-muted-foreground text-sm">
            No statistics yet. Click Refresh to compute product counts and sales.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={handleRefresh}
            disabled={refreshStats.isPending}
          >
            <RefreshCw className="mr-1.5 size-4" />
            Refresh stats
          </Button>
        </div>
      )}
    </div>
  );
}
