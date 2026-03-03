"use client";

import { useEffect } from "react";
import { useHealth } from "@/hooks/use-api";
import { toast } from "@/lib/toast";
import { Button } from "@/components/ui/button";

export function HealthStatus() {
  const { data, isLoading, error, refetch } = useHealth();

  useEffect(() => {
    if (error) {
      toast.error(
        "API unreachable",
        "Set NEXT_PUBLIC_API_URL and ensure the backend is running.",
      );
    }
  }, [error]);

  if (isLoading) {
    return <p className="text-muted-foreground text-sm">Checking API…</p>;
  }

  if (error) {
    return (
      <div className="space-y-2">
        <p className="text-destructive text-sm">
          API unreachable. Set NEXT_PUBLIC_API_URL (e.g. http://localhost:3001)
          and ensure the backend is running.
        </p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="text-muted-foreground text-sm">
        Status:{" "}
        <span className="text-foreground font-medium">
          {data?.status ?? "—"}
        </span>
        {data?.timestamp && (
          <span className="ml-2 text-xs">({data.timestamp})</span>
        )}
      </p>
      <Button variant="ghost" size="sm" onClick={() => refetch()}>
        Refresh
      </Button>
    </div>
  );
}
