"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/hooks/use-api";
import { toast } from "@/lib/toast";
import { StoreStatsOverview } from "@/components/dashboard/store-stats-overview";
import { StatisticsTable } from "@/components/dashboard/statistics-table";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Settings } from "lucide-react";
import { OnlyDevLogoIcon } from "@/components/icons/onlydev-logo-icon";
import { LINKS } from "@/lib/constants";
import { stripHtml } from "@/components/ui/rich-text-editor";
import type { StoreStatus } from "@/lib/api-types";

const statusStyles: Record<StoreStatus, string> = {
  ACTIVE: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  INACTIVE: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
  ARCHIVED: "bg-muted text-muted-foreground border-border",
};

export default function StoreOverviewPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { data: store, isLoading, error } = useStore(slug);

  useEffect(() => {
    if (error) toast.error("Failed to load store", (error as Error).message);
  }, [error]);

  if (error) {
    return (
      <p className="text-destructive px-4 py-6 text-sm">
        Failed to load store: {(error as Error).message}
      </p>
    );
  }
  if (isLoading || !store) {
    return (
      <div className="px-4 py-4">
        <div className="space-y-3">
          <div className="h-4 w-48 rounded-md bg-muted animate-pulse" />
          <div className="h-32 rounded-xl bg-muted/50 animate-pulse" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-24 rounded-xl bg-muted/50 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Stores", href: "/dashboard" },
    { label: store.name },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb items={breadcrumbs} />

      {/* Store header */}
      <div className="relative overflow-hidden rounded-2xl border bg-linear-to-br from-muted/60 via-muted/30 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.08),transparent)]" />
        <div className="relative flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-end gap-3">
            <div className="ring-border/50 bg-background flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-sm ring-2">
              {store.logo ? (
                <img src={store.logo} alt="" className="size-full object-cover" />
              ) : (
                <OnlyDevLogoIcon />
              )}
            </div>
            <div className="min-w-0 space-y-1 pb-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">{store.slug}</span>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${statusStyles[store.status]}`}
                >
                  {store.status}
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{store.name}</h1>
              {store.description && (
                <p className="text-muted-foreground max-w-xl text-sm leading-relaxed">
                  {stripHtml(store.description)}
                </p>
              )}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button asChild size="sm" className="gap-2">
              <Link href={LINKS.PRODUCTS(slug)}>
                <Package className="size-4" />
                Manage products
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild className="gap-2">
              <Link href={LINKS.SETTINGS(slug)}>
                <Settings className="size-4" />
                Settings
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats at a glance */}
      <section>
        <StoreStatsOverview storeId={slug} />
      </section>

      {/* Statistics detail */}
      <Card className="rounded-2xl border shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Statistics detail</CardTitle>
          <CardDescription>
            Metrics by period. Use Refresh in the table to recompute counts and sales.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <StatisticsTable storeId={slug} />
        </CardContent>
      </Card>
    </div>
  );
}
