"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Store } from "lucide-react";
import { useMyStores } from "@/hooks/use-api";
import { StoresDataTable } from "@/components/dashboard/stores";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { toast } from "@/lib/toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LINKS } from "@/lib/constants";

export default function DashboardPage() {
  const { data: stores, isLoading, error } = useMyStores();

  useEffect(() => {
    if (error) toast.error("Failed to load stores", (error as Error).message);
  }, [error]);

  if (isLoading) {
    return (
      <p className="text-muted-foreground px-4 py-6 text-sm">Loading your stores...</p>
    );
  }

  if (error) {
    return (
      <p className="text-destructive px-4 py-6 text-sm">
        Failed to load stores: {(error as Error).message}
      </p>
    );
  }

  const storeCount = stores?.length ?? 0;

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: "Dashboard" }]} />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Store className="size-5" />
            Overview
          </CardTitle>
          <CardDescription>
            Your stores and products at a glance
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-muted-foreground text-sm">Stores</p>
            <p className="text-2xl font-semibold">{storeCount}</p>
          </div>
          <Button size="sm" asChild>
            <Link href={LINKS.CREATE_STORE}>New store</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <span className="text-muted-foreground text-sm">Stores</span>
        <Button asChild>
          <Link href={LINKS.CREATE_STORE}>Create store</Link>
        </Button>
      </div>
      {!stores?.length ? (
        <div className="border-border rounded-md border p-8 text-center">
          <p className="text-muted-foreground mb-4 text-sm">
            No stores yet. Create your first store to start adding products.
          </p>
          <Button asChild>
            <Link href={LINKS.CREATE_STORE}>Create store</Link>
          </Button>
        </div>
      ) : (
        <StoresDataTable data={stores} />
      )}
    </div>
  );
}
