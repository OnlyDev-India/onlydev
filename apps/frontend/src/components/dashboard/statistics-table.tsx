"use client";

import { useStoreStats, useRefreshStoreStats } from "@/hooks/use-api";
import { toast } from "@/lib/toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import type { StatisticRow } from "@/lib/api-types";

function keyLabel(key: string): string {
  const labels: Record<string, string> = {
    total_products: "Total products",
    active_products: "Active products",
    draft_products: "Draft products",
    archived_products: "Archived products",
    total_sales: "Total sales",
    total_views: "Total views",
  };
  return labels[key] ?? key.replace(/_/g, " ");
}

export function StatisticsTable({ storeId }: { storeId: string }) {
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

  if (isLoading) {
    return <p className="text-muted-foreground text-sm">Loading statistics...</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Statistics</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={refreshStats.isPending}
        >
          {refreshStats.isPending ? "Refreshing..." : "Refresh stats"}
        </Button>
      </div>
      {stats && stats.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Metric</TableHead>
              <TableHead>Period</TableHead>
              <TableHead className="text-right">Value</TableHead>
              <TableHead className="text-muted-foreground text-right text-xs">
                Updated
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stats.map((row: StatisticRow) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium">
                  {keyLabel(row.key)}
                </TableCell>
                <TableCell className="text-muted-foreground capitalize">
                  {row.period.replace(/_/g, " ")}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {row.value}
                </TableCell>
                <TableCell className="text-muted-foreground text-right text-xs">
                  {new Date(row.updatedAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <p className="text-muted-foreground text-sm">
          No statistics yet. Click &quot;Refresh stats&quot; to compute.
        </p>
      )}
    </div>
  );
}
